import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { URL } from "node:url";
import { runInNewContext } from "node:vm";
import ts from "typescript";

test("GA4 only loads with consent and sends one sanitized page view", async () => {
  const source = await readFile(
    new URL("../src/scripts/analytics.ts", import.meta.url),
    "utf8",
  );
  const code = ts.transpileModule(
    source.replace("import.meta.env.GA_MEASUREMENT_ID", '"G-5C88MTKLM0"'),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    },
  ).outputText;
  const scripts = [];
  const window = {};
  const exports = {};
  const preferences = new Map();
  runInNewContext(code, {
    exports,
    window,
    document: {
      createElement: () => ({}),
      head: { append: (script) => scripts.push(script) },
      addEventListener() {},
      querySelector: () => null,
    },
    location: new URL(
      "https://simulaepoupa.com/en/savings-calculator/?amount=1234#simular=9876",
    ),
    localStorage: {
      getItem: (key) => preferences.get(key),
      setItem: (key, value) => preferences.set(key, value),
    },
  });
  exports.track("simulation_complete");
  assert.equal(scripts.length, 0);
  assert.equal(window.dataLayer, undefined);

  exports.setAnalyticsConsent(true);
  exports.setAnalyticsConsent(true);
  exports.track("simulation_complete");
  exports.track("file_download", { file_extension: "csv" });
  assert.equal(scripts.length, 1);
  assert.equal(
    scripts[0].src,
    "https://www.googletagmanager.com/gtag/js?id=G-5C88MTKLM0",
  );
  const events = window.dataLayer.filter((command) => command[0] === "event");
  assert.deepEqual(
    Array.from(events, (command) => command[1]),
    ["page_view", "simulation_complete", "file_download"],
  );
  assert.equal(
    events[0][2].page_location,
    "https://simulaepoupa.com/en/savings-calculator/",
  );
  assert.doesNotMatch(JSON.stringify(window.dataLayer), /amount=|simular=/);
  const count = window.dataLayer.length;
  exports.setAnalyticsConsent(false);
  exports.track("calculator_use");
  assert.equal(window["ga-disable-G-5C88MTKLM0"], true);
  assert.equal(window.dataLayer.length, count);
});
