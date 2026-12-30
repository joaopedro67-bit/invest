import { searchTitle } from "../src/data/search-titles.ts";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import {
  desafioFinanceiroUrl,
  secondKiwifyOfferUrl,
} from "../src/data/affiliate.ts";
import {
  bundleSavings,
  checkoutFor,
  storeItems,
} from "../src/data/spreadsheet-store.ts";
import { env } from "node:process";
import { toolSeo } from "../src/data/tool-seo.ts";
import { test } from "node:test";
import { URL } from "node:url";

const output = new URL("../dist/", import.meta.url);
const base = (env.PAGES_BASE_PATH || "/").replace(/\/?$/, "/");

test("cada ferramenta tem metadados exclusivos no HTML estático", async () => {
  const catalog = await readFile(new URL("index.html", output), "utf8");
  const paths = new Set(
    Array.from(
      catalog.matchAll(/href="([^"]*ferramentas\/[^"#?]+\/)"/g),
      (match) => match[1],
    ),
  );
  const titles = new Set();
  const descriptions = new Set();
  for (const href of paths) {
    const slug = href.split("/").filter(Boolean).at(-1);
    const metadata = toolSeo[slug];
    assert.ok(metadata, href);
    const html = await readFile(
      new URL(href.slice(base.length) + "index.html", output),
      "utf8",
    );
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    assert.equal(
      title,
      searchTitle(href.slice(base.length), metadata.title),
      href,
    );
    assert.ok(title.length <= 62, href);
    assert.ok(
      html.includes(
        'name="description" content="' + metadata.description + '"',
      ),
      href,
    );
    assert.ok(!titles.has(title), href);
    assert.ok(!descriptions.has(metadata.description), href);
    titles.add(title);
    descriptions.add(metadata.description);
  }
  assert.equal(paths.size, Object.keys(toolSeo).length);
});

test("publicidade restrita ao controle financeiro e links externos protegidos", async () => {
  const allowed = new Set(
    [
      "objetivos",
      "ferramentas/quitacao-de-dividas",
      "ferramentas/meta-financeira",
      "ferramentas/corte-de-gastos",
      "ferramentas/reserva-de-emergencia",
      "guias/montar-orcamento-mensal",
      "guias/montar-reserva-de-emergencia",
      "guias/planejar-despesas-anuais",
      "trilhas/primeiro-orcamento",
    ].map((path) => path + "/index.html"),
  );
  allowed.add("index.html");
  for (const file of await readdir(output, { recursive: true })) {
    if (!file.endsWith(".html")) continue;
    const path = file.replaceAll("\\", "/");
    const html = await readFile(new URL(path, output), "utf8");
    const expected = allowed.delete(path);
    assert.equal(
      html.split(desafioFinanceiroUrl).length - 1,
      expected ? 1 : 0,
      path,
    );
    if (expected) assert.match(html, /Publicidade · Link de afiliado/);
    assert.equal(
      html.split(secondKiwifyOfferUrl).length - 1,
      path === "index.html" ? 1 : 0,
      path,
    );
    for (const [tag, href] of html.matchAll(
      /<a\b[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g,
    )) {
      if (siteOrigin && new URL(href).origin === new URL(siteOrigin).origin)
        continue;
      assert.match(tag, /target="_blank"/, path + tag);
      assert.match(tag, /rel="noopener noreferrer/, path + tag);
      if ([desafioFinanceiroUrl, secondKiwifyOfferUrl].includes(href))
        assert.match(tag, /sponsored/);
    }
  }
  assert.equal(allowed.size, 0);
});

const productionWorker =
  env.WORKERS_CI === "1" && env.WORKERS_CI_BRANCH === "main";
const siteOrigin =
  env.PAGES_ORIGIN ||
  (productionWorker ? "https://simulaepoupa.com" : undefined);
const indexable =
  (env.PAGES_INDEXABLE ?? (productionWorker ? "true" : "false")) === "true" &&
  siteOrigin?.startsWith("https://");

test(
  "sitemap e HTML concordam sobre indexação, canonical e idiomas",
  { skip: !indexable },
  async () => {
    const xml = await readFile(new URL("sitemap.xml", output), "utf8");
    const entries = new Map();
    function languages(markup) {
      return [...markup.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)]
        .map(([, lang, href]) => [lang, href])
        .sort();
    }
    for (const [, loc, body] of xml.matchAll(
      /<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g,
    )) {
      assert.ok(!entries.has(loc), loc);
      entries.set(loc, languages(body));
    }
    assert.ok(entries.size);
    const included = new Set();
    for (const file of await readdir(output, { recursive: true })) {
      const path = file.replaceAll("\\", "/");
      if (!/(^|\/)index\.html$/.test(path)) continue;
      const loc = new URL(
        base + path.slice(0, -"index.html".length),
        siteOrigin,
      ).href;
      const html = await readFile(new URL(path, output), "utf8");
      const head = html.split("</head>")[0];
      const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      const excluded =
        /<meta name="(?:robots|googlebot)" content="[^"]*noindex|http-equiv="refresh"/i.test(
          head,
        );
      if (excluded || canonical !== loc) continue;
      included.add(loc);
      const links = languages(head);
      assert.deepEqual(links, entries.get(loc), loc);
      for (const [, target] of links)
        assert.deepEqual(entries.get(target), links, target);
    }
    assert.deepEqual(included, new Set(entries.keys()));
  },
);

