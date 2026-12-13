import assert from "node:assert/strict";
import { test } from "node:test";
import {
  comparePayments,
  planReserve,
  planSpending,
} from "../src/lib/simulators.ts";

test("o parcelamento compara o total e a diferença sobre o preço à vista", () => {
  const { monthlyRate, ...totals } = comparePayments(100_000, 30_000, 4);
  assert.deepEqual(totals, {
    total: 120_000,
    difference: 20_000,
    relative: 0.2,
  });
  assert.equal(comparePayments(100_000, 24_000, 4).difference, -4_000);
  assert.equal(comparePayments(100_000, 24_000, 4).monthlyRate, null);
  assert.equal(comparePayments(100_000, 25_000, 4).difference, 0);
  assert.equal(comparePayments(100_000, 25_000, 4).monthlyRate, 0);
  assert.ok(
    Math.abs(comparePayments(100_000, 105_000, 1).monthlyRate - 0.05) < 1e-12,
  );
  assert.ok(
    Math.abs(
      30_000 *
        [1, 2, 3, 4].reduce((sum, n) => sum + (1 + monthlyRate) ** -n, 0) -
        100_000,
    ) < 1e-7,
  );
});

test("a reserva usa a cobertura escolhida e arredonda para cima ao centavo", () => {
  assert.deepEqual(planReserve(200_000, 3, 0, 7), {
    goal: 600_000,
    remaining: 600_000,
    monthly: 85_715,
  });
  assert.deepEqual(planReserve(200_000, 3, 700_000, 7), {
    goal: 600_000,
    remaining: 0,
    monthly: 0,
  });
});

test("o corte mostra saldo positivo ou negativo e a redução acumulada", () => {
  assert.deepEqual(planSpending(300_000, 350_000, 30_000), {
    before: -50_000,
    after: -20_000,
    yearly: 360_000,
  });
  assert.deepEqual(planSpending(300_000, 250_000, 0), {
    before: 50_000,
    after: 50_000,
    yearly: 0,
  });
});
