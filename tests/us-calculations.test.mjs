import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateUs } from "../src/lib/us-calculations.ts";

function displayed(slug, values) {
  return calculateUs(slug, values).map(([, result]) => result.toFixed(2));
}

test("U.S. calculators match reference examples", () => {
  assert.deepEqual(displayed("compound-interest-calculator", [1000, 0, 5, 1]), [
    "1050.00",
    "1000.00",
    "50.00",
  ]);
  assert.deepEqual(displayed("savings-calculator", [5000, 1000, 12]), [
    "333.34",
    "4000.00",
  ]);
  assert.deepEqual(displayed("investment-calculator", [1000, 0, 1, 3, 7]), [
    "1030.00",
    "1070.00",
  ]);
  assert.deepEqual(
    displayed("mortgage-calculator", [350000, 70000, 6, 30, 3600, 0]).slice(
      0,
      2,
    ),
    ["1678.74", "1978.74"],
  );
  assert.equal(displayed("loan-calculator", [10000, 6, 36])[0], "304.22");
  assert.deepEqual(displayed("retirement-calculator", [1000, 0, 5, 1, 5]), [
    "1050.00",
    "1000.00",
  ]);
  assert.deepEqual(displayed("inflation-calculator", [100, 3, 1]), [
    "103.00",
    "97.09",
  ]);
});

test("loan and savings edge cases remain well defined", () => {
  assert.deepEqual(displayed("loan-calculator", [1200, 0, 12]), [
    "100.00",
    "0.00",
    "1200.00",
  ]);
  assert.deepEqual(
    displayed("mortgage-calculator", [150000, 150000, 6, 30, 1200, 0]),
    ["0.00", "100.00", "0.00"],
  );
  assert.throws(
    () => calculateUs("mortgage-calculator", [150000, 150001, 6, 30, 0, 0]),
    RangeError,
  );
  assert.deepEqual(displayed("savings-calculator", [1000, 1500, 12]), [
    "0.00",
    "0.00",
  ]);
});

test("U.S. retirement accounts, refinancing, student loans, and APY", () => {
  assert.deepEqual(displayed("401k-calculator", [0, 60000, 6, 50, 6, 0, 1]), [
    "3600.00",
    "1800.00",
    "5400.00",
    "0.00",
  ]);
  assert.deepEqual(displayed("roth-ira-calculator", [1000, 3000, 5, 1]), [
    "4050.00",
    "4000.00",
    "50.00",
  ]);
  assert.equal(
    displayed("roth-ira-calculator", [1000, 3000, 0, 10])[0],
    "31000.00",
  );
  assert.deepEqual(
    displayed("student-loan-calculator", [25000, 6, 120]).slice(0, 2),
    ["277.55", "8306.15"],
  );
  assert.deepEqual(
    calculateUs(
      "mortgage-refinance-calculator",
      [120000, 0, 120, 0, 200, 8000],
    ).at(-1),
    ["Simple break-even", 20, "months"],
  );
  assert.equal(
    calculateUs("mortgage-refinance-calculator", [120000, 0, 120, 0, 120, 8000])
      .length,
    4,
  );
  const [yieldResult] = calculateUs("apy-calculator", [1000, 5, 12]);
  assert.equal(yieldResult[1].toFixed(4), "5.1162");
  assert.equal(yieldResult[2], "percent");
  assert.throws(() => calculateUs("apy-calculator", [1000, 5, 0]), RangeError);
});

test("localized everyday calculators agree with their worked examples", () => {
  assert.equal(
    displayed("monthly-budget-calculator", [3500, 1700, 900, 300])[2],
    "600.00",
  );
  assert.deepEqual(
    displayed("emergency-fund-calculator", [2000, 3, 1200, 12]),
    ["6000.00", "4800.00", "400.00"],
  );
  assert.deepEqual(
    displayed("installments-vs-upfront-calculator", [900, 85, 12]).slice(0, 2),
    ["1020.00", "120.00"],
  );
  assert.deepEqual(displayed("spending-cut-calculator", [3500, 3100, 50]), [
    "400.00",
    "450.00",
    "600.00",
  ]);
  assert.throws(
    () => calculateUs("spending-cut-calculator", [100, 50, 70]),
    RangeError,
  );
});

