import assert from "node:assert/strict";
import { test } from "node:test";
import {
  calculateSavingsGoal,
  maxGoalAmount,
  maxGoalMonths,
} from "../src/lib/savings-goal.ts";

test("calcula o aporte mínimo em centavos descontando o que já foi guardado", () => {
  assert.deepEqual(
    calculateSavingsGoal({
      mode: "contribution",
      target: 9600,
      saved: 0,
      months: 24,
    }),
    { kind: "contribution", remaining: 9600, monthly: 400 },
  );
  assert.deepEqual(
    calculateSavingsGoal({
      mode: "contribution",
      target: 1200,
      saved: 200,
      months: 12,
    }),
    { kind: "contribution", remaining: 1000, monthly: 83.34 },
  );
  assert.deepEqual(
    calculateSavingsGoal({
      mode: "contribution",
      target: 0.03,
      saved: 0.02,
      months: 2,
    }),
    { kind: "contribution", remaining: 0.01, monthly: 0.01 },
  );
});

test("calcula o primeiro mês em que o aporte acumula o valor restante", () => {
  assert.deepEqual(
    calculateSavingsGoal({
      mode: "duration",
      target: 9600,
      saved: 0,
      monthly: 400,
    }),
    { kind: "duration", remaining: 9600, months: 24 },
  );
  assert.deepEqual(
    calculateSavingsGoal({
      mode: "duration",
      target: 1200,
      saved: 200,
      monthly: 300,
    }),
    { kind: "duration", remaining: 1000, months: 4 },
  );
  assert.deepEqual(
    calculateSavingsGoal({
      mode: "duration",
      target: maxGoalAmount,
      saved: 0,
      monthly: 0.01,
    }),
    { kind: "duration", remaining: maxGoalAmount, months: 100_000_000_000 },
  );
});

test("distingue meta atingida de uma meta pendente com aporte zero", () => {
  assert.deepEqual(
    calculateSavingsGoal({
      mode: "duration",
      target: 100,
      saved: 100,
      monthly: 0,
    }),
    { kind: "reached", remaining: 0 },
  );
  assert.deepEqual(
    calculateSavingsGoal({
      mode: "contribution",
      target: 100,
      saved: 150,
      months: Number.NaN,
    }),
    { kind: "reached", remaining: 0 },
  );
  assert.deepEqual(
    calculateSavingsGoal({
      mode: "duration",
      target: 100,
      saved: 50,
      monthly: 0,
    }),
    { kind: "duration", remaining: 50, months: null },
  );
});

test("valida montantes e prazos antes de calcular", () => {
  const contribution = {
    mode: "contribution",
    target: 100,
    saved: 0,
    months: 12,
  };
  for (const input of [
    { target: 0 },
    { target: Number.NaN },
    { target: maxGoalAmount + 0.01 },
    { saved: -0.01 },
    { saved: 0.001 },
    { months: 0 },
    { months: 1.5 },
    { months: maxGoalMonths + 1 },
  ])
    assert.equal(
      calculateSavingsGoal({ ...contribution, ...input }),
      undefined,
    );
  for (const monthly of [
    -1,
    0.001,
    Number.POSITIVE_INFINITY,
    maxGoalAmount + 1,
  ]) {
    assert.equal(
      calculateSavingsGoal({
        mode: "duration",
        target: 100,
        saved: 0,
        monthly,
      }),
      undefined,
    );
  }
  assert.equal(
    calculateSavingsGoal({ ...contribution, months: maxGoalMonths }).monthly,
    0.09,
  );
});
