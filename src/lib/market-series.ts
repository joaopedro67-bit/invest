export type MarketObservation = readonly [string, number];
export function marketChange(rows: readonly MarketObservation[], days: number) {
  const last = rows.at(-1);
  if (!last || !Number.isFinite(days) || days <= 0 || last[1] <= 0)
    return undefined;
  const target = Date.parse(last[0]) - days * 86400000;
  const prior = rows
    .slice(0, -1)
    .filter(([date]) => Date.parse(date) <= target)
    .at(-1);
  const maxGap = days === 1 ? 4 : 7;
  return prior &&
    prior[1] > 0 &&
    target - Date.parse(prior[0]) <= maxGap * 86400000
    ? (last[1] / prior[1] - 1) * 100
    : undefined;
}

// Calendar periods include both endpoints, clamping the day in shorter months.
export function periodStart(end: number, months: number) {
  const date = new Date(end);
  const day = date.getUTCDate();
  date.setUTCMonth(date.getUTCMonth() - months, 1);
  const lastDay = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0),
  ).getUTCDate();
  return date.setUTCDate(Math.min(day, lastDay));
}

export function annualPriceChange(
  rows: readonly MarketObservation[],
  kind: "monthly-rate" | "index",
) {
  const end = rows.at(-1);
  if (!end) return;
  const start = periodStart(Date.parse(end[0]), 12);
  if (kind === "index") {
    const base = rows.find(([day]) => Date.parse(day) === start);
    if (
      !base ||
      !(
        base[1] > 0 &&
        end[1] > 0 &&
        Number.isFinite(base[1]) &&
        Number.isFinite(end[1])
      )
    )
      return;
    return { from: base[0], percent: 100 * (end[1] / base[1] - 1) };
  }
  const year = rows.slice(-12);
  if (
    year.length !== 12 ||
    year.some(
      ([day, rate], i) =>
        Date.parse(day) !== periodStart(Date.parse(end[0]), 11 - i) ||
        !Number.isFinite(rate) ||
        rate <= -100,
    )
  )
    return;
  return {
    from: year[0][0],
    percent:
      100 *
      (year.reduce((factor, [, rate]) => factor * (1 + rate / 100), 1) - 1),
  };
}