test("English routes keep U.S. metadata and reciprocal discovery links", async () => {
  const pt = await readFile(
    new URL("ferramentas/juros-compostos/index.html", output),
    "utf8",
  );
  const en = await readFile(
    new URL("en/compound-interest-calculator/index.html", output),
    "utf8",
  );
  const usa = await readFile(
    new URL("en/mortgage-calculator/index.html", output),
    "utf8",
  );
  assert.match(pt, /<html lang="pt-BR"/);
  assert.match(en, /<html lang="en-US"/);
  assert.match(
    en,
    /<title>Compound Interest Calculator \| Simula e Poupa<\/title>/,
  );
  assert.match(usa, /How it works/);
  assert.doesNotMatch(usa, /<link[^>]+hreflang=/);
  if (indexable) {
    const ptUrl = new URL(base + "ferramentas/juros-compostos/", siteOrigin)
      .href;
    const enUrl = new URL(base + "en/compound-interest-calculator/", siteOrigin)
      .href;
    for (const html of [pt, en]) {
      assert.ok(html.includes(`hreflang="pt-BR" href="${ptUrl}"`));
      assert.ok(html.includes(`hreflang="en-US" href="${enUrl}"`));
      assert.ok(html.includes(`hreflang="x-default" href="${ptUrl}"`));
    }
    assert.ok(en.includes(`rel="canonical" href="${enUrl}"`));
    assert.match(en, /"priceCurrency":"USD"/);
    const sitemap = await readFile(new URL("sitemap.xml", output), "utf8");
    assert.ok(sitemap.includes(`<loc>${enUrl}</loc>`));
  }
});

test("a verificação do AdSense usa somente a raiz indexável e não carrega anúncios", async () => {
  const home = await readFile(new URL("index.html", output), "utf8");
  const privacy = await readFile(
    new URL("privacidade/index.html", output),
    "utf8",
  );
  const englishHome = await readFile(new URL("en/index.html", output), "utf8");
  const englishPrivacy = await readFile(
    new URL("en/privacy/index.html", output),
    "utf8",
  );
  const publisher =
    env.ADSENSE_PUBLISHER_ID?.trim() ??
    (productionWorker &&
    siteOrigin?.replace(/\/$/, "") === "https://simulaepoupa.com"
      ? "ca-pub-7117057813414509"
      : "");
  const enabled = publisher && base === "/" && indexable;
  const file = new URL("ads.txt", output);
  assert.doesNotMatch(
    home + privacy + englishHome + englishPrivacy,
    /<script\b[^>]*(?:adsbygoogle|googlesyndication|doubleclick)/i,
  );
  assert.doesNotMatch(
    privacy + englishPrivacy,
    /name="google-adsense-account"/,
  );
  for (const html of [home, englishHome]) {
    assert.equal(
      (html.match(/name="google-adsense-account"/g) ?? []).length,
      enabled ? 1 : 0,
    );
    if (enabled)
      assert.ok(
        html.includes(`name="google-adsense-account" content="${publisher}"`),
      );
  }
  if (enabled) {
    assert.ok(
      home.includes(`name="google-adsense-account" content="${publisher}"`),
    );
    assert.equal(
      await readFile(file, "utf8"),
      `google.com, ${publisher.slice(3)}, DIRECT, f08c47fec0942fa0\n`,
    );
  } else {
    assert.doesNotMatch(home, /name="google-adsense-account"/);
    await assert.rejects(readFile(file, "utf8"), { code: "ENOENT" });
  }
});

async function getModule(html, marker) {
  const modules = [];
  for (const script of html.matchAll(
    /<script\b([^>]*\btype="module"[^>]*)>([\s\S]*?)<\/script>/g,
  )) {
    const client = script[1].match(/\bsrc="([^"]+)"/)?.[1];
    if (client) assert.ok(client.startsWith(`${base}_astro/`));
    modules.push(
      client ? new URL(client.slice(base.length), output) : script[2],
    );
  }
  const visited = new Set();
  for (const item of modules) {
    if (item instanceof URL) {
      if (visited.has(item.href)) continue;
      visited.add(item.href);
    }
    const code = item instanceof URL ? await readFile(item, "utf8") : item;
    if (code.includes(marker)) return code;
    for (const [, dependency] of code.matchAll(
      /\b(?:import|from)\s*["'](\.\/[\w.-]+\.js)["']/g,
    )) {
      modules.push(new URL(dependency, item instanceof URL ? item : output));
    }
  }
  assert.fail(`Módulo esperado ausente: ${marker}`);
}

