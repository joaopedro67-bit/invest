export const series = [
  [432, "Meta Selic", "% a.a."],
  [4389, "CDI anualizado", "% a.a."],
  [433, "IPCA", "% no mês"],
  [188, "INPC", "% no mês"],
  [189, "IGP-M", "% no mês"],
  [27575, "IC-Br Agropecuária", "pontos"],
] as const;
export function source(id: number, now = Date.now()) {
  const endpoint =
    "https://api.bcb.gov.br/dados/serie/bcdata.sgs." + id + "/dados";
  const date = (stamp: number) =>
    new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo" }).format(
      stamp,
    );
  return id === 432
    ? endpoint +
        "/?formato=json&dataInicial=" +
        date(now - 14 * 86400000) +
        "&dataFinal=" +
        date(now)
    : endpoint + "/ultimos/3?formato=json";
}
interface RecordValue {
  value: number;
  date: string;
  checked: number;
}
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
export async function getIndicator(id: number) {
  const key = "sep:sgs:" + id;
  let saved: RecordValue | undefined;
  const valid = (x: RecordValue) =>
    observed(x.date, x.checked) &&
    Number.isFinite(x.value) &&
    Math.abs(x.value) < 1e6 &&
    /^\d{2}\/\d{2}\/\d{4}$/.test(x.date) &&
    Number.isFinite(x.checked) &&
    x.checked <= Date.now();
  try {
    const item = JSON.parse(localStorage.getItem(key) || "null");
    if (item && valid(item)) {
      saved = item;
      if (Date.now() - item.checked < 3600000)
        return { ...item, offline: false } as RecordValue & {
          offline: boolean;
        };
    }
  } catch {
    /* armazenamento opcional */
  }
  try {
    const response = await fetch(source(id), {
      credentials: "omit",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw Error();
    const raw = await response.json();
    const row = raw
      .filter((x: { data: string }) => observed(x.data))
      .sort((a: { data: string }, b: { data: string }) =>
        b.data
          .split("/")
          .reverse()
          .join("")
          .localeCompare(a.data.split("/").reverse().join("")),
      )[0];
    const item = {
      value: Number(row.valor),
      date: row.data,
      checked: Date.now(),
    };
    if (!valid(item) || !String(row.valor ?? "").trim()) throw Error();
    try {
      localStorage.setItem(key, JSON.stringify(item));
    } catch {
      /* sem cache */
    }
    return { ...item, offline: false };
  } catch {
    return saved ? { ...saved, offline: true } : undefined;
  }
}
