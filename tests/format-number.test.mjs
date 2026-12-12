import assert from "node:assert/strict";
import { test } from "node:test";
import { formatBRL, formatChange } from "../src/lib/format-number.ts";

test("formata milhares e centavos em reais", () => {
  assert.equal(formatBRL(12345.67), "R$\u00a012.345,67");
});

test("mantém sinal explícito nas variações diferentes de zero", () => {
  assert.equal(formatChange(0.0125), "+1,25%");
  assert.equal(formatChange(-0.008), "-0,80%");
  assert.equal(formatChange(0), "0,00%");
});
