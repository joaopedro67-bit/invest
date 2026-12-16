import assert from "node:assert/strict";
import { test } from "node:test";
import {
  cashReport,
  diagnosis,
  seasonal,
  project,
} from "../src/lib/local-analysis.ts";
import { sheetValue } from "../src/lib/sheet.ts";
import { encryptBackup, decryptBackup } from "../src/lib/private-backup.ts";
test("agrega centavos, ignora a lixeira e compara meses equivalentes", () => {
  const rows = cashReport([
    { date: "2026-12-01", kind: "Receita", value: 20.1 },
    { date: "2026-12-01", kind: "Despesa", value: 25.2 },
    { date: "2026-12-01", kind: "Receita", value: 1000, deleted: true },
    { date: "2025-12-01", kind: "Receita", value: 10.1 },
  ]);
  assert.equal(rows[1].balance, -5.1);
  assert.match(diagnosis(rows, "2026-12"), /superam/);
  assert.deepEqual(seasonal(rows), [
    { month: 12, observations: 2, average: (10.1 + 20.1) / 2 },
  ]);
});
test("projeção reproduz fluxo sem juros e rejeita taxas fora de ordem", () => {
  const assumptions = {
    initial: 100,
    monthly: -25,
    months: 4,
    low: 0,
    base: 0,
    high: 0,
  };
  assert.deepEqual(project(assumptions), {
    scenarios: [0, 0, 0],
    probability: [0, 0, 0],
    negative: 0,
  });
  assert.throws(() => project({ ...assumptions, base: -1 }));
});
test("planilha resolve referências e recusa ciclos, divisão por zero e código", () => {
  assert.equal(sheetValue({ A1: "2,5", A2: "=A1*4", B1: "=A2+2" }, "B1"), 12);
  assert.throws(
    () => sheetValue({ A1: "=B1+1", B1: "=A1-1" }, "A1"),
    /circular/,
  );
  assert.throws(() => sheetValue({ A1: "=1/0" }, "A1"), /zero/);
  assert.throws(() => sheetValue({ A1: "=alert(1)" }, "A1"));
});
test("backup criptografado só abre com a senha certa", async () => {
  const backup = await encryptBackup("R$ 123,45", "senha-de-exemplo-local");
  assert.ok(!JSON.stringify(backup).includes("123,45"));
  assert.equal(
    await decryptBackup(backup, "senha-de-exemplo-local"),
    "R$ 123,45",
  );
  await assert.rejects(decryptBackup(backup, "senha-incorreta-local"));
});
