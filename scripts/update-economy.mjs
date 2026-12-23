import { readFile, writeFile, rename, mkdir } from "node:fs/promises";
import { format } from "prettier";
import { indicators, indicatorSource } from "../src/data/economy.ts";

const destination = new URL("../public/data/economy.json", import.meta.url);
const prior = JSON.parse(
  await readFile(destination, "utf8").catch((error) => {
    if (error.code === "ENOENT") return "{}";
    throw error;
  }),
);
const now = new Date();
const date = (d) => d.toISOString().slice(0, 10);
const start = new Date(now);
start.setUTCFullYear(start.getUTCFullYear() - 2);
const br = (d) => date(d).split("-").reverse().join("/");
const validate = (rows) => {
  const unique = new Map(
    rows.filter(
      ([day, value]) =>
        /^\d{4}-\d{2}-\d{2}$/.test(day) &&
        day <= date(now) &&
        Number.isFinite(value) &&
        Math.abs(value) < 1e6,
    ),
  );
  return [...unique].sort(([a], [b]) => a.localeCompare(b));
};
async function update(item) {
  const url =
    item.market === "BR"
      ? `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${item.series}/dados?formato=json&dataInicial=${br(start)}&dataFinal=${br(now)}`
      : `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${item.series}&cosd=${date(start)}`;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const raw =
      item.market === "BR"
        ? (await response.json()).map(({ data, valor }) => [
            data.split("/").reverse().join("-"),
            String(valor).trim() ? Number(valor) : NaN,
          ])
        : (await response.text())
            .trim()
            .split(/\r?\n/)
            .slice(1)
            .map((line) => {
              const [day, value] = line.split(",");
              return [day, value?.trim() ? Number(value) : NaN];
            });
    const rows = validate(raw);
    if (
      !rows.length ||
      (prior[item.id]?.rows?.at(-1)?.[0] ?? "") > rows.at(-1)[0]
    )
      throw new Error("Missing or older observations");
    prior[item.id] = {
      source: indicatorSource(item),
      checkedAt: now.toISOString(),
      rows,
    };
    console.log(item.id, rows.length, rows.at(-1));
  } catch (error) {
    console.error(
      item.id,
      error.message,
      prior[item.id] ? "(last valid data retained)" : "(no data)",
    );
    process.exitCode = 1;
  }
}
for (const item of indicators) await update(item);
await mkdir(new URL("../public/data/", import.meta.url), { recursive: true });
const temp = new URL(destination.href + ".tmp");
await writeFile(temp, await format(JSON.stringify(prior), { parser: "json" }));
await rename(temp, destination);
