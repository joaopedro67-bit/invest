import assert from "node:assert/strict";
import { test } from "node:test";
import {
  marketHistory,
  marketTtl,
  parseMarket,
  readMarketCache,
  mergeQuotes,
  feeds,
  assetCount,
} from "../src/lib/market.ts";
import snapshot from "../src/data/market-snapshot.json" with { type: "json" };

test("todas as vinte referências de arquivo têm preço, data e ativo correspondentes", () => {
  assert.equal(assetCount, 20);
  assert.deepEqual(
    Object.keys(snapshot).sort(),
    Object.values(feeds)
      .flatMap((feed) => feed.ids)
      .sort(),
  );
  for (const q of Object.values(snapshot)) {
    assert.ok(q.price > 0 && q.at > 0 && q.low <= q.price && q.price <= q.high);
    assert.ok(Number.isFinite(q.change));
  }
});

test("câmbio aceita apenas os pares em reais do catálogo", () => {
  const fx = parseMarket("moedas", {
    USDBRL: {
      code: "USD",
      codein: "BRL",
      bid: "5.25",
      pctChange: "-1.5",
      timestamp: "1700000000",
    },
    EURUSD: { code: "EUR", codein: "USD", bid: "1.5", timestamp: "1700000000" },
    BTCBRL: { code: "BTC", codein: "BRL", bid: "999", timestamp: "1700000000" },
  });
  assert.deepEqual(Object.keys(fx), ["USDBRL"]);
  assert.equal(fx.USDBRL.price, 5.25);
  assert.equal(fx.USDBRL.at, 1700000000000);
});

test("cripto não aceita cotações paradas, sem negócios ou em outra moeda", () => {
  const now = 1700000000000;
  const q = {
    symbol: "BTCBRL",
    lastPrice: "250000",
    priceChangePercent: "0",
    count: 3,
    closeTime: now,
  };
  const received = parseMarket(
    "cripto",
    [
      q,
      { ...q, symbol: "ETHUSD" },
      { ...q, symbol: "SOLBRL", count: 0 },
      { ...q, symbol: "DOTBRL" },
      { ...q, symbol: "ADABRL", closeTime: now - 90000000 },
    ],
    now,
  );
  assert.deepEqual(Object.keys(received), ["bitcoin"]);
  assert.equal(received.bitcoin.change, 0);
});

test("DOT usa apenas amostras de preço em reais na janela de um dia", () => {
  const data = {
    base: "DOT",
    currency: "BRL",
    prices: [
      { time: 1700000000, price: "3" },
      { time: 1699913600, price: "2" },
      { time: 1699900000, price: "10" },
    ],
  };
  const q = parseMarket("dot", { data }).polkadot;
  assert.equal(q.price, 3);
  assert.equal(q.change, 50);
  assert.deepEqual(q.history, [2, 3]);
  assert.deepEqual(
    parseMarket("dot", { data: { ...data, currency: "USD" } }),
    {},
  );
});

test("ações usam fechamentos anteriores ao dia de Brasília e comparam pregões consecutivos", () => {
  const stock = {
    symbol: "VALE3",
    currency: "BRL",
    regularMarketPrice: 99,
    historicalDataPrice: [
      {
        date: Date.parse("2024-05-14T03:00Z") / 1000,
        close: 30,
        high: 31,
        low: 29,
      },
      { date: Date.parse("2024-05-13T03:00Z") / 1000, close: 20 },
      { date: Date.parse("2024-05-15T03:00Z") / 1000, close: 99 },
    ],
  };
  const result = parseMarket(
    "b3",
    { results: [stock, { ...stock, symbol: "PETR4", currency: "USD" }] },
    Date.parse("2024-05-16T01:00Z"),
  );
  assert.deepEqual(Object.keys(result), ["VALE3"]);
  assert.deepEqual(result.VALE3.history, [20, 30]);
  assert.equal(result.VALE3.price, 30);
  assert.equal(result.VALE3.high, 31);
  assert.equal(result.VALE3.change, 50);
});

test("uma resposta parcial ou anterior preserva o último preço de cada ativo", () => {
  const target = {
    bitcoin: { at: 9, price: 50 },
    ethereum: { at: 10, price: 12 },
  };
  mergeQuotes(target, { bitcoin: { at: 8, price: 1 } });
  assert.equal(target.bitcoin.price, 50);
  mergeQuotes(target, { bitcoin: { at: 11, price: 60 } });
  assert.equal(target.bitcoin.price, 60);
  assert.equal(target.ethereum.price, 12);
});

test("filtra cache inválido e conserva dados reais para fallback limitado", () => {
  const now = 1700000000000;
  const json = JSON.stringify({
    saved: now - marketTtl - 1,
    quotes: {
      bitcoin: { price: 200, at: now - marketTtl - 1, history: [195, 200] },
      ethereum: { price: -1, at: now },
      extra: { price: 8, at: now },
      solana: { price: 40, at: now - 8 * 86400000 },
    },
  });
  const cached = readMarketCache("cripto", json, now);
  assert.equal(cached.quotes.bitcoin.price, 200);
  assert.equal(Object.keys(cached.quotes).length, 1);
  assert.equal(readMarketCache("cripto", json, now + 7 * 86400000), undefined);
  assert.equal(readMarketCache("cripto", "{", now), undefined);
});

test("histórico vem em ordem cronológica e descarta registros sem preço", () => {
  assert.deepEqual(
    marketHistory("cripto", [
      [2000, 0, 0, 0, "250"],
      [1000, 0, 0, 0, "240"],
      [500, 0, 0, 0, "0"],
    ]),
    [240, 250],
  );
  assert.deepEqual(
    marketHistory("moedas", [
      { timestamp: "2000", bid: "5" },
      { timestamp: "1000", bid: "4" },
      { timestamp: "500", bid: "" },
    ]),
    [4, 5],
  );
});
