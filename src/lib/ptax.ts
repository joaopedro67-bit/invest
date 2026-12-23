export const currencies = ["USD", "EUR"] as const;
export type Currency = (typeof currencies)[number];

const day = 24 * 60 * 60 * 1000;
const staleAfter = 3 * day;
const usableFor = 7 * day;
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

export function historicalQuoteReading(
  value: unknown,
  now: number,
): QuoteReading | undefined {
  if (
    !record(value) ||
    !positive(value.fetchedAt) ||
    !usableQuote(value, value.fetchedAt) ||
    value.fetchedAt > now
  )
    return undefined;
  return { quote: value, stale: now - value.observedAt > staleAfter };
}