test("favoritos usam o caminho base e o catálogo associado ao artefato", async () => {
  const home = await readFile(new URL("index.html", output), "utf8");
  const favorites = await readFile(
    new URL("favoritos/index.html", output),
    "utf8",
  );
  const tool = await readFile(
    new URL("ferramentas/meta-financeira/index.html", output),
    "utf8",
  );
  assert.ok(home.includes(`href="${base}favoritos/"`));
  assert.match(home, /data-favorite-control="ferramenta:conversor-de-moedas"/);
  assert.match(tool, /data-favorite-control="ferramenta:meta-financeira"/);
  assert.ok(favorites.includes(`href="${base}ferramentas/juros-compostos/"`));
  assert.match(favorites, /<template\b[^>]*data-favorite-catalog/);
  assert.ok(favorites.includes(`href="${base}trilhas/primeiro-orcamento/"`));
  assert.ok(favorites.includes(`href="${base}glossario/saldo-do-orcamento/"`));
  const code = await getModule(favorites, "data-favorite-manager");
  assert.match(code, /\blocalStorage\b/);
  assert.doesNotMatch(
    code,
    /\b(?:fetch|XMLHttpRequest|sendBeacon|sessionStorage)\b/,
  );
});

test("histórico opt-in acompanha só as duas calculadoras e usa armazenamento local", async () => {
  const home = await readFile(new URL("index.html", output), "utf8");
  assert.doesNotMatch(home, /data-simulation-history/);
  for (const tool of ["juros-compostos", "meta-financeira"]) {
    const html = await readFile(
      new URL(`ferramentas/${tool}/index.html`, output),
      "utf8",
    );
    assert.match(html, /href="#historico-de-simulacoes"/);
    assert.match(html, /data-history-save\b[^>]*hidden/);
    assert.match(html, /data-history-clear\b[^>]*hidden/);
    assert.match(html, /data-history-status role="status"/);
    assert.match(html, /calcular\. Ela expira após 30 dias/);
    assert.match(html, /calculadora\. Outras pessoas/);
    const code = await getModule(html, "data-simulation-history");
    assert.match(code, /\blocalStorage\b/);
    assert.doesNotMatch(
      code,
      /\b(?:fetch|XMLHttpRequest|sendBeacon|sessionStorage)\b/,
    );
  }
});

test("a busca estática preserva os links e começa com navegação funcional sem JavaScript", async () => {
  const home = await readFile(new URL("index.html", output), "utf8");
  const search = await readFile(new URL("busca/index.html", output), "utf8");
  assert.ok(home.includes(`action="${base}busca/"`));
  for (const html of [home, search])
    assert.ok(html.includes(`href="${base}ferramentas/orcamento-mensal/"`));
  assert.ok(search.includes(`href="${base}#cotacoes"`));
  assert.ok(search.includes(`href="${base}objetivos/#sair-das-dividas"`));
  assert.ok(search.includes(`href="${base}ferramentas/juros-compostos/"`));
  assert.ok(search.includes(`href="${base}ferramentas/meta-financeira/"`));
  assert.match(search, /<form hidden\b[^>]*role="search"/);
  assert.match(search, /<ul[^>]*data-search-results/);
  assert.ok(search.includes(`href="${base}trilhas/primeiro-orcamento/"`));
  assert.ok(search.includes(`href="${base}glossario/saldo-do-orcamento/"`));
  assert.doesNotMatch(
    search.match(/<form hidden[\s\S]+?<\/form>/)?.[0] ?? "",
    /\bname=/,
  );
  await getModule(search, "data-search-query");
});

