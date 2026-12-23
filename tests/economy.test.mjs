import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { URL } from "node:url";
import { indicators } from "../src/data/economy.ts";

test("official snapshots have sorted observations and localized historical pages", async () => {
  const data = JSON.parse(
    await readFile(
      new URL("../public/data/economy.json", import.meta.url),
      "utf8",
    ),
  );
  for (const item of indicators) {
    const entry = data[item.id];
    assert.ok(entry.rows.length > 1, item.id);
    assert.ok(Number.isFinite(Date.parse(entry.checkedAt)));
    let previous = "";
    for (const [day, value] of entry.rows) {
      assert.ok(day > previous && Number.isFinite(value));
      previous = day;
    }
    for (const prefix of ["indicadores/", "en/indicators/"]) {
      const html = await readFile(
        new URL("../dist/" + prefix + item.id + "/index.html", import.meta.url),
        "utf8",
      );
      assert.match(html, /data-economy-chart/);
      assert.match(html, /data-point/);
      assert.ok(html.includes(item.series));
    }
  }
});
