import { annualPriceChange, periodStart } from "../src/lib/market-series.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { compareCloses } from "../src/lib/market-comparison.ts";
import { calculateUs } from "../src/lib/us-calculations.ts";
import { evaluate, portal } from "../src/lib/portal.ts";
import { readFile } from "node:fs/promises";
test("market changes use shared dates, prior peaks and equal starting levels", () => {
  const a = [
    ["2023-01", 50],
    ["2023-02", 100],
    ["2023-03", 75],
    ["2023-04", 150],
  ];
  const b = [
    ["2023-01", 10],
    ["2023-02", 8],
    ["2023-03", 10],
    ["2023-04", 15],
  ];
  const s = compareCloses(a, b, "2023-01", "2023-04");
  assert.deepEqual(s.first.normalized, [100, 200, 150, 300]);
  assert.equal(s.first.worst, -25);
  assert.equal(s.first.change, 200);
  assert.equal(s.second.change, 50);
  assert.equal(compareCloses(a, b, "2023-02", "2023-01"), null);
  assert.equal(compareCloses(a, b.slice(1), "2023-01", "2023-04"), null);
  assert.equal(
    compareCloses(
      a,
      b.filter((_, i) => i !== 1),
      "2023-01",
      "2023-04",
    ).first.worst,
    0,
  );
});
test("historical comparisons have real paired endpoints and localized pages", async () => {
  const { monthEnd } = JSON.parse(
    await readFile("public/data/market-year-end.json", "utf8"),
  );
  for (const [id, rows] of Object.entries(monthEnd)) {
    for (const other of Object.values(monthEnd))
      assert.ok(compareCloses(rows, other, rows[0][0], rows.at(-1)[0]));
    for (const path of [
      "bolsas-de-valores/indice-",
      "en/stock-exchanges/index-",
    ]) {
      const html = await readFile("dist/" + path + id + "/index.html", "utf8");
      assert.match(html, /data-comparison/);
      assert.match(html, /data-download/);
    }
  }
});
test("farm downside and unit conversions agree in both languages", () => {
  for (const [slug, us, inputs, expected] of [
    ["lucro-bovinos", "cattle-profit", [10, 100, 120, 200], -80],
    ["producao-leiteira", "dairy-production", [10, 20, 30, 2, 10000], 400],
    ["lucro-hectare", "profit-per-hectare", [5, 10000, 9000], -80],
    ["produtividade-graos", "grain-yield", [1, 1, 1000, 60], 892.17912162],
  ]) {
    const rows = evaluate(
      portal.find((t) => t.slug === slug),
      inputs,
    );
    assert.ok(Math.abs(Object.values(rows).at(-1) - expected) < 1e-5);
    assert.ok(
      Math.abs(calculateUs(us + "-calculator", inputs).at(-1)[1] - expected) <
        1e-5,
    );
  }
});

test("chart windows use calendar months including leap years", () => {
  for (const [end, months, from] of [
    ["2024-05-31", 3, "2024-02-29"],
    ["2024-02-29", 12, "2023-02-28"],
    ["2026-02-01", 6, "2025-08-01"],
    ["2021-12-31", 120, "2011-12-31"],
  ]) {
    assert.equal(periodStart(Date.parse(end), months), Date.parse(from));
  }
});

test("annual inflation checks monthly coverage and uses year-ago CPI", () => {
  const series = Array.from({ length: 12 }, (_, i) => [
    "2025-" + String(i + 1).padStart(2, "0") + "-01",
    i === 0 ? -1 : i === 11 ? 1 : 0,
  ]);
  assert.ok(
    Math.abs(annualPriceChange(series, "monthly-rate").percent + 0.01) < 1e-8,
  );
  assert.equal(annualPriceChange(series.slice(1), "monthly-rate"), undefined);
  assert.equal(
    annualPriceChange([series[1], ...series.slice(1)], "monthly-rate"),
    undefined,
  );
  assert.equal(
    annualPriceChange(
      [
        ["2024-11-01", 200],
        ["2025-12-01", 250],
      ],
      "index",
    ),
    undefined,
  );
  assert.equal(
    annualPriceChange(
      [
        ["2024-12-01", 200],
        ["2025-12-01", 250],
      ],
      "index",
    ).percent,
    25,
  );
});