test("a calculadora de meta oferece dois modos e processa os campos localmente", async () => {
  const path = "ferramentas/meta-financeira/";
  const home = await readFile(new URL("index.html", output), "utf8");
  const html = await readFile(new URL(`${path}index.html`, output), "utf8");
  assert.ok(home.includes(`href="${base}${path}"`));
  assert.match(
    html,
    /<h1[^>]*>\s*<svg[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/svg>\s*Calculadora de meta financeira\s*<\/h1>/,
  );
  const form = html.match(/<form[^>]*\bdata-goal-form[\s\S]*?<\/form>/)?.[0];
  assert.ok(form);
  assert.match(form, /<fieldset disabled\b/);
  assert.match(
    form,
    /<option value="contribution"[^>]*>Quanto guardar por mês<\/option>/,
  );
  assert.match(
    form,
    /<option value="duration"[^>]*>Em quanto tempo atinjo a meta<\/option>/,
  );
  for (const field of ["valor", "guardado", "prazo", "aporte"]) {
    assert.match(
      form,
      new RegExp(`aria-describedby="[^"]*meta-${field}-error"`),
    );
    assert.ok(form.includes(`id="meta-${field}-error"`));
  }
  assert.match(form, /\bdata-goal-monthly\b[^>]*\bhidden\b/);
  assert.doesNotMatch(form, /\b(?:action|name)=/);
  assert.match(html, /\bdata-goal-result\b[^>]*\bhidden\b/);
  const code = await getModule(html, "data-goal-form");
  assert.doesNotMatch(
    code,
    /\b(?:fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage)\b/,
  );
});

test("a calculadora está no caminho base e processa os campos localmente", async () => {
  const path = "ferramentas/juros-compostos/";
  const html = await readFile(new URL(`${path}index.html`, output), "utf8");
  const home = await readFile(new URL("index.html", output), "utf8");
  assert.ok(home.includes(`href="${base}${path}"`));
  assert.match(
    html,
    /<h1[^>]*>\s*<svg[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/svg>\s*Calculadora de juros compostos\s*<\/h1>/,
  );
  const form = html.match(
    /<form[^>]*\bdata-compound-form[\s\S]*?<\/form>/,
  )?.[0];
  assert.ok(form);
  assert.match(form, /<fieldset disabled\b/);
  assert.match(form, /<option value="start"[^>]*>Início do mês<\/option>/);
  assert.match(form, /<option value="end"[^>]*>Fim do mês<\/option>/);
  assert.match(form, /<option value="year"[^>]*>Anual<\/option>/);
  for (const field of ["inicial", "aporte", "taxa", "prazo"]) {
    assert.ok(form.includes(`aria-describedby="juros-${field}-error"`));
    assert.ok(form.includes(`id="juros-${field}-error"`));
  }
  assert.doesNotMatch(form, /\b(?:action|name)=/);
  assert.match(html, /\bdata-compound-result\b[^>]*\bhidden\b/);
  const code = await getModule(html, "data-compound-form");
  assert.doesNotMatch(
    code,
    /\b(?:fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage)\b/,
  );
});

test("a página inicial é gerada como HTML em português", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");

  assert.match(html, /<html\b[^>]*\blang="pt-BR"/);
  const title = "Simuladores e calculadoras online gratuitas | Simula e Poupa";
  const description =
    "Calcule juros compostos com aportes mensais, estime seu salário líquido e simule a quitação de dívidas. Calculadoras gratuitas e sem cadastro.";
  assert.equal(html.match(/<title>/g)?.length, 1);
  assert.ok(html.includes(`<title>${searchTitle("", title)}</title>`));
  assert.ok(
    html.includes(
      "<title>Simula e Poupa | Calculadoras e Simuladores Grátis</title>",
    ),
  );
  assert.ok(html.includes(`name="description" content="${description}"`));
  if (siteOrigin) {
    assert.ok(html.includes('"og:site_name" content="Simula e Poupa"'));
    for (const key of ["og:title", "twitter:title"]) {
      assert.ok(html.includes(`"${key}" content="${title}"`));
    }
    for (const key of ["og:description", "twitter:description"]) {
      assert.ok(html.includes(`"${key}" content="${description}"`));
    }
  }
  assert.match(
    html,
    /<h1\b[^>]*>Simuladores e calculadoras online gratuitas<\/h1>/,
  );
  if (indexable) {
    assert.doesNotMatch(html, /<meta name="robots" content="noindex"/);
    assert.match(
      await readFile(new URL("sitemap.xml", output), "utf8"),
      /<urlset/,
    );
  } else {
    assert.match(html, /<meta name="robots" content="noindex"/);
    await assert.rejects(readFile(new URL("sitemap.xml", output)), {
      code: "ENOENT",
    });
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const expected = siteOrigin ? new URL(base, siteOrigin).href : undefined;
  assert.equal(canonical, expected);
});

test("os quatro objetivos têm destinos reais sob o caminho base", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");
  const goalsPage = await readFile(
    new URL("objetivos/index.html", output),
    "utf8",
  );
  const ids = [
    "organizar-financas",
    "sair-das-dividas",
    "montar-reserva",
    "comecar-a-investir",
  ];

  assert.equal(html.match(/<button\b[^>]*\bdata-filter\b/g)?.length, 5);
  assert.equal(html.match(/data-group=/g)?.length, 115);
  assert.doesNotMatch(
    html,
    /Converter dólar e euro|O que você quer fazer agora/,
  );
  assert.ok(html.includes('id="objetivos"'));
  assert.ok(html.includes(`href="${base}objetivos/"`));
  for (const id of ids) {
    assert.ok(html.includes(`href="${base}objetivos/#${id}"`));
    assert.ok(goalsPage.includes(`id="${id}" tabindex="-1"`));
  }
  for (const path of [
    "painel/",
    "ferramentas/meta-financeira/",
    "ferramentas/calculo/mudanca-cidade/",
    "ferramentas/calculo/preco-venda/",
    "ferramentas/custo-de-racao/",
    "ferramentas/calculo/divisao-despesas/",
  ]) {
    assert.ok(goalsPage.includes(`href="${base}${path}"`));
    await readFile(new URL(path + "index.html", output));
  }
  assert.match(goalsPage, /<nav aria-label="Caminho da página"/);
  assert.ok(goalsPage.includes(`href="${base}objetivos/" aria-current="page"`));
  const canonical = goalsPage.match(
    /<link rel="canonical" href="([^"]+)"/,
  )?.[1];
  assert.equal(
    canonical,
    siteOrigin ? new URL(`${base}objetivos/`, siteOrigin).href : undefined,
  );
});

