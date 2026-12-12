import assert from "node:assert/strict";
import { test } from "node:test";
import { URL } from "node:url";
import { convertAmount, parseAmount } from "../src/lib/currency-conversion.ts";
import { quoteChange } from "../src/lib/format-number.ts";
import {
  fetchClosingQuote,
  parseClosingQuote,
  quoteReading,
} from "../src/lib/ptax.ts";

const now = Date.parse("2030-09-16T18:30:00Z");
const observedAt = Date.parse("2030-09-16T16:09:20.232Z");
const day = 24 * 60 * 60 * 1000;

// Valores artificiais para testar regras, sem uso na interface.
function bulletin(date, rate, type = "Fechamento") {
  return {
    tipoBoletim: type,
    cotacaoVenda: rate,
    cotacaoCompra: 1,
    dataHoraCotacao: date,
  };
}

const latest = bulletin("2030-09-16 13:09:20.232493", 6);
const older = bulletin("2030-09-13 13:10:00", 5);

test("a PTAX usa venda de fechamento e compara datas distintas", () => {
  const value = [
    latest,
    bulletin("2030-09-16 13:01:00", 7),
    bulletin("2030-09-16 13:30:00", 8, "Intermediário"),
    older,
  ];
  const quote = parseClosingQuote({ value }, now);
  assert.equal(quote.rate, 6);
  assert.ok(Math.abs(quote.change - 0.2) < 1e-12);
  assert.equal(quote.observedAt, observedAt);
  assert.equal(quote.fetchedAt, now);
});

test("a PTAX descarta datas e taxas inválidas e omite variação sem comparação", () => {
  const value = [
    bulletin("2030-09-14 13:10:00", "9"),
    bulletin("2030-09-15 13:10:00", 0),
    bulletin("2030-09-31 13:10:00", 9),
    bulletin("2030-09-17 13:10:00", 9),
    latest,
  ];
  assert.equal(parseClosingQuote({ value }, now).change, null);
  assert.throws(() => parseClosingQuote({}, now), /indisponível/);
  assert.throws(
    () => parseClosingQuote({ value: [older] }, now + 5 * day),
    /janela de uso/,
  );
  assert.equal(quoteChange(null), "Variação indisponível");
  assert.match(quoteChange(0), /^Sem variação/);
  assert.match(quoteChange(-0.01), /^Queda/);
});

test("uma falha conserva um fechamento utilizável com aviso de atraso", () => {
  const quote = parseClosingQuote({ value: [latest, older] }, now);
  assert.deepEqual(quoteReading(quote, now), { quote, stale: false });
  assert.deepEqual(quoteReading(quote, now, true), { quote, stale: true });
  assert.equal(quoteReading(quote, now + 4 * day)?.stale, true);
  assert.equal(quoteReading(quote, now + 8 * day, true), undefined);
  assert.equal(quoteReading({ ...quote, rate: 0 }, now, true), undefined);
  assert.equal(quoteReading({ ...quote, fetchedAt: now + 1 }, now), undefined);
});

test("a consulta envia apenas par e período e propaga falhas", async () => {
  const quote = await fetchClosingQuote(
    "EUR",
    async (url, options) => {
      assert.equal(new URL(url).hostname, "olinda.bcb.gov.br");
      assert.equal(
        new URL(url).search,
        "?@moeda=%27EUR%27&@dataInicial=%2709-02-2030%27&@dataFinalCotacao=%2709-16-2030%27&$format=json",
      );
      assert.equal(options.credentials, "omit");
      assert.equal(options.referrerPolicy, "no-referrer");
      assert.ok(options.signal instanceof globalThis.AbortSignal);
      return globalThis.Response.json({ value: [latest] });
    },
    () => now,
  );
  assert.equal(quote.rate, 6);
  await assert.rejects(
    fetchClosingQuote(
      "USD",
      async () => new globalThis.Response(null, { status: 503 }),
    ),
    /HTTP 503/,
  );
  await assert.rejects(
    fetchClosingQuote("USD", async () => {
      throw new globalThis.DOMException("Tempo esgotado", "TimeoutError");
    }),
    { name: "TimeoutError" },
  );
});

test("a conversão usa valores em pt-BR e funciona nos dois sentidos", () => {
  assert.equal(parseAmount("1.234,56"), 1234.56);
  assert.equal(parseAmount(" 0,00 "), 0);
  assert.equal(parseAmount("100,5"), 100.5);
  for (const input of ["", "-1", "1.23", "1,234", "2e4", "R$ 100", "1 000"]) {
    assert.equal(parseAmount(input), undefined);
  }
  assert.equal(convertAmount(20, 6, true), 120);
  assert.equal(convertAmount(120, 6, false), 20);
});
