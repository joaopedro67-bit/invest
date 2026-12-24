import { URL } from "node:url";
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { academyPairs } from "../src/data/academy-paths.ts";
import { calculate } from "../src/lib/academy.ts";
import lessons from "../src/data/academy.json" with { type: "json" };
test("Academy exercises match the worked cases in both markets", () => {
  const expected = [
    500, 288, 25000, 300, -250, 1200, 3, 420, 250, 120, 30, 160, 1120, 1126.83,
    634.87, 1000, 1000, 50, 1500, 25, 12, 12000, 800, 8, 3.77, 4.2, 216, 4320,
    200, 500, 12, 1700, 25200, 7750, 280, 16, 280, 13000, 1000, 1300,
  ];
  assert.equal(lessons.length, expected.length);
  assert.equal(new Set(lessons.map((r) => r.module)).size, 11);
  lessons.forEach(({ op, x, y, local }, i) => {
    assert.equal(Number(calculate(op, x, y).toFixed(2)), expected[i]);
    assert.equal(local.length, 2);
    for (const item of local) {
      assert.notEqual(item.right, item.wrong);
      assert.ok(Object.values(item).every(Boolean));
    }
  });
});
test("Academy lesson routes, quiz markup and self-contained localization", async () => {
  assert.equal(academyPairs.length, lessons.length + 1);
  assert.equal(new Set(academyPairs.flat()).size, academyPairs.length * 2);
  for (const [i, pair] of academyPairs.entries()) {
    for (const [lang, path] of pair.entries()) {
      const html = await readFile(
        new URL("../dist/" + path + "index.html", import.meta.url),
        "utf8",
      );
      assert.ok(html.includes('lang="' + (lang ? "en-US" : "pt-BR") + '"'));
      if (!i) {
        assert.equal((html.match(/data-item=/g) || []).length, lessons.length);
        continue;
      }
      assert.ok(html.includes(lessons[i - 1].local[lang].title));
      assert.equal((html.match(/data-answer="yes"/g) || []).length, 1);
      assert.equal((html.match(/data-answer="no"/g) || []).length, 1);
      assert.ok(html.includes("data-operation="));
    }
  }
});