test("a demonstração e o diretório conectam as centrais a dashboards no build", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");
  assert.match(html, /class="center-demo"/);
  for (const name of [
    "simula",
    "poupa",
    "investe",
    "agro",
    "negocios",
    "economia",
  ]) {
    assert.ok(html.includes(`href="${base}centrais/${name}/"`));
    const dashboard = await readFile(
      new URL(`centrais/${name}/index.html`, output),
      "utf8",
    );
    assert.ok(dashboard.includes(`data-workspace="${name}"`));
  }
});
test("a página 404 é gerada como arquivo estático e aponta para a inicial", async () => {
  const html = await readFile(new URL("404.html", output), "utf8");

  assert.match(html, /<h1>Página não encontrada<\/h1>/);
  const links = [
    ...html
      .replace(/<svg[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/svg>/g, "")
      .matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/g),
  ];
  assert.ok(
    links.some(
      ([, href, label]) =>
        href === base && label.trim() === "Voltar à página inicial",
    ),
  );
  assert.doesNotMatch(html, /<link rel="canonical"/);
});

test("a home entrega o widget sem cotação pré-preenchida e sem campos de envio", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");
  assert.match(html, /id="cotacoes"/);
  assert.match(html, /data-quote="USD"/);
  assert.match(html, /data-quote="EUR"/);
  const backup = JSON.parse(
    html.match(/data-ptax="([^"]+)"/)[1].replaceAll("&quot;", '"'),
  );
  for (const pair of ["USD", "EUR"]) {
    assert.ok(backup[pair].rate > 0);
    assert.ok(backup[pair].observedAt <= backup[pair].fetchedAt);
  }
  assert.match(html, /Banco Central do Brasil/);
  assert.match(html, /<noscript>.*Ative o JavaScript/);
  const form = html.match(/<form[^>]*data-converter[^>]*>.*?<\/form>/s)?.[0];
  assert.ok(form);
  assert.match(form, /<fieldset disabled/);
  assert.doesNotMatch(form, /\b(?:action|name)=/);
  const widget = html.match(
    /<section\b[^>]*id="cotacoes"[^>]*>.*?<\/section>/s,
  )?.[0];
  assert.ok(widget);
  assert.doesNotMatch(widget, /R\$\s*\d/);
});

test("a galeria fica fora do artefato público", async () => {
  await assert.rejects(
    readFile(new URL("design-system/componentes/index.html", output)),
    { code: "ENOENT" },
  );
});

