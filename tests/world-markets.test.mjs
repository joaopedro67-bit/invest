import assert from "node:assert/strict";
import { test } from "node:test";
import snapshots from "../public/data/world-markets.json" with { type: "json" };
import { marketMapViews, projectMarketPoint } from "../src/lib/market-map.ts";
import basemap from "../src/data/market-basemap.json" with { type: "json" };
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

test("map positions use consistent geographic projection and region views", () => {
  assert.equal(basemap.length, 177);
  assert.deepEqual(projectMarketPoint([0, 0]), [500, 245]);
  const regions = {
    "North America": "northAmerica",
    "South America": "southAmerica",
    Europe: "europe",
    Asia: "asia",
    Oceania: "oceania",
  };
  for (const market of markets) {
    const [x, y] = projectMarketPoint(market.coordinates);
    const [left, top, width, height] =
      marketMapViews[regions[market.region[1]]];
    assert.ok(
      x >= left && x <= left + width && y >= top && y <= top + height,
      market.id,
    );
  }
  assert.deepEqual(
    markets.find((m) => m.id === "nyse").coordinates,
    markets.find((m) => m.id === "nasdaq").coordinates,
  );
});
test("Year-end statistics remain separate from daily quotes", async () => {
  const { default: a } = await import("../public/data/market-year-end.json", {
    with: { type: "json" },
  });
  for (const [id, n] of Object.entries({
    "nasdaq-composite": 23242,
    "dow-jones": 48063,
    "nikkei-225": 50339,
    "ftse-100": 9931,
    "shanghai-composite": 3969,
    "hang-seng": 25631,
  })) {
    assert.deepEqual(
      a.series[id].find(([d]) => d === "2025-12-31"),
      ["2025-12-31", n],
    );
  }
  for (const i of indices) assert.match(i.quote ?? i.source, /^https:\/\//);
});
test("All exchanges and indices have local labels and consistent monthly archives", async () => {
  const { default: labels } = await import("../src/data/market-labels.json", {
    with: { type: "json" },
  });
  for (const item of [...markets, ...indices]) assert.ok(labels[item.id]);
  const { default: a } = await import("../public/data/market-year-end.json", {
    with: { type: "json" },
  });
  for (const key of Object.keys(a.series))
    assert.ok(a.monthEnd[key].length >= 13);
  assert.deepEqual(a.monthEnd["dow-jones"][12], ["2026-02-01", 48978]);
  assert.deepEqual(a.monthEnd["nasdaq-composite"][0], ["2025-02-01", 18847]);
});
test("Editorial notes have dated sources and are separate from closing series", async () => {
  const { default: notes } = await import(
    "../src/data/market-milestones.json",
    { with: { type: "json" } }
  );
  for (const [id, n] of Object.entries(notes)) {
    assert.ok(indices.some((i) => i.id === id));
    assert.ok(n.pt && n.en && n.source && n.pt !== n.en);
    assert.equal(new URL(n.url).protocol, "https:");
    assert.equal(new Date(n.date).toISOString().slice(0, 10), n.date);
    assert.equal("rows" in n, false);
  }
});
import { URL } from "node:url";
