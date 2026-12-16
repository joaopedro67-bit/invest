import { test } from "node:test";
import assert from "node:assert/strict";
import { parseStatement } from "../src/lib/statements.ts";
test("extrato valida datas e preserva o sinal e a descrição entre aspas", () => {
  assert.deepEqual(
    parseStatement(
      'data;descricao;valor\n2026-12-15;"Mercado; bairro";-25,40',
      "csv",
    ),
    [{ date: "2026-12-15", name: "Mercado; bairro", amount: -25.4 }],
  );
  assert.throws(
    () => parseStatement("data;descricao;valor\n2026-02-31;Mercado;-25", "csv"),
    /Data/,
  );
});
test("OFX aceita reais e ignora os dados bancários da conta", () => {
  const raw =
    "<CURDEF>BRL<ACCTID>000001<BANKTRANLIST><STMTTRN><DTPOSTED>20261215150000<TRNAMT>100.00<NAME>Receita</STMTTRN></BANKTRANLIST>";
  assert.deepEqual(parseStatement(raw, "ofx"), [
    { date: "2026-12-15", name: "Receita", amount: 100 },
  ]);
  assert.throws(() => parseStatement(raw.replace("BRL", "USD"), "ofx"), /BRL/);
});
