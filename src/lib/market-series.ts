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
