import assert from "node:assert/strict";
import { readFile, readdir, writeFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const read = (path) => readFile(new URL(path, dist), "utf8");
const sitemap = await read("sitemap.xml");
const records = new Map(
  [...sitemap.matchAll(/<url><loc>(.*?)<\/loc>(.*?)<\/url>/gs)].map(
    ([, url, body]) => [url, body],
  ),
);
assert.ok(records.size, "Build com sitemap indexável obrigatório");
const home = [...records.keys()].find((url) =>
  [...records.keys()].every((other) => other.startsWith(url)),
);
assert.ok(home, "Não foi possível identificar a raiz do sitemap");
const clean = (text = "") =>
  text
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
const editorial = new Map([
  [
    "ferramentas/juros-compostos/",
    [
      "calculadora de juros compostos",
      "juros compostos com aportes mensais",
      "simulador de rendimento acumulado",
      "quanto rende R$ 10 mil com aportes mensais",
    ],
  ],
  [
    "ferramentas/calculo/cdb-lci-lca/",
    [
      "simulador de CDB, LCI e LCA",
      "calculadora de renda fixa por vencimento",
      "rendimento líquido de CDB",
      "quanto rende R$ 10 mil em CDB até o vencimento",
    ],
  ],
  [
    "en/compound-interest-calculator/",
    [
      "compound interest calculator",
      "compound interest with monthly contributions",
      "compound growth projection",
      "how much will my savings grow with monthly contributions",
    ],
  ],
  [
    "en/mortgage-calculator/",
    [
      "mortgage calculator",
      "fixed-rate mortgage payment",
      "home loan with taxes and insurance",
      "how much is a 30-year mortgage payment with property tax",
    ],
  ],
  [
    "en/credit-card-payoff-calculator/",
    [
      "credit card payoff calculator",
      "credit card payoff timeline",
      "fixed monthly credit card payments",
      "how long will it take to pay off my credit card balance",
    ],
  ],
  [
    "en/savings-calculator/",
    [
      "savings goal calculator",
      "monthly savings target",
      "time to reach a savings goal",
      "how much should I save monthly to reach my goal",
    ],
  ],
  [
    "en/spreadsheets/budget-demo/",
    [
      "free monthly budget template",
      "free budget CSV",
      "blank income and expense template",
      "download a free monthly budget template for Excel",
    ],
  ],
  [
    "en/spreadsheets/financeiro-pessoal/",
    [
      "monthly budget spreadsheet for Excel",
      "personal budget workbook",
      "household budget dashboard",
      "Excel workbook to track monthly spending and savings goals",
    ],
  ],
]);

const seenTitles = new Set();
const seenDescriptions = new Set();
const links = new Set();
const rows = [];
const headers = [
  "URL",
  "Idioma",
  "Mercado",
  "Palavra-chave principal",
  "Secundária",
  "Variação semântica",
  "Cauda longa",
  "Intenção",
  "Público",
  "Title",
  "Description",
  "H1",
  "Origem da sugestão",
];
let alternatives = 0;
for (const [url, xml] of records) {
  const path = url.slice(home.length);
  const html = await read(path + "index.html");
  const title = clean(html.match(/<title>(.*?)<\/title>/s)?.[1]);
  const description = clean(
    html.match(/<meta name="description" content="([^"]+)"/)?.[1],
  );
  const headings = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)];
  const heading = clean(headings[0]?.[1]);
  const english = path.startsWith("en/");
  const language = english ? "en-US" : "pt-BR";
  assert.ok(title && description && heading && headings.length === 1, url);
  assert.ok(!seenTitles.has(title), `Title duplicado: ${url}`);
  assert.ok(
    !seenDescriptions.has(description),
    `Description duplicada: ${url}`,
  );
  seenTitles.add(title);
  seenDescriptions.add(description);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
  assert.ok(html.includes(`lang="${language}"`), url);
  const schemas = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ];
  assert.ok(schemas.length, `Dados estruturados ausentes: ${url}`);
  for (const [, body] of schemas) {
    const schema = JSON.parse(body);
    assert.ok(schema["@type"] || schema["@graph"], url);
  }
  assert.doesNotMatch(
    html,
    /<meta name="(?:robots" content="[^"]*noindex|keywords")/i,
    url,
  );

  const localized = [...xml.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)];
  assert.equal(
    localized.length,
    [...html.matchAll(/<link rel="alternate" hreflang=/g)].length,
    url,
  );
  if (localized.length) {
    alternatives++;
    assert.deepEqual(
      localized.map(([, lang]) => lang),
      ["pt-BR", "en-US", "x-default"],
      url,
    );
    for (const [tag, lang, target] of localized) {
      assert.ok(html.includes(`hreflang="${lang}" href="${target}"`), url);
      assert.ok(
        records.get(target)?.includes(tag),
        `Alternativa sem reciprocidade: ${target}`,
      );
    }
  }
  for (const [, href] of html.matchAll(/<a\s[^>]*?\bhref="([^"]+)"/g)) {
    const target = new URL(href, url);
    if (target.href.startsWith(home) && !/\.[a-z\d]+$/i.test(target.pathname)) {
      links.add(target.origin + target.pathname);
    }
  }

  const product =
    /^(?:en\/spreadsheets|planilhas)\/.+/.test(path) &&
    !path.endsWith("budget-demo/");
  const tool = /^(?:ferramentas\/|en\/.+(?:calculator|converter)\/)/.test(path);
  const topic = title.replace(/\s*\|\s*Simula e Poupa$/, "");
  const keywords =
    editorial.get(path) ??
    (english
      ? [
          topic,
          heading,
          product ? `Excel workbook for ${heading}` : `${topic} online`,
          product
            ? `Excel dashboard and preview for ${heading}`
            : `${topic} with examples and practical guidance`,
        ]
      : [
          topic,
          heading,
          product ? `planilha Excel de ${heading}` : `${topic} online`,
          product
            ? `prévia e painel Excel de ${heading}`
            : `${topic} com exemplos e orientação prática`,
        ]);
  rows.push([
    url,
    language,
    english ? "Estados Unidos" : "Brasil",
    ...keywords,
    product
      ? "Comercial"
      : tool
        ? "Cálculo ou simulação"
        : "Informacional ou navegação",
    product
      ? "Compradores de planilhas Excel"
      : tool
        ? "Pessoas que precisam calcular ou comparar um cenário"
        : "Visitantes em busca do tema ou recurso da página",
    title,
    description,
    heading,
    editorial.has(path) ? "Editorial" : "Semente derivada da página",
  ]);
}

