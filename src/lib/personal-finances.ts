export type FinanceEntry = {
  memo: string;
  due: string;
  cents: number;
  done: boolean;
  category?: string;
  series?: string;
};

export type FinanceGoal = {
  name: string;
  target: number;
  saved: number;
  due: string;
};
export type FinanceData = {
  items: FinanceEntry[];
  categories: string[];
  budgets: { month: string; category: string; cents: number }[];
  goals: FinanceGoal[];
};

export const emptyFinances = (): FinanceData => ({
  items: [],
  categories: [],
  budgets: [],
  goals: [],
});

const amount = (value: unknown): value is number =>
  typeof value === "number" &&
  Number.isSafeInteger(value) &&
  Math.abs(value) <= 99_999_999_999;
const name = (value: unknown): value is string =>
  typeof value === "string" &&
  value === value.trim() &&
  value.length > 0 &&
  value.length <= 60;
const month = (value: unknown): value is string =>
  typeof value === "string" &&
  /^(?:19\d\d|[2-9]\d{3})-(?:0[1-9]|1[0-2])$/.test(value);
export function financeDate(value: unknown): value is string {
  if (
    typeof value !== "string" ||
    !month(value.slice(0, 7)) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  )
    return false;
  const date = new Date(value);
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

export function readFinances(value: unknown): FinanceData {
  const data = (
    Array.isArray(value) ? { ...emptyFinances(), items: value } : value
  ) as FinanceData;
  if (
    !data ||
    !Array.isArray(data.categories) ||
    data.categories.length > 120 ||
    !data.categories.every(name) ||
    new Set(data.categories).size !== data.categories.length ||
    !Array.isArray(data.items) ||
    data.items.length > 10000 ||
    !data.items.every(
      (x) =>
        x &&
        name(x.memo) &&
        financeDate(x.due) &&
        amount(x.cents) &&
        x.cents !== 0 &&
        typeof x.done === "boolean" &&
        (x.category === undefined || name(x.category)) &&
        (x.series === undefined || name(x.series)),
    ) ||
    !Array.isArray(data.budgets) ||
    data.budgets.length > 3000 ||
    !data.budgets.every(
      (b) =>
        b &&
        month(b.month) &&
        name(b.category) &&
        amount(b.cents) &&
        b.cents > 0,
    ) ||
    new Set(data.budgets.map((b) => JSON.stringify([b.month, b.category])))
      .size !== data.budgets.length ||
    !Array.isArray(data.goals) ||
    data.goals.length > 200 ||
    !data.goals.every(
      (g) =>
        g &&
        name(g.name) &&
        amount(g.target) &&
        g.target > 0 &&
        amount(g.saved) &&
        g.saved >= 0 &&
        financeDate(g.due),
    )
  )
    throw new Error("Invalid finance data");
  const { items, categories, budgets, goals } = data;
  return { items, categories, budgets, goals };
}

export function financeTotals(items: FinanceEntry[], period: string) {
  let income = 0,
    expenses = 0,
    settled = 0;
  for (const item of items) {
    if (!item.due.startsWith(period)) continue;
    if (item.cents > 0) income += item.cents;
    else expenses -= item.cents;
    if (item.done) settled += item.cents;
  }
  return { income, expenses, projected: income - expenses, settled };
}

export function financeCsvCell(value: string) {
  const safe =
    /^[\s]*[=+@-]/.test(value) || /^[\t\r\n]/.test(value) ? "'" + value : value;
  return '"' + safe.replaceAll('"', '""') + '"';
}