test("as páginas apontam para versões locais e otimizadas da marca", async () => {
  const manifest = JSON.parse(
    await readFile(new URL("app.webmanifest", output), "utf8"),
  );
  const englishManifest = JSON.parse(
    await readFile(new URL("en/app.webmanifest", output), "utf8"),
  );
  assert.equal(manifest.id, base);
  assert.equal(englishManifest.id, manifest.id);
  assert.equal(englishManifest.lang, "en-US");
  assert.equal(manifest.display, "standalone");
  assert.equal(englishManifest.display, "standalone");
  assert.ok(manifest.description && englishManifest.description);
  for (const { src, sizes } of manifest.icons) {
    const icon = await readFile(new URL(src, output));
    assert.equal(sizes, `${icon.readUInt32BE(16)}x${icon.readUInt32BE(20)}`);
  }
  const appleIcon = await readFile(new URL("apple-touch-icon.png", output));
  assert.equal(appleIcon.readUInt32BE(16), 180);
  assert.equal(appleIcon.readUInt32BE(20), 180);
  for (const page of [
    "index.html",
    "en/index.html",
    "objetivos/index.html",
    "404.html",
  ]) {
    const html = await readFile(new URL(page, output), "utf8");
    assert.ok(
      html.includes(
        'href="' +
          base +
          (page.startsWith("en/") ? "en/" : "") +
          'app.webmanifest"',
      ),
    );
    assert.match(html, /data-install-app/);
    const favicon = html.match(/<link rel="icon"[^>]*href="([^"]+)"/)?.[1];
    const brand = html.match(/<a\b[^>]*class="brand"[\s\S]*?<\/a>/)?.[0] ?? "";
    const logo = brand.match(/<img[^>]*src="([^"]+)"/)?.[1];
    assert.match(brand, /\balt(?:="")?(?=[\s>])/);
    assert.match(brand, /Simula e Poupa/);

    assert.equal(favicon, base + "favicon.png");
    assert.equal([...html.matchAll(/<link rel="icon"(?=\s|>)/g)].length, 1);
    assert.ok(html.includes('href="' + base + 'apple-touch-icon.png"'));
    if (["index.html", "en/index.html"].includes(page) && indexable) {
      assert.match(html, /"@type":"WebSite","name":"Simula e Poupa"/);
      const image = new URL(
        base + "marca-v3/compartilhar-1200x630.png",
        siteOrigin,
      ).href;
      assert.ok(html.includes('property="og:image" content="' + image + '"'));
      assert.ok(html.includes('name="twitter:image" content="' + image + '"'));
    }
    assert.ok(logo?.startsWith(`${base}_astro/`));
    const icon = await readFile(new URL(favicon.slice(base.length), output));
    const wordmark = await readFile(new URL(logo.slice(base.length), output));
    assert.equal(icon.readUInt32BE(16), 96);
    assert.equal(icon.readUInt32BE(20), 96);
    assert.ok(icon.length < 16_000);
    assert.ok(wordmark.length < 32_000);
  }
});

