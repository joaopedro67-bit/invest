export const currencies = ["USD", "EUR"] as const;
export type Currency = (typeof currencies)[number];

const day = 24 * 60 * 60 * 1000;
export const cacheDuration = 15 * 60 * 1000;
const staleAfter = 3 * day;
const usableFor = 7 * day;
const endpoint =
  "https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoMoedaPeriodo(moeda=@moeda,dataInicial=@dataInicial,dataFinalCotacao=@dataFinalCotacao)";

const dateInBrazil = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Sao_Paulo",
  month: "2-digit",
  day: "2-digit",
  year: "numeric",
});

export interface ClosingQuote {
  rate: number;
  change: number | null;
  observedAt: number;
  fetchedAt: number;
}

export type QuoteReading = {
  quote: ClosingQuote;
  stale: boolean;
};

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function positive(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

export function parseClosingQuote(
  data: unknown,
  fetchedAt: number,
): ClosingQuote {
  const closings = new Map<string, { rate: number; observedAt: number }>();
  if (record(data) && Array.isArray(data.value)) {
    for (const row of data.value) {
      if (
        !record(row) ||
        row.tipoBoletim !== "Fechamento" ||
        !positive(row.cotacaoVenda) ||
        typeof row.dataHoraCotacao !== "string"
      ) {
        continue;
      }
      const parts =
        /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2})(?:\.(\d{1,6}))?$/.exec(
          row.dataHoraCotacao,
        );
      if (!parts) continue;
      const [, date, time, fraction = ""] = parts;
      const milliseconds = fraction.padEnd(3, "0").slice(0, 3);
      const utc = Date.parse(`${date}T${time}.${milliseconds}Z`);
      const observedAt = utc + 3 * 60 * 60 * 1000;
      if (
        !Number.isFinite(utc) ||
        new Date(utc).toISOString().slice(0, 19) !== `${date}T${time}` ||
        observedAt > fetchedAt
      ) {
        continue;
      }
      const existing = closings.get(date);
      if (!existing || observedAt > existing.observedAt) {
        closings.set(date, { rate: row.cotacaoVenda, observedAt });
      }
    }
  }

  const [latest, previous] = [...closings.values()].sort(
    (left, right) => right.observedAt - left.observedAt,
  );
  if (!latest) throw new Error("Fechamento PTAX indisponível");
  const change = previous ? latest.rate / previous.rate - 1 : null;
  const quote = {
    ...latest,
    change: Number.isFinite(change) ? change : null,
    fetchedAt,
  };
  if (!usableQuote(quote, fetchedAt)) {
    throw new Error("Último fechamento PTAX fora da janela de uso");
  }
  return quote;
}

export function usableQuote(
  value: unknown,
  now: number,
): value is ClosingQuote {
  return (
    record(value) &&
    positive(value.rate) &&
    (value.change === null ||
      (typeof value.change === "number" && Number.isFinite(value.change))) &&
    positive(value.observedAt) &&
    positive(value.fetchedAt) &&
    value.observedAt <= value.fetchedAt &&
    value.fetchedAt <= now &&
    now - value.observedAt <= usableFor
  );
}

export function quoteReading(
  value: unknown,
  now: number,
  failed = false,
): QuoteReading | undefined {
  if (!usableQuote(value, now)) return;
  return {
    quote: value,
    stale: failed || now - value.observedAt > staleAfter,
  };
}

export async function fetchClosingQuote(
  currency: Currency,
  fetcher = fetch,
  clock = Date.now,
): Promise<ClosingQuote> {
  const now = clock();
  const start = dateInBrazil.format(now - 14 * day).replaceAll("/", "-");
  const end = dateInBrazil.format(now).replaceAll("/", "-");
  const url =
    `${endpoint}?@moeda='${currency}'&@dataInicial='${start}'` +
    `&@dataFinalCotacao='${end}'&$format=json`;
  const response = await fetcher(url, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok)
    throw new Error(`PTAX respondeu com HTTP ${response.status}`);
  const data: unknown = await response.json();
  return parseClosingQuote(data, clock());
}
