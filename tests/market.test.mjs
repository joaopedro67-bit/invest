import assert from "node:assert/strict";
import { test } from "node:test";
import {
  marketHistory,
  marketTtl,
  parseMarket,
  parsePublicCrypto,
  readMarketCache,
} from "../src/lib/market.ts";

test("o câmbio público identifica Bitcoin e Ethereum sem aceitar outro par", () => {
  const quotes = parsePublicCrypto({
    BTCBRL: {
      code: "BTC",
      codein: "BRL",
      bid: "250000",
      pctChange: "0",
      timestamp: "1797171867",
    },
    ETHBRL: { code: "ETH", codein: "USD", bid: "1800" },
  });
  assert.equal(quotes.bitcoin.price, 250000);
  assert.equal(quotes.bitcoin.change, 0);
  assert.equal(quotes.ethereum, undefined);
});

test("normaliza preços, horários e janelas dos três provedores", () => {
  const crypto = parseMarket("cripto", [
    {
      id: "bitcoin",
      current_price: 100,
      high_24h: 110,
      low_24h: 90,
      price_change_percentage_24h: 0,
      sparkline_in_7d: { price: [95, 0, 100] },
    },
    { id: "desconhecido", current_price: 5 },
  ]);
  assert.deepEqual(crypto.bitcoin.history, [95, 100]);
  assert.equal(crypto.bitcoin.change, 0);
  assert.equal(Object.keys(crypto).length, 1);
  const fx = parseMarket("moedas", {
    USDBRL: {
      code: "USD",
      codein: "BRL",
      bid: "5.25",
      pctChange: "-1.5",
      timestamp: "1797026694",
    },
  });
  assert.equal(fx.USDBRL.price, 5.25);
  assert.equal(fx.USDBRL.at, 1797026694000);
  assert.deepEqual(
    parseMarket("b3", {
      results: [{ symbol: "VALE3", regularMarketPrice: 30, currency: "USD" }],
    }),
    {},
  );
  assert.equal(
    parseMarket("b3", {
      results: [{ symbol: "VALE3", regularMarketPrice: 30, currency: "BRL" }],
    }).VALE3.price,
    30,
  );
});

test("filtra cache inválido e conserva dados reais para fallback limitado", () => {
  const now = 1800000000 * 1000;
  const json = JSON.stringify({
    saved: now - marketTtl - 1,
    quotes: {
      bitcoin: { price: 200, history: [195, 200] },
      ethereum: { price: -1 },
      extra: { price: 8 },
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
    marketHistory(
      "cripto",
      {
        prices: [
          [2000, 250],
          [1000, 240],
          [500, 0],
        ],
      },
      "bitcoin",
    ),
    [240, 250],
  );
  assert.deepEqual(
    marketHistory(
      "moedas",
      [
        { timestamp: "2000", bid: "5" },
        { timestamp: "1000", bid: "4" },
        { timestamp: "500", bid: "" },
      ],
      "USDBRL",
    ),
    [4, 5],
  );
  assert.deepEqual(
    marketHistory(
      "b3",
      {
        results: [
          {
            symbol: "PETR4",
            currency: "BRL",
            historicalDataPrice: [
              { date: 2000, close: 20 },
              { date: 1000, close: 19 },
            ],
          },
        ],
      },
      "PETR4",
    ),
    [19, 20],
  );
});
