export type Observation = [string, number];
export function compareCloses(
  a: Observation[],
  b: Observation[],
  from: string,
  to: string,
) {
  const peers = new Map(b);
  const rows = a
    .filter(([day]) => day >= from && day <= to && peers.has(day))
    .map(([day, x]) => [day, x, peers.get(day)!] as const);
  if (
    from >= to ||
    rows[0]?.[0] !== from ||
    rows.at(-1)?.[0] !== to ||
    rows.some(([, x, y]) => ![x, y].every((v) => Number.isFinite(v) && v > 0))
  )
    return null;
  const stats = (i: 1 | 2) => {
    const values = rows.map((r) => r[i]);
    let high = values[0],
      worst = 0;
    for (const v of values) {
      high = Math.max(high, v);
      worst = Math.min(worst, 100 * (v / high - 1));
    }
    return {
      points: values.at(-1)! - values[0],
      change: 100 * (values.at(-1)! / values[0] - 1),
      worst,
      normalized: values.map((v) => (100 * v) / values[0]),
    };
  };
  return { rows, first: stats(1), second: stats(2) };
}

export function formatComparison(
  result: NonNullable<ReturnType<typeof compareCloses>>,
  name: string,
  other: string,
  en: boolean,
) {
  const { rows, first, second } = result;
  const fmt = (n: number) =>
    n.toLocaleString(en ? "en-US" : "pt-BR", {
      maximumFractionDigits: 2,
      signDisplay: "exceptZero",
    });
  const values = [...first.normalized, ...second.normalized];
  const low = Math.min(...values),
    high = Math.max(...values);
  const y = (v: number) =>
    low === high ? 64 : 116 - ((v - low) * 104) / (high - low);
  const begin = Date.parse(rows[0][0]),
    duration = Date.parse(rows.at(-1)![0]) - begin;
  const paths = [first, second].map(
    (s) =>
      "M" +
      s.normalized
        .map((v, j) =>
          [
            (10 + (500 * (Date.parse(rows[j][0]) - begin)) / duration).toFixed(
              2,
            ),
            y(v).toFixed(2),
          ].join(","),
        )
        .join(" L"),
  );
  return {
    paths,
    axis: y(100),
    summary:
      name +
      " " +
      fmt(first.points) +
      (en ? " points" : " pontos") +
      " (" +
      fmt(first.change) +
      "%) · " +
      other +
      " " +
      fmt(second.change) +
      "%",
    loss:
      (en ? "Largest drop from peak" : "Maior queda desde o pico") +
      " · " +
      name +
      " " +
      fmt(first.worst) +
      "% · " +
      other +
      " " +
      fmt(second.worst) +
      "%",
  };
}
