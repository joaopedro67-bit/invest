export const marketGroups = {
  cripto: {
    title: "Cripto",
    source: "CoinGecko",
    url: "https://api.coingecko.com/api/v3/coins/markets?vs_currency=brl&ids=bitcoin,ethereum,solana,ripple,binancecoin,dogecoin,cardano,avalanche-2,chainlink,polkadot&sparkline=true",
    assets: {
      bitcoin: ["BTC", "Bitcoin"],
      ethereum: ["ETH", "Ethereum"],
      solana: ["SOL", "Solana"],
      ripple: ["XRP", "XRP"],
      binancecoin: ["BNB", "BNB"],
      dogecoin: ["DOGE", "Dogecoin"],
      cardano: ["ADA", "Cardano"],
      "avalanche-2": ["AVAX", "Avalanche"],
      chainlink: ["LINK", "Chainlink"],
      polkadot: ["DOT", "Polkadot"],
    },
  },
  moedas: {
    title: "Moedas",
    source: "AwesomeAPI",
    url: "https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,GBP-BRL,CAD-BRL,ARS-BRL,CHF-BRL",
    assets: {
      USDBRL: ["USD/BRL", "Dólar americano"],
      EURBRL: ["EUR/BRL", "Euro"],
      GBPBRL: ["GBP/BRL", "Libra esterlina"],
      CADBRL: ["CAD/BRL", "Dólar canadense"],
      ARSBRL: ["ARS/BRL", "Peso argentino"],
      CHFBRL: ["CHF/BRL", "Franco suíço"],
    },
  },
  b3: {
    title: "Ações B3",
    source: "brapi",
    url: "https://brapi.dev/api/quote/PETR4,VALE3,ITUB4,MGLU3",
    assets: {
      PETR4: ["PETR4", "Petrobras"],
      VALE3: ["VALE3", "Vale"],
      ITUB4: ["ITUB4", "Itaú Unibanco"],
      MGLU3: ["MGLU3", "Magazine Luiza"],
    },
  },
} as const;

export type MarketGroup = keyof typeof marketGroups;
export const publicCrypto = { bitcoin: "BTC", ethereum: "ETH" } as const;
export const publicCryptoUrl =
  "https://economia.awesomeapi.com.br/last/BTC-BRL,ETH-BRL";
export const marketKeys = Object.keys(marketGroups) as MarketGroup[];
export const highlights = [
  "USDBRL",
  "EURBRL",
  "bitcoin",
  "ethereum",
  "PETR4",
  "VALE3",
];
export const marketTtl = 120_000;
const historyLimit = 168;
export const marketMaxCacheAge = 7 * 24 * 60 * 60 * 1000;
type Row = Record<string, unknown>;
export type Quote = {
  price: number;
  change?: number;
  high?: number;
  low?: number;
  at?: number;
  history: number[];
};
export type QuoteSet = Record<string, Quote>;

function row(value: unknown): Row {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Row)
    : {};
}

function numeric(value: unknown) {
  if (typeof value !== "number" && (typeof value !== "string" || !value.trim()))
    return;
  const number = Number(value);
  if (Number.isFinite(number)) return number;
}

function positive(value: unknown) {
  const number = numeric(value);
  if (number !== undefined && number > 0) return number;
}

function date(value: unknown) {
  if (typeof value !== "string") return;
  const parsed = Date.parse(value);
  if (Number.isFinite(parsed)) return parsed;
}

function epoch(value: unknown) {
  const seconds = positive(value);
  if (seconds !== undefined && seconds < 10_000_000_000) return seconds * 1000;
}

function quote(
  price: unknown,
  change: unknown,
  high: unknown,
  low: unknown,
  at: number | undefined,
  history: unknown = [],
): Quote | undefined {
  const parsed = positive(price);
  if (parsed === undefined) return;
  return {
    price: parsed,
    change: numeric(change),
    high: positive(high),
    low: positive(low),
    at,
    history: Array.isArray(history)
      ? history
          .slice(-historyLimit)
          .map(positive)
          .filter((n): n is number => n !== undefined)
      : [],
  };
}

