import assert from "node:assert/strict";
import { test } from "node:test";
import snapshots from "../public/data/world-markets.json" with { type: "json" };
import { marketChange } from "../src/lib/market-series.ts";
import {
  markets,
  indices,
  marketPaths,
  marketEnglishPaths,
} from "../src/data/world-markets.ts";
test("market catalog has distinct exchanges and indices, with reciprocal localized paths", () => {
  assert.equal(markets.length, 12);
  assert.equal(indices.length, 14);
  assert.equal(new Set(marketPaths).size, 27);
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

test("Taiwan snapshots keep official daily closing series and monthly averages distinct", () => {
  assert.deepEqual(snapshots.taiex.rows.at(-1), ["2026-12-23", 37271.13]);
  assert.deepEqual(snapshots.formosa.rows.at(-1), ["2026-12-23", 41042.1]);
  assert.deepEqual(snapshots.taiex.monthly.rows[0], ["1987-05-01", 1814.28]);
  assert.deepEqual(snapshots.taiex.monthly.rows.at(-1), [
    "2026-10-01",
    47715.27,
  ]);
  for (const s of [
    snapshots.taiex,
    snapshots.formosa,
    snapshots.taiex.monthly,
  ]) {
    assert.equal(s.licenseUrl, "https://data.gov.tw/license");
    assert.ok(s.provider && s.dataset);
    assert.equal(new Set(s.rows.map(([d]) => d)).size, s.rows.length);
  }
});