const files = new Set(
  (await readdir(dist, { recursive: true })).map((file) =>
    file.replaceAll("\\", "/"),
  ),
);
for (const url of records.keys())
  assert.ok(files.has(url.slice(home.length) + "index.html"), url);
for (const file of files) {
  if (!file.endsWith("index.html")) continue;
  const html = await read(file);
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical && !html.includes('<meta name="robots" content="noindex')) {
    assert.ok(
      records.has(canonical),
      `Canônica ausente do sitemap: ${canonical}`,
    );
  }
}
for (const target of links) {
  const path = target.slice(home.length);
  assert.ok(
    files.has(path.replace(/\/?$/, "/") + "index.html") || target === home,
    `Link interno inexistente: ${target}`,
  );
}
if (new URL(home).pathname === "/")
  assert.ok((await read("robots.txt")).includes(`Sitemap: ${home}sitemap.xml`));

const csv = [headers, ...rows]
  .map((row) =>
    row.map((value) => `"${value.replaceAll('"', '""')}"`).join(","),
  )
  .join("\n");
await writeFile(
  new URL("../docs/KEYWORD-MAP.csv", import.meta.url),
  "\uFEFF" + csv + "\n",
);
console.log(
  `${records.size} URLs, ${alternatives} URLs com hreflang e ${links.size} destinos internos verificados.`,
);
