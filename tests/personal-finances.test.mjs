import assert from "node:assert/strict";
import { test } from "node:test";
import { financePdf } from "../src/lib/finance-pdf.ts";
import {
  financeCsvCell,
  financeTotals,
  readFinances,
} from "../src/lib/personal-finances.ts";

test("finance PDF has valid byte offsets, pages and escaped text", () => {
  const document = financePdf("Minhas Finanças", [
    "Saldo (BRL) \\ R$ 80,00",
    ...Array(43).fill("Janeiro"),
  ]);
  const index = Number(document.match(/startxref\n(\d+)/)[1]);
  assert.equal(document.slice(index, index + 4), "xref");
  assert.match(document, /\/Count 2\b/);
  assert.ok(document.includes("Minhas Finan\\347as"));
  assert.ok(document.includes("Saldo \\(BRL\\) \\\\ R$ 80,00"));
  for (const [position, [, offset]] of [
    ...document.slice(index).matchAll(/^(\d{10}) 00000 n /gm),
  ].entries())
    assert.ok(
      document.slice(Number(offset)).startsWith(`${position + 1} 0 obj\n`),
    );
});

test("legacy calendars migrate and monthly/annual balances use integer cents", () => {
  const entries = [
    { memo: "Income", due: "2026-01-01", cents: 10001, done: true },
    { memo: "Food", due: "2026-01-03", cents: -2002, done: false },
    { memo: "Rent", due: "2026-02-11", cents: -3003, done: true },
  ];
  const data = readFinances(entries);
  assert.deepEqual(data.items, entries);
  assert.deepEqual(data.goals, []);
  assert.deepEqual(financeTotals(entries, "2026-01"), {
    income: 10001,
    expenses: 2002,
    projected: 7999,
    settled: 10001,
  });
  assert.deepEqual(financeTotals(entries, "2026"), {
    income: 10001,
    expenses: 5005,
    projected: 4996,
    settled: 6998,
  });
});

test("restore rejects impossible dates and duplicate budgets, CSV neutralizes formulas", () => {
  assert.throws(() =>
    readFinances([
      { memo: "Rent", due: "2026-02-30", cents: -100, done: false },
    ]),
  );
  const budget = { month: "2026-02", category: "Food", cents: 100 };
  assert.throws(() =>
    readFinances({
      items: [],
      categories: [],
      budgets: [budget, budget],
      goals: [],
    }),
  );
  assert.equal(financeCsvCell(' =SUM("x")'), '"\' =SUM(""x"")"');
});

test("complete backups round-trip goals, categories, budgets and subscription details", () => {
  const data = {
    categories: ["Pets"],
    items: [
      {
        memo: "Pet supplies",
        due: "2026-10-01",
        cents: -1250,
        done: true,
        category: "Pets",
        series: "monthly-pet",
      },
    ],
    budgets: [{ month: "2026-10", category: "Pets", cents: 4000 }],
    goals: [
      { name: "Emergency fund", due: "2027-02-01", target: 10000, saved: 2500 },
    ],
  };
  assert.deepEqual(
    readFinances(
      JSON.parse(JSON.stringify({ schema: "agenda-v1-usd", ...data })),
    ),
    data,
  );
});
