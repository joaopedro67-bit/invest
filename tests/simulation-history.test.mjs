import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createSimulationHistory,
  goalHistoryMonthly,
  goalHistoryMonths,
  parseSimulationHistory,
  simulationHistoryLimit,
  simulationHistoryKey,
  simulationRetentionDays,
} from "../src/lib/simulation-history.ts";

const interest = "juros-compostos";
const goal = "meta-financeira";
const base = "/invest/";
const instant = 1_800_000_000_000;
const retention = simulationRetentionDays * 86_400_000;
const compound = {
  initial: 500.01,
  contribution: 150.59,
  ratePercent: -0.123456,
  ratePeriod: "year",
  durationUnit: "year",
  months: 24,
  timing: "end",
};
const byDeadline = {
  mode: "contribution",
  target: 1000,
  saved: 10,
  months: 24,
};
const byAmount = { mode: "duration", target: 1000, saved: 10, monthly: 50.25 };

function id(number) {
  return `00000000-0000-4000-8000-${String(number).padStart(12, "0")}`;
}

function memory() {
  const data = new Map();
  const storage = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: (key) => data.delete(key),
  };
  return { storage, data };
}

test("o histórico guarda somente os parâmetros aprovados para reprodução do cálculo", () => {
  const { storage, data } = memory();
  const history = createSimulationHistory(
    () => storage,
    base,
    interest,
    () => instant,
  );
  assert.deepEqual(history.read(), {
    state: "ready",
    entries: [],
    expired: false,
  });
  assert.equal(data.size, 0);
  assert.deepEqual(
    history.save(id(1), { ...compound, result: 999, freeText: "descartar" }),
    { ok: true },
  );
  const entry = { id: id(1), savedAt: instant, input: compound };
  assert.deepEqual(JSON.parse(data.get(history.key)), {
    version: 1,
    entries: [entry],
  });
  const reopened = createSimulationHistory(
    () => storage,
    base,
    interest,
    () => instant + 1000,
  );
  assert.deepEqual(reopened.read(), {
    state: "ready",
    entries: [entry],
    expired: false,
  });
  assert.deepEqual(reopened.save(id(1), compound), { ok: true });
  assert.equal(reopened.read().entries.length, 1);
});

test("restaura os dois modos de meta, com campo dispensável quando a meta foi cumprida", () => {
  const { storage } = memory();
  const history = createSimulationHistory(
    () => storage,
    base,
    goal,
    () => instant,
  );
  const reached = { ...byDeadline, saved: 1000, months: null };
  for (const [index, input] of [byDeadline, byAmount, reached].entries()) {
    assert.deepEqual(history.save(id(index), input), { ok: true });
  }
  assert.deepEqual(
    history.read().entries.map(({ input }) => input),
    [reached, byAmount, byDeadline],
  );
  assert.deepEqual(history.save(id(5), { ...byDeadline, months: null }), {
    ok: false,
    reason: "invalid",
  });
  assert.deepEqual(history.save(id(6), { ...byAmount, monthly: 0 }), {
    ok: true,
  });
  assert.equal(goalHistoryMonths(0), null);
  assert.equal(goalHistoryMonthly(Number.NaN), null);
});

test("expira no prazo de retenção e limpa o registro no acesso sem tocar em chaves vizinhas", () => {
  const { storage, data } = memory();
  let now = instant;
  const history = createSimulationHistory(
    () => storage,
    base,
    interest,
    () => now,
  );
  const otherTool = createSimulationHistory(
    () => storage,
    base,
    goal,
    () => now,
  );
  const otherBase = createSimulationHistory(
    () => storage,
    "/",
    interest,
    () => now,
  );
  assert.notEqual(history.key, otherTool.key);
  assert.notEqual(history.key, otherBase.key);
  history.save(id(1), compound);
  now += 10;
  history.save(id(2), compound);
  otherTool.save(id(3), byAmount);
  otherBase.save(id(4), compound);
  storage.setItem("investprofit:favoritos:/invest/", "lista separada");
  now = instant + retention - 1;
  assert.equal(history.read().entries.length, 2);
  now += 1;
  assert.deepEqual(
    history.read().entries.map(({ id }) => id),
    [id(2)],
  );
  assert.equal(history.read().expired, true);
  assert.deepEqual(history.prune(), { ok: true });
  assert.deepEqual(
    JSON.parse(data.get(history.key)).entries.map(({ id }) => id),
    [id(2)],
  );
  assert.deepEqual(history.remove(id(2)), { ok: true });
  assert.deepEqual(history.clear(), { ok: true });
  assert.equal(data.has(history.key), false);
  assert.equal(data.size, 3);
});

test("protege o formato anterior quando a versão é incompatível e valida os parâmetros", () => {
  const { storage, data } = memory();
  const key = simulationHistoryKey(base, interest);
  const payload = JSON.stringify({ version: 2, entries: [] });
  data.set(key, payload);
  const history = createSimulationHistory(
    () => storage,
    base,
    interest,
    () => instant,
  );
  assert.deepEqual(history.read(), { state: "unsupported" });
  assert.deepEqual(history.save(id(1), compound), {
    ok: false,
    reason: "unsupported",
  });
  assert.deepEqual(history.remove(id(1)), { ok: false, reason: "unsupported" });
  history.prune();
  assert.equal(data.get(key), payload);
  assert.deepEqual(history.clear(), { ok: true });
  for (const input of [
    { ...compound, ratePercent: 0.0000001 },
    { ...compound, months: 13 },
    { ...compound, initial: -1 },
    { ...compound, timing: "caption" },
  ]) {
    const raw = JSON.stringify({
      version: 1,
      entries: [{ id: id(1), savedAt: instant, input }],
    });
    assert.deepEqual(parseSimulationHistory(interest, raw, instant), {
      state: "invalid",
    });
  }
  assert.deepEqual(parseSimulationHistory(interest, "{", instant), {
    state: "invalid",
  });
});

test("respeita o limite, não substitui itens e preserva o estado diante de falha", () => {
  const { storage } = memory();
  const history = createSimulationHistory(
    () => storage,
    base,
    goal,
    () => instant,
  );
  for (let index = 0; index < simulationHistoryLimit; index++)
    history.save(id(index), byAmount);
  assert.deepEqual(history.save(id(50), byAmount), {
    ok: false,
    reason: "limit",
  });
  assert.equal(history.read().entries.length, simulationHistoryLimit);
  assert.equal(history.read().entries.at(-1).id, id(0));
  assert.deepEqual(history.remove(id(0)), { ok: true });
  storage.setItem = () => {
    throw new Error("quota");
  };
  assert.deepEqual(history.save(id(50), byAmount), {
    ok: false,
    reason: "write",
  });
  assert.equal(history.read().entries.length, simulationHistoryLimit - 1);
  const blocked = createSimulationHistory(
    () => {
      throw new Error("blocked");
    },
    base,
    goal,
  );
  assert.deepEqual(blocked.read(), { state: "unavailable" });
  assert.deepEqual(blocked.save(id(50), byAmount), {
    ok: false,
    reason: "unavailable",
  });
});