test("offline precache includes both finance shells and excludes external destinations", async () => {
  const worker = await readFile(new URL("sw.js", output), "utf8");
  const assets = JSON.parse(worker.match(/,assets=(\[[^\n]+\]);/)[1]);
  for (const path of [
    "./painel/",
    "./en/dashboard/",
    "./app.webmanifest",
    "./en/app.webmanifest",
    "./offline.html",
    "./en/offline.html",
  ])
    assert.ok(assets.includes(path), path);
  assert.ok(
    assets.every((path) => path.startsWith("./") && !/[?#]/.test(path)),
  );
  assert.doesNotMatch(worker, /localStorage|indexedDB|skipWaiting/);
});

test("a folha de estilos referenciada pelas páginas está no artefato", async () => {
  const stylesheet = "styles/base.css";
  const source = new URL(`../public/${stylesheet}`, import.meta.url);
  const asset = await readFile(new URL(stylesheet, output));

  assert.deepEqual(asset, await readFile(source));
  for (const page of ["index.html", "objetivos/index.html", "404.html"]) {
    const html = await readFile(new URL(page, output), "utf8");

    assert.ok(
      html.includes(`<link rel="stylesheet" href="${base}${stylesheet}"`),
    );
  }
});

test("busca e navegação incluem as novas ferramentas e excluem a Bolsa", async () => {
  for (const path of [
    "index.html",
    "busca/index.html",
    "favoritos/index.html",
  ]) {
    const page = await readFile(new URL(path, output), "utf8");
    assert.doesNotMatch(page, /\/mercado\/|Bolsa e cotações/);
    for (const slug of ["quitacao-de-dividas", "custo-de-racao"])
      assert.ok(page.includes("ferramentas/" + slug + "/"), path);
  }
  const redirect = await readFile(
    new URL("mercado/index.html", output),
    "utf8",
  );
  assert.match(redirect, /http-equiv="refresh"/i);
  assert.ok(redirect.includes(base + "centrais/economia/"));
});

test("calculadoras preservam o link e dispensam código de incorporação", async () => {
  const html = await readFile(
    new URL("ferramentas/juros-compostos/index.html", output),
    "utf8",
  );
  assert.match(html, /data-link/);
  assert.doesNotMatch(html, /data-(?:copy-)?embed|Incorporar esta calculadora/);
  const headers = await readFile(new URL("_headers", output), "utf8");
  assert.match(
    headers,
    /^\/ferramentas\/\*\r?\n {2}Content-Security-Policy: frame-ancestors 'none'/m,
  );
});

test("a loja publica prévias e mantém os arquivos comerciais fora do artefato", async () => {
  const files = await readdir(output, { recursive: true });
  assert.ok(
    files.every(
      (file) => !/\.(xlsx|xlsm|xlsb|xls|ods|zip|7z|rar)$/i.test(file),
    ),
  );
  const catalog = await readFile(
    new URL("planilhas/index.html", output),
    "utf8",
  );
  const pending = storeItems.filter(({ slug }) => !checkoutFor(slug));
  assert.equal(
    (catalog.match(/Disponível em breve/g) ?? []).length,
    pending.length,
  );
  assert.equal(
    (catalog.match(/data-store-action="checkout"/g) ?? []).length,
    storeItems.length - pending.length,
  );
  assert.equal(bundleSavings, 17.7);
  for (const item of storeItems) {
    const product = await readFile(
      new URL(`planilhas/${item.slug}/index.html`, output),
      "utf8",
    );
    if (indexable)
      assert.ok(product.includes(`"price":"${item.price.toFixed(2)}"`));
  }
  const sample = await readFile(
    new URL("planilhas-previas/producao-leiteira.png", output),
  );
  assert.equal(sample.readUInt32BE(16), 1192);
  assert.equal(sample.readUInt32BE(20), 532);
});

test("incorporações usam páginas isoladas e os modelos agro podem ser baixados", async () => {
  for (const slug of [
    "producao-leiteira",
    "plantio-hectare",
    "reajuste-salarial",
  ]) {
    const embed = await readFile(
      new URL("incorporar/" + slug + "/index.html", output),
      "utf8",
    );
    assert.match(embed, /name="robots" content="noindex"/);
    assert.match(embed, /data-embed=/);
    assert.doesNotMatch(embed, /data-toolkit|google-adsense-account/);
    assert.ok(embed.includes(base + "ferramentas/calculo/" + slug + "/"));
  }
  for (const name of ["custos-do-leite", "orcamento-de-plantio"]) {
    const csv = await readFile(
      new URL("modelos/" + name + ".csv", output),
      "utf8",
    );
    assert.ok(csv.trim().split(";").length >= 8);
  }
});

test("widgets PT e EN isolam entradas e permitem crédito editorial opcional", async () => {
  for (const [br, en] of [
    ["lucro-bovinos", "cattle-profit"],
    ["lucro-hectare", "profit-per-hectare"],
    ["reajuste-salarial", "salary-raise"],
    ["producao-leiteira", "dairy-production"],
    ["plantio-hectare", "planting-cost-per-hectare"],
  ]) {
    for (const slug of [br, en + "-calculator"]) {
      const page = (slug === br ? "ferramentas/calculo/" : "en/") + slug + "/";
      const widget = await readFile(
        new URL("incorporar/" + slug + "/index.html", output),
        "utf8",
      );
      assert.match(widget, /name="robots" content="noindex"/);
      assert.doesNotMatch(
        widget,
        /<input[^>]+name=|google-adsense-account|googletagmanager/,
      );
      assert.match(widget, /<button[^>]+disabled/);
      assert.ok(widget.includes(base + page));
      const source = await readFile(
        new URL(page + "index.html", output),
        "utf8",
      );
      if (!indexable) {
        assert.doesNotMatch(source, /data-credit-choice|data-widget=/);
        continue;
      }
      assert.match(source, /<details data-preview/);
      assert.match(source, /data-credit-choice/);
      assert.doesNotMatch(source, /<input[^>]*data-credit-choice[^>]*checked/);
      assert.ok(source.includes("incorporar/" + slug + "/"));
    }
  }
});

test("o diretório reúne as sete novas centrais e cada uma abre no build", async () => {
  const directory = await readFile(
    new URL("centrais/index.html", output),
    "utf8",
  );
  for (const id of [
    "fitness",
    "casa",
    "veiculos",
    "imoveis",
    "studio",
    "produtividade",
    "documentos",
  ]) {
    assert.ok(directory.includes(`href="${base}centrais/${id}/"`));
    const page = await readFile(
      new URL(`centrais/${id}/index.html`, output),
      "utf8",
    );
    assert.ok(page.includes(`data-workspace="${id}"`));
  }
});

test("the English spreadsheet store renders USD prices and the correct checkouts", async () => {
  const home = await readFile(new URL("en/index.html", output), "utf8");
  const store = await readFile(
    new URL("en/spreadsheets/index.html", output),
    "utf8",
  );
  const free = await readFile(
    new URL("en/spreadsheets/budget-demo/index.html", output),
    "utf8",
  );
  assert.match(home, /Starting at[^<]*\$4\.99/);
  for (const price of ["4.99", "7.99", "12.99", "19.99"]) {
    assert.ok(store.includes("$" + price), price);
  }
  assert.ok(free.includes(base + "modelos/en/monthly-budget.csv"));
  const expected = {
    "producao-leiteira": "https://pay.kiwify.com/pei8zFJ",
    "custos-por-hectare": "https://pay.kiwify.com/EaFQITq",
    "alimentacao-animal": "https://pay.kiwify.com/D3dbAav",
    "financeiro-pessoal": "https://pay.kiwify.com/6KhK3s1",
    "financeiro-empresarial": "https://pay.kiwify.com.br/kx1Al0m",
    "farm-bundle": "https://pay.kiwify.com.br/JEgihaG",
    "pacote-completo": "https://pay.kiwify.com.br/PueSfeN",
  };
  const buttons = (html) =>
    [...html.matchAll(/<a\b[^>]*data-store-action="checkout"[^>]*>/g)].map(
      ([tag]) => [
        tag.match(/data-store-product="([^"]+)"/)?.[1],
        tag.match(/href="([^"]+)"/)?.[1],
      ],
    );
  assert.deepEqual(Object.fromEntries(buttons(store)), expected);
  for (const [slug, url] of Object.entries(expected)) {
    const page = await readFile(
      new URL(`en/spreadsheets/${slug}/index.html`, output),
      "utf8",
    );
    assert.deepEqual(buttons(page), [[slug, url]]);
  }
  assert.deepEqual(buttons(free), []);
  const original = await readFile(
    new URL("planilhas/index.html", output),
    "utf8",
  );
  assert.ok(original.includes(checkoutFor("pacote-completo")));
});

