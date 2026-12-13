export const marketGroups = {
  cripto: {
    title: "Cripto",
    source: "Binance",
    url: "https://data-api.binance.vision/api/v3",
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
    url: "https://brapi.dev/api/quote/PETR4,VALE3,ITUB4,MGLU3?range=1mo&interval=1d",
    assets: {
      PETR4: ["PETR4", "Petrobras"],
      VALE3: ["VALE3", "Vale"],
      ITUB4: ["ITUB4", "Itaú Unibanco"],
      MGLU3: ["MGLU3", "Magazine Luiza"],
    },
  },
} as const;

export type MarketGroup = keyof typeof marketGroups;
export const marketKeys = ["b3", "cripto", "moedas"] as MarketGroup[];
export const highlights = [
  "PETR4",
  "VALE3",
  "bitcoin",
  "ethereum",
  "USDBRL",
  "EURBRL",
];
export const marketTtl = 120_000;
const historyLimit = 360;
export const marketMaxCacheAge = 7 * 24 * 60 * 60 * 1000;
type Row = Record<string, unknown>;
export type Quote = {
  price: number;
  change?: number;
  high?: number;
  low?: number;
  at: number;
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
  if (parsed === undefined || !at || at > Date.now() + 300000) return;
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

// O par DOT/BRL da Binance parou de negociar. Use a série em reais da Coinbase.
const cryptoPairs = Object.entries(marketGroups.cripto.assets)
  .filter(([id]) => id !== "polkadot")
  .map(([id, [symbol]]) => ({ id, pair: symbol + "BRL" }));
export const feeds = {
  b3: { ids: Object.keys(marketGroups.b3.assets), url: marketGroups.b3.url },
  moedas: {
    ids: Object.keys(marketGroups.moedas.assets),
    url: marketGroups.moedas.url,
  },
  cripto: {
    ids: cryptoPairs.map((item) => item.id),
    url:
      marketGroups.cripto.url +
      "/ticker/24hr?symbols=" +
      encodeURIComponent(JSON.stringify(cryptoPairs.map((item) => item.pair))),
  },
  dot: {
    ids: ["polkadot"],
    url: "https://api.coinbase.com/v2/prices/DOT-BRL/historic?period=day",
  },
};
export type Feed = keyof typeof feeds;
export const feedKeys = Object.keys(feeds) as Feed[];
export const assetCount = feedKeys.reduce(
  (n, key) => n + feeds[key].ids.length,
  0,
);

const tradingDay = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "America/Sao_Paulo",
});
export function parseMarket(
  feed: Feed,
  payload: unknown,
  now = Date.now(),
): QuoteSet {
  const result: QuoteSet = {};
  if (feed === "dot") {
    const data = row(row(payload).data);
    if (
      data.base !== "DOT" ||
      data.currency !== "BRL" ||
      !Array.isArray(data.prices)
    )
      return {};
    const points = data.prices
      .map(row)
      .flatMap((item) => {
        const at = epoch(item.time);
        const price = positive(item.price);
        return at && price ? [{ at, price }] : [];
      })
      .sort((a, b) => a.at - b.at);
    const last = points.at(-1);
    if (!last) return {};
    const samples = points.filter((p) => last.at - p.at <= 86400000);
    const values = samples.map((p) => p.price);
    const change =
      last.at - samples[0].at >= 23 * 3600000
        ? (last.price / values[0] - 1) * 100
        : undefined;
    const parsed = quote(
      last.price,
      change,
      Math.max(...values),
      Math.min(...values),
      last.at,
      values,
    );
    if (parsed) result.polkadot = parsed;
    return result;
  }
  if (feed === "b3") {
    const stocks = row(payload).results;
    if (!Array.isArray(stocks)) return {};
    for (const stock of stocks.map(row)) {
      const id = stock.symbol;
      if (
        typeof id !== "string" ||
        !feeds.b3.ids.includes(id) ||
        stock.currency !== "BRL" ||
        !Array.isArray(stock.historicalDataPrice)
      )
        continue;
      // Somente pregões encerrados antes da data atual em São Paulo.
      const days = stock.historicalDataPrice
        .map(row)
        .flatMap((item) => {
          const at = epoch(item.date);
          const price = positive(item.close);
          return at && price && tradingDay.format(at) < tradingDay.format(now)
            ? [{ at, price, item }]
            : [];
        })
        .sort((a, b) => a.at - b.at);
      const last = days.at(-1);
      if (!last) continue;
      const prev = days.at(-2);
      const parsed = quote(
        last.price,
        prev ? (last.price / prev.price - 1) * 100 : undefined,
        last.item.high,
        last.item.low,
        last.at,
        days.map((day) => day.price),
      );
      if (parsed) result[id] = parsed;
    }
    return result;
  }
  if (feed === "cripto") {
    if (!Array.isArray(payload)) return {};
    for (const item of payload.map(row)) {
      const match = cryptoPairs.find((p) => p.pair === item.symbol);
      const at = positive(item.closeTime);
      if (!match || !at || now - at > 86400000 || !positive(item.count))
        continue;
      const parsed = quote(
        item.lastPrice,
        item.priceChangePercent,
        item.highPrice,
        item.lowPrice,
        at,
      );
      if (parsed) result[match.id] = parsed;
    }
    return result;
  }
  for (const item of Object.values(row(payload)).map(row)) {
    const id = String(item.code) + "BRL";
    if (item.codein !== "BRL" || !feeds.moedas.ids.includes(id)) continue;
    const parsed = quote(
      item.bid,
      item.pctChange,
      item.high,
      item.low,
      epoch(item.timestamp),
    );
    if (parsed) result[id] = parsed;
  }
  return result;
}

