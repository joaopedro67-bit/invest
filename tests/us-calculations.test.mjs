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
