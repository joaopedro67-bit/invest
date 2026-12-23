export const series = [
  [432, "Meta Selic", "% a.a."],
  [4389, "CDI anualizado", "% a.a."],
  [433, "IPCA", "% no mês"],
  [188, "INPC", "% no mês"],
  [189, "IGP-M", "% no mês"],
  [27575, "IC-Br Agropecuária", "pontos"],
] as const;
export function observed(date: string, now = Date.now()) {
  if (typeof date !== "string" || !/^\d{2}\/\d{2}\/\d{4}$/.test(date))
    return false;
  const iso = date.split("/").reverse().join("-");
  const stamp = Date.parse(iso + "T00:00:00Z");
  return (
    Number.isFinite(stamp) &&
    new Date(stamp).toISOString().startsWith(iso) &&
    stamp <= now - 10800000
  );
}
import snapshot from "../../public/data/economy.json" with { type: "json" };
export async function getIndicator(id: number) {
  const ids: Record<number, keyof typeof snapshot> = {
    432: "selic",
    4389: "cdi",
    433: "ipca",
    188: "inpc",
    189: "igpm",
    27575: "icbr-agro",
  };
  const series = snapshot[ids[id]];
  const row = series?.rows.at(-1);
  if (!row) return undefined;
  return {
    value: Number(row[1]),
    date: String(row[0]).split("-").reverse().join("/"),
    checked: Date.parse(series.checkedAt),
    offline: true,
  };
}