export function marketHistory(group: MarketGroup, payload: unknown) {
  if (!Array.isArray(payload)) return [];
  return payload
    .flatMap((item) => {
      const at =
        group === "cripto" && Array.isArray(item)
          ? positive(item[0])
          : epoch(row(item).timestamp);
      const value =
        group === "cripto" && Array.isArray(item)
          ? positive(item[4])
          : positive(row(item).bid);
      return at && value ? [{ at, value }] : [];
    })
    .sort((a, b) => a.at - b.at)
    .slice(-30)
    .map((p) => p.value);
}

export function readMarketCache(feed: Feed, value: string | null, now: number) {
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
    for (const id of feeds[feed].ids) {
      const item = row(row(data.quotes)[id]);
      const parsed = quote(
        item.price,
        item.change,
        item.high,
        item.low,
        positive(item.at),
        item.history,
      );
      if (parsed && now - parsed.at <= marketMaxCacheAge) quotes[id] = parsed;
    }
    if (Object.keys(quotes).length) return { saved: data.saved, quotes };
  } catch {
    return;
  }
}

export async function getJson(url: string) {
  const response = await fetch(url, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    signal: AbortSignal.timeout(6500),
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json() as Promise<unknown>;
}

export function mergeQuotes(target: QuoteSet, received: QuoteSet) {
  for (const [id, value] of Object.entries(received)) {
    if (!target[id] || target[id].at <= value.at) target[id] = value;
  }
}

const brl = (digits: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: digits,
  });
const currency = brl(2),
  precise = brl(8);
export const money = (price: number, group: MarketGroup) =>
  (group === "moedas" || (price < 10 && group === "cripto")
    ? precise
    : currency
  ).format(price);
const percent = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  signDisplay: "exceptZero",
  maximumFractionDigits: 2,
});
export const changeText = (change?: number) =>
  change === undefined ? "—" : percent.format(change / 100);
export const tone = (change?: number) =>
  !change ? "" : change > 0 ? "gain" : "loss";
const day = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  dateStyle: "short",
});
const time = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  dateStyle: "short",
  timeStyle: "short",
});
export function quoteTime(group: MarketGroup, at: number) {
  return group === "b3" ? "Fechamento " + day.format(at) : time.format(at);
}
