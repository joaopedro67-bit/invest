import { readFile } from "node:fs/promises";
import { indicators } from "../src/data/economy.ts";
import { indices } from "../src/data/world-markets.ts";
const json = async (path) =>
  JSON.parse(await readFile(new URL("../" + path, import.meta.url), "utf8"));
function assert(value, message) {
  if (!value) throw Error(message);
}
function date(value) {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  );
}
function rows(list, label, positive = false) {
  assert(Array.isArray(list), label + ": observations missing");
  let last = "";
  for (const [day, value] of list) {
    assert(
      date(day) &&
        day > last &&
        day <= new Date().toISOString().slice(0, 10) &&
        Number.isFinite(value) &&
        (!positive || value > 0),
      label + ": invalid observation " + day,
    );
    last = day;
  }
}
const economy = await json("public/data/economy.json");
for (const { id } of indicators) {
  const s = economy[id];
  assert(
    s && Number.isFinite(Date.parse(s.checkedAt)),
    id + ": update date missing",
  );
  rows(s.rows, id);
}
const markets = await json("public/data/world-markets.json");
for (const [id, s] of Object.entries(markets)) {
  assert(
    indices.some((i) => i.id === id) &&
      typeof s.source === "string" &&
      s.source.startsWith("https://") &&
      typeof s.license === "string" &&
      s.license.trim() &&
      date(s.checkedAt.slice(0, 10)),
    id + ": source, license or date missing",
  );
  rows(s.rows, id, true);
  if (s.monthly) {
    assert(
      s.monthly.source?.startsWith("https://") &&
        s.monthly.provider &&
        s.monthly.licenseUrl?.startsWith("https://") &&
        date(s.monthly.checkedAt),
      id + ": invalid monthly provenance",
    );
    rows(s.monthly.rows, id + " monthly", true);
    assert(
      s.monthly.rows.every(([d]) => d.endsWith("-01")),
      id + ": invalid month",
    );
  }
}
const investor = await json("public/data/investor.json");
for (const [id, s] of Object.entries(investor)) {
  assert(
    s.source?.startsWith("https://") &&
      Number.isFinite(Date.parse(s.checkedAt)),
    id + ": invalid source",
  );
  for (const field of ["earnings", "equity", "eps", "dividends", "shares"]) {
    if (s[field])
      rows(
        s[field].map((r) => [r.date, r.value]),
        id + "/" + field,
      );
  }
}
const ptax = await json("src/data/ptax-snapshot.json");
for (const c of ["USD", "EUR"]) {
  const q = ptax[c];
  assert(
    q &&
      Number.isFinite(q.rate) &&
      q.rate > 0 &&
      Number.isFinite(q.observedAt) &&
      q.observedAt <= q.fetchedAt &&
      q.fetchedAt <= Date.now(),
    c + ": invalid PTAX",
  );
}
console.log("Financial snapshots validated locally without network access.");
const annual = await json("public/data/market-year-end.json");
assert(
  date(annual.checkedAt) &&
    annual.source.startsWith("https://") &&
    annual.licenseUrl.startsWith("https://") &&
    annual.provider &&
    annual.license,
  "Annual attribution",
);
for (const [id, list] of Object.entries(annual.series)) {
  assert(indices.some((i) => i.id === id) && list.length >= 2, id);
  rows(list, id, true);
  assert(
    list.every(
      ([d, v], i) =>
        d.endsWith("-12-31") &&
        d <= annual.checkedAt &&
        Number.isInteger(v) &&
        (!i ||
          Number(d.slice(0, 4)) === Number(list[i - 1][0].slice(0, 4)) + 1),
    ),
    id + " invalid year-end series",
  );
}
for (const [id, list] of Object.entries(annual.monthEnd)) {
  rows(list, id + " month end", true);
  assert(
    annual.series[id] &&
      list.length > 1 &&
      list.every(
        ([d, v], i) =>
          d.endsWith("-01") &&
          Number.isInteger(v) &&
          (!i || Date.parse(d) - Date.parse(list[i - 1][0]) <= 31 * 86400000) &&
          (!d.endsWith("-12-01") ||
            annual.series[id].some(
              ([year, n]) => year.slice(0, 4) === d.slice(0, 4) && v === n,
            )),
      ),
    id + " inconsistent month-end values",
  );
}