test("credit card payoff compares fixed payments using the shared debt model", () => {
  const result = calculateUs(
    "credit-card-payoff-calculator",
    [1200, 0, 100, 50],
  );
  assert.deepEqual(
    result.map(([, value]) => value),
    [12, 8, 0, 0, 0, 4],
  );
  assert.equal(result[0][2], "months");
  assert.throws(
    () => calculateUs("credit-card-payoff-calculator", [1200, 24, 24, 10]),
    RangeError,
  );
});

test("localized portal calculators match shared results and have reciprocal routes", async () => {
  const { localizedPortalTools } =
    await import("../src/data/portal-tools.en.ts");
  const { alternates } = await import("../src/lib/locales.ts");
  for (const [slug, { source, example }] of Object.entries(
    localizedPortalTools,
  )) {
    const values = source.fields.map((field) => field.example);
    assert.deepEqual(
      calculateUs(slug, values).map(([, number]) => number),
      example,
      slug,
    );
    assert.deepEqual(alternates("en/" + slug + "/"), [
      "ferramentas/calculo/" + source.slug + "/",
      "en/" + slug + "/",
    ]);
  }
  assert.deepEqual(calculateUs("solar-payback-calculator", [1000, 10, 20, 0]), [
    ["Estimated annual savings", -120, undefined],
  ]);
});

test("localized farming tools retain quantity, currency, and unit semantics", () => {
  const feed = calculateUs(
    "feed-cost-and-conversion-calculator",
    [30, 2, 30, 30, 1, 25, 15],
  );
  assert.deepEqual(feed.slice(0, 2), [
    ["Total feed (kg)", 1800, "number"],
    ["Equivalent bags", 72, "number"],
  ]);
  assert.equal(feed.find(([label]) => label === "Total cost")[1], 2160);
  const eggs = calculateUs("feed-and-egg-unit-converter", [1, 4, 25, 30, 30]);
  assert.deepEqual(eggs[1], ["Dozens", 2.5, "number"]);
  const loss = calculateUs("livestock-loss-calculator", [100, 100, 6000, 100]);
  assert.equal(loss[1][1], 0);
  assert.equal(
    loss.some(([label]) => label === "Cost per surviving animal"),
    false,
  );
  const batch = calculateUs(
    "livestock-production-calculator",
    [10, 30, 75, 1, 2, 0, 25, 30, 1, 0, 3, 0, 500],
  );
  assert.deepEqual(batch[1], ["Feed (kg)", 600, "number"]);
  assert.equal(batch.find(([label]) => label === "Estimated profit")[1], 1930);
});

test("American payroll and land tools use manual inputs and correct units", () => {
  assert.deepEqual(displayed("overtime-pay-calculator", [20, 40, 5, 1.5]), [
    "800.00",
    "150.00",
    "950.00",
  ]);
  assert.deepEqual(
    displayed("take-home-pay-calculator", [3000, 450, 150, 100]),
    ["700.00", "2300.00"],
  );
  assert.equal(
    displayed("cattle-carcass-cost-calculator", [1200, 60, 1600])[1],
    "2.22",
  );
  assert.equal(
    calculateUs("land-area-converter-calculator", [1, 1])[0][1].toFixed(4),
    "2.4711",
  );
});

test("English compound interest supports monthly and annual rates and contribution timing", () => {
  const start = calculateUs(
    "compound-interest-calculator",
    [0, 100, 10, 1, 1, 1, 1],
  );
  const end = calculateUs(
    "compound-interest-calculator",
    [0, 100, 10, 1, 1, 1, 0],
  );
  assert.equal(start[0][1], 110);
  assert.equal(end[0][1], 100);
  assert.deepEqual(
    calculateUs("savings-calculator", [5000, 1000, 12, 1, 250]),
    [
      ["Months to reach the goal", 16, "months"],
      ["Remaining savings goal", 4000],
    ],
  );
});
