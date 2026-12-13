import assert from "node:assert/strict";
import { test } from "node:test";
import {
  maxAmount,
  maxMonths,
  simulateCompoundInterest,
} from "../src/lib/compound-interest.ts";

const sample = {
  initial: 1000,
  contribution: 100,
  ratePercent: 1,
  ratePeriod: "month",
  months: 12,
  timing: "start",
};

function simulate(changes = {}) {
  return simulateCompoundInterest({ ...sample, ...changes });
}

// Referências geradas mês a mês com Decimal, sem arredondar cada período.
test("os aportes no início e no fim do mês seguem a ordem de capitalização", () => {
  const start = simulate();
  const end = simulate({ timing: "end" });
  assert.equal(start.balance, 2407.76);
  assert.equal(end.balance, 2395.08);
  assert.equal(start.contributed, 2200);
  assert.equal(end.contributed, 2200);
  assert.equal(start.interest, 207.76);
  assert.equal(end.interest, 195.08);

  const bcbInput = {
    initial: 0,
    contribution: 150,
    months: 8,
    ratePercent: 1.2,
  };
  assert.equal(simulate(bcbInput).balance, 1266.65);
  assert.equal(simulate({ ...bcbInput, timing: "end" }).balance, 1251.63);
  assert.equal(simulate({ initial: 0, months: 1, timing: "end" }).balance, 100);
  assert.equal(
    simulate({ initial: 0, months: 1, timing: "start" }).balance,
    101,
  );
});

test("a taxa anual efetiva produz a taxa mensal equivalente", () => {
  const expected = simulate();
  const equivalent = simulate({
    ratePercent: 12.682503013196972,
    ratePeriod: "year",
  });
  assert.ok(Math.abs(equivalent.monthlyRate - 0.01) < 1e-14);
  assert.equal(equivalent.balance, expected.balance);
  assert.equal(
    simulate({ ratePercent: 12, ratePeriod: "year", contribution: 0 }).balance,
    1120,
  );
});

test("taxa zero, prazo zero, aporte zero e saldo zero têm resultados definidos", () => {
  const flat = simulate({ ratePercent: 0 });
  assert.deepEqual(flat, {
    balance: 2200,
    contributed: 2200,
    interest: 0,
    monthlyRate: 0,
  });
  assert.deepEqual(simulate({ ratePercent: 0, timing: "end" }), flat);
  assert.equal(simulate({ months: 0 }).balance, 1000);
  assert.equal(simulate({ contribution: 0 }).balance, 1126.83);
  assert.equal(
    simulate({ initial: 0, contribution: 0, ratePercent: 1e100 }).balance,
    0,
  );
  assert.equal(
    simulate({ ratePercent: 0, months: maxMonths, contribution: 1 }).balance,
    2200,
  );
});

test("as projeções com taxa negativa mantêm a diferença de capitalização", () => {
  const start = simulate({ ratePercent: -1 });
  const end = simulate({ ratePercent: -1, timing: "end" });
  assert.equal(start.balance, 2011.17);
  assert.equal(end.balance, 2022.54);
  assert.equal(start.interest, -188.83);
  assert.equal(end.interest, -177.46);
  assert.equal(
    simulate({
      initial: 735_943_447.73,
      contribution: 4573.36,
      ratePercent: -99.999999,
      ratePeriod: "year",
      months: 1,
    }).balance,
    158_555_194.67,
  );
});

test("arredonda só na saída, com totais que reconciliam em centavos", () => {
  const halfCent = simulate({
    initial: 1,
    contribution: 0,
    months: 1,
    ratePercent: 0.5,
  });
  assert.equal(halfCent.balance, 1.01);
  assert.equal(halfCent.interest, 0.01);
  const small = simulate({
    initial: 50,
    contribution: 1,
    months: 3,
    ratePercent: 0.000001,
  });
  assert.equal(small.balance, 53);
  assert.equal(small.contributed, 53);
  assert.equal(small.interest, 0);
  const deposits = simulate({
    initial: 0.1,
    contribution: 0.1,
    ratePercent: 0,
    months: 3,
  });
  assert.equal(deposits.contributed, 0.4);
  assert.equal(deposits.balance, 0.4);
});

test("distingue meio centavo exato de um valor logo abaixo em saldos altos", () => {
  const near = {
    initial: 900_499_999.99,
    contribution: 0,
    ratePercent: 0.000001,
  };
  assert.equal(simulate({ ...near, months: 1 }).balance, 900_500_008.99);
  assert.equal(
    simulate({ ...near, months: 12, ratePeriod: "year" }).balance,
    900_500_008.99,
  );
  assert.equal(
    simulate({ ...near, initial: 900_500_000, months: 1 }).balance,
    900_500_009.01,
  );
  const deposit = {
    initial: 0.01,
    contribution: 0.99,
    months: 1,
    ratePercent: 0.5,
  };
  assert.equal(simulate(deposit).balance, 1.01);
  assert.equal(simulate({ ...deposit, timing: "end" }).balance, 1);
});

test("rejeita entradas e saldos fora dos limites numéricos", () => {
  for (const change of [
    { initial: -0.01 },
    { initial: 1.001 },
    { contribution: Number.POSITIVE_INFINITY },
    { initial: maxAmount + 0.01 },
    { ratePercent: -100 },
    { ratePercent: Number.NaN },
    { ratePeriod: "week" },
    { timing: "middle" },
    { months: -1 },
    { months: 1.5 },
    { months: maxMonths + 1 },
    { initial: maxAmount, contribution: 0.01, ratePercent: 0, months: 1 },
    { initial: maxAmount, contribution: 0, ratePercent: 1, months: 1 },
    { ratePercent: 1e100, months: maxMonths },
  ])
    assert.equal(simulate(change), undefined, JSON.stringify(change));
  assert.equal(
    simulate({ initial: maxAmount, contribution: 0, ratePercent: 0 }).balance,
    maxAmount,
  );
});
