import type { RecordItem } from "./workspace";
const income = new Set(["Receita", "Venda", "Receita rural"]);
const expense = new Set(["Despesa", "Custo rural"]);
export function cashReport(records: RecordItem[]) {
  const periods = new Map<
    string,
    { month: string; income: number; expense: number }
  >();
  for (const record of records) {
    if (
      record.deleted ||
      record.value === null ||
      (!income.has(record.kind) && !expense.has(record.kind))
    )
      continue;
    const month = record.date.slice(0, 7);
    const totals = periods.get(month) ?? { month, income: 0, expense: 0 };
    totals[income.has(record.kind) ? "income" : "expense"] += Math.round(
      record.value * 100,
    );
    periods.set(month, totals);
  }
  return Array.from(periods.values())
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((p) => ({
      month: p.month,
      income: p.income / 100,
      expense: p.expense / 100,
      balance: (p.income - p.expense) / 100,
    }));
}
export function seasonal(report: ReturnType<typeof cashReport>) {
  const months = Array.from({ length: 12 }, (_, i) => ({
    month: i + 1,
    total: 0,
    count: 0,
  }));
  for (const p of report) {
    const slot = months[Number(p.month.slice(5)) - 1];
    if (!slot) continue;
    slot.total += p.income;
    slot.count++;
  }
  return months
    .filter((x) => x.count >= 2)
    .map((x) => ({
      month: x.month,
      observations: x.count,
      average: x.total / x.count,
    }));
}
export function diagnosis(
  report: ReturnType<typeof cashReport>,
  month: string,
  english = false,
) {
  const row = report.find((p) => p.month === month);
  if (!row)
    return english
      ? "No income or expenses recorded for this month."
      : "Sem receitas ou despesas registradas para este mês.";
  if (!row.income)
    return english
      ? "Expenses are recorded, but no income this month."
      : "Há despesas registradas, mas nenhuma receita neste mês.";
  if (row.balance < 0)
    return english
      ? "Recorded expenses exceed income this month."
      : "As despesas registradas superam as receitas neste mês.";
  if (row.balance === 0)
    return english
      ? "Recorded income and expenses balance this month."
      : "As receitas e despesas registradas se equilibram neste mês.";
  return english
    ? "Recorded income exceeds expenses this month."
    : "As receitas registradas superam as despesas neste mês.";
}
export type Projection = {
  initial: number;
  monthly: number;
  months: number;
  low: number;
  base: number;
  high: number;
};
export function project(input: Projection, draw = Math.random) {
  const { initial, monthly, months, low, base, high } = input;
  if (
    ![initial, monthly, months, low, base, high].every(Number.isFinite) ||
    initial < 0 ||
    initial > 1e9 ||
    Math.abs(monthly) > 1e8 ||
    !Number.isInteger(months) ||
    months < 1 ||
    months > 600 ||
    low < -50 ||
    high > 50 ||
    low > base ||
    base > high
  )
    throw Error("Revise os limites e a ordem das taxas.");
  const balance = (rate: () => number) => {
    let result = initial;
    for (let i = 0; i < months; i++)
      result = result * (1 + rate() / 100) + monthly;
    return result;
  };
  const runs = Array.from({ length: 1000 }, () =>
    balance(() => {
      if (low === high) return low;
      const u = draw(),
        width = high - low,
        mode = (base - low) / width;
      return u < mode
        ? low + Math.sqrt(u * width * (base - low))
        : high - Math.sqrt((1 - u) * width * (high - base));
    }),
  ).sort((a, b) => a - b);
  return {
    scenarios: [balance(() => low), balance(() => base), balance(() => high)],
    probability: [runs[99], runs[499], runs[899]],
    negative: runs.filter((x) => x < 0).length / runs.length,
  };
}