export function parseMarket(group: MarketGroup, payload: unknown): QuoteSet {
  const entries =
    group === "moedas"
      ? Object.values(row(payload))
      : group === "cripto"
        ? payload
        : row(payload).results;
  if (!Array.isArray(entries)) return {};
  const result: QuoteSet = {};
  const allowed = marketGroups[group].assets;
  for (const value of entries) {
    const item = row(value);
    const id =
      group === "moedas"
        ? `${item.code}${item.codein}`
        : group === "cripto"
          ? item.id
          : item.symbol;
    if (typeof id !== "string" || !Object.hasOwn(allowed, id)) continue;
    const parsed =
      group === "cripto"
        ? quote(
            item.current_price,
            item.price_change_percentage_24h,
            item.high_24h,
            item.low_24h,
            date(item.last_updated),
            row(item.sparkline_in_7d).price,
          )
        : group === "moedas"
          ? quote(
              item.bid,
              item.pctChange,
              item.high,
              item.low,
              epoch(item.timestamp),
            )
          : item.currency === "BRL"
            ? quote(
                item.regularMarketPrice,
                item.regularMarketChangePercent,
                item.regularMarketDayHigh,
                item.regularMarketDayLow,
                date(item.regularMarketTime),
              )
            : undefined;
    if (parsed) result[id] = parsed;
  }
  return result;
}

export function parsePublicCrypto(payload: unknown): QuoteSet {
  const quotes: QuoteSet = {};
  for (const [id, symbol] of Object.entries(publicCrypto)) {
    const item = row(row(payload)[`${symbol}BRL`]);
    if (item.code !== symbol || item.codein !== "BRL") continue;
    const parsed = quote(
      item.bid,
      item.pctChange,
      item.high,
      item.low,
      epoch(item.timestamp),
    );
    if (parsed) quotes[id] = parsed;
  }
  return quotes;
}

export function marketHistory(
  group: MarketGroup,
  payload: unknown,
  id: string,
) {
  if (group === "cripto") {
    const entries = row(payload).prices;
    if (!Array.isArray(entries)) return [];
    return entries
      .flatMap((item) => {
        if (!Array.isArray(item)) return [];
        const at = positive(item[0]);
        const value = positive(item[1]);
        return at !== undefined && value !== undefined ? [{ at, value }] : [];
      })
      .sort((a, b) => a.at - b.at)
      .slice(-historyLimit)
      .map((item) => item.value);
  }
  const asset = row(payload).results;
  const match = Array.isArray(asset)
    ? asset
        .map(row)
        .find((item) => item.symbol === id && item.currency === "BRL")
    : undefined;
  const entries = group === "moedas" ? payload : match?.historicalDataPrice;
  if (!Array.isArray(entries)) return [];
  return entries
    .map(row)
    .flatMap((item) => {
      const at = epoch(group === "moedas" ? item.timestamp : item.date);
      const value = positive(group === "moedas" ? item.bid : item.close);
      return at !== undefined && value !== undefined ? [{ at, value }] : [];
    })
    .sort((a, b) => a.at - b.at)
    .slice(-30)
    .map((item) => item.value);
}

export function readMarketCache(
  group: MarketGroup,
  value: string | null,
  now: number,
) {
  if (!value) return;
  try {
    const data = row(JSON.parse(value));
    if (
      typeof data.saved !== "number" ||
      data.saved > now ||
      now - data.saved > marketMaxCacheAge
    )
      return;
    const quotes: QuoteSet = {};
    for (const id of Object.keys(marketGroups[group].assets)) {
      const item = row(row(data.quotes)[id]);
      const parsed = quote(
        item.price,
        item.change,
        item.high,
        item.low,
        positive(item.at),
        item.history,
      );
      if (parsed) quotes[id] = parsed;
    }
    if (Object.keys(quotes).length) return { saved: data.saved, quotes };
  } catch {
    return;
  }
}