test("the English dashboard keeps USD data and backup formats separate", async () => {
  const dashboard = await readFile(
    new URL("en/dashboard/index.html", output),
    "utf8",
  );
  const original = await readFile(new URL("painel/index.html", output), "utf8");
  assert.match(dashboard, /My Finances/);
  assert.match(dashboard, /Amount \(\$\)/);
  assert.match(original, /Minhas Finanças/);
  assert.match(original, /Valor \(R\$\)/);
  for (const page of [dashboard, original]) {
    assert.match(page, /content="noindex/);
    assert.match(page, /data-private-finances/);
    for (const id of [
      "budget-form",
      "finance-goal",
      "finance-csv",
      "restore",
      "erase",
    ])
      assert.ok(page.includes(`id="${id}"`));
  }
  if (indexable) {
    const sitemap = await readFile(new URL("sitemap.xml", output), "utf8");
    assert.match(sitemap, /\/minhas-financas\/<\/loc>/);
    assert.match(sitemap, /\/en\/my-finances\/<\/loc>/);
    assert.doesNotMatch(sitemap, /\/(?:painel|en\/dashboard)\/<\/loc>/);
  }
  const home = await readFile(new URL("en/index.html", output), "utf8");
  assert.ok(home.includes(base + "en/dashboard/"));
  assert.ok(home.includes(base + "en/indicators/"));
  assert.match(home, /Currency converter/);
  assert.match(home, /U\.S\. dollars to Brazilian reais/);
});

test("all English hubs, calculators and content link within the localized site", async () => {
  const files = await readdir(new URL("en/", output), { recursive: true });
  const pages = files.filter((name) => name.endsWith("index.html"));
  assert.ok(pages.length >= 113);
  for (const page of pages) {
    const path = page.replaceAll("\\", "/");
    const html = await readFile(new URL("en/" + path, output), "utf8");
    assert.match(html, /<html lang="en-US"/, path);
    for (const [tag] of html.matchAll(/<a\b[^>]*>/g)) {
      if (tag.includes("data-language=")) continue;
      const href = tag.match(/\bhref="([^"]+)"/)?.[1];
      if (!href || !href.startsWith(base) || href.startsWith("//")) continue;
      const local = href.slice(base.length).split(/[?#]/)[0];
      if (/\.[a-z]+$/i.test(local)) continue;
      assert.ok(local.startsWith("en/"), path + " → " + href);
      await readFile(new URL(local + "index.html", output));
    }
  }
});
test("dicionário mantém 60 pares de verbetes com exemplos e rotas recíprocas", async () => {
  const { dictionaryPairs } = await import("../src/data/dictionary.ts");
  assert.equal(new Set(dictionaryPairs.flat()).size, 120);
  for (const pair of dictionaryPairs) {
    for (const path of pair) {
      const html = await readFile(new URL(path + "index.html", output), "utf8");
      if (indexable) assert.ok(html.includes("DefinedTerm"), path);
      else assert.ok(html.includes('content="noindex"'), path);
      assert.ok(
        html.includes(
          path.startsWith("en/") ? "Worked example" : "Exemplo prático",
        ),
        path,
      );
      if (indexable)
        for (const target of pair)
          assert.ok(html.includes("/" + target + '"'), target);
    }
  }
});
