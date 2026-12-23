import assert from "node:assert/strict";
import { test } from "node:test";
import { marketChange } from "../src/lib/market-series.ts";
import {
  markets,
  indices,
  marketPaths,
  marketEnglishPaths,
} from "../src/data/world-markets.ts";
test("market catalog has distinct exchanges and indices, with reciprocal localized paths", () => {
  assert.equal(markets.length, 11);
  assert.equal(indices.length, 12);
  assert.equal(new Set(marketPaths).size, 24);
  assert.equal(marketPaths.length, marketEnglishPaths.length);
  for (const index of indices)
    for (const id of index.markets) assert.ok(markets.some((m) => m.id === id));
});
test("market changes use matching historical periods and avoid absent observations", () => {
  const rows = [
    ["2025-12-23", 100],
    ["2026-11-23", 125],
    ["2026-12-16", 160],
    ["2026-12-22", 190],
    ["2026-12-23", 200],
  ];
  assert.ok(Math.abs(marketChange(rows, 1) - 5.2631578947) < 1e-8);
  assert.equal(marketChange(rows, 7), 25);
  assert.equal(Math.round(marketChange(rows, 30)), 60);
  assert.equal(marketChange(rows, 365), 100);
  assert.equal(marketChange(rows.slice(-1), 1), undefined);
  assert.equal(
    marketChange(
      [
        ["2025-01-01", 100],
        ["2026-12-23", 200],
      ],
      1,
    ),
    undefined,
  );
});
