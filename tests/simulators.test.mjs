import assert from "node:assert/strict";
import { test } from "node:test";
import {
  planDebt,
  planBudget,
  planFeed,
  comparePayments,
  planReserve,
  planSpending,
} from "../src/lib/simulators.ts";

test("orçamento distingue saldo, meta, déficit e renda inválida", () => {
  const data = { income: 10000, fixed: 4000, variable: 3000, savings: 3000 };
  assert.deepEqual(planBudget(data), {
    expenses: 7000,
    balance: 3000,
    afterGoal: 0,
    share: 0.7,
  });
  assert.equal(planBudget({ ...data, variable: 7001 }).balance, -1001);
  assert.throws(() => planBudget({ ...data, income: 0 }), RangeError);
  assert.throws(() => planBudget({ ...data, fixed: -1 }), RangeError);
});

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

test("pagamentos no fim do mês, juros e última parcela ajustada", () => {
  const result = planDebt({
    debt: 10000,
    rate: 1000,
    payment: 6000,
    extra: 5000,
  });
  assert.deepEqual(result.current, { months: 2, total: 1500 });
  assert.deepEqual(result.accelerated, { months: 1, total: 1000 });
  assert.equal(result.savings, 500);
  assert.equal(result.monthsSaved, 1);
});
test("prazo fixo e taxa zero", () => {
  const result = planDebt({ debt: 120000, rate: 0, term: 12, extra: 10000 });
  assert.equal(result.payment, 10000);
  assert.equal(result.monthsSaved, 6);
  assert.equal(result.savings, 0);
  assert.equal(planDebt({ debt: 10000, rate: 1000, term: 2 }).payment, 5762);
});
test("recusa dívidas sem amortização e durações excessivas", () => {
  for (const payment of [0, 1, 1000, -1, NaN])
    assert.throws(() => planDebt({ debt: 10000, rate: 1000, payment }));
  assert.throws(() => planDebt({ debt: 999999, rate: 0, payment: 1 }));
  assert.throws(() => planDebt({ debt: 1000, rate: 0, term: 1201 }));
});
test("preço em centavos por saca ou kg é equivalente", () => {
  const common = {
    animals: 10,
    intake: 0.125,
    days: 30,
    weight: 50,
    gain: 1.5,
  };
  const byBag = planFeed({ ...common, bagPrice: 10000 });
  assert.deepEqual(byBag, planFeed({ ...common, kgPrice: 200 }));
  assert.deepEqual(byBag, {
    kg: 37.5,
    bags: 0.75,
    daily: 250,
    total: 7500,
    perAnimal: 750,
    ratio: 2.5,
    perGain: 500,
  });
});
test("peso da saca é opcional somente com preço por kg", () => {
  const common = { animals: 2, intake: 1, days: 10, gain: 2 };
  assert.equal(planFeed({ ...common, kgPrice: 200 }).bags, undefined);
  assert.throws(() => planFeed({ ...common, bagPrice: 12000 }));
  for (const gain of [0, -1, Infinity, NaN])
    assert.throws(() => planFeed({ ...common, kgPrice: 200, gain }));
});
