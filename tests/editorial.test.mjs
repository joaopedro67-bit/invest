import { dictionaryPairs } from "../src/data/dictionary.ts";
import { portalLinks } from "../src/lib/portal.ts";
import { marketPaths } from "../src/data/world-markets.ts";
import { centers } from "../src/data/centers.ts";
import { academyPairs } from "../src/data/academy-paths.ts";
import { englishPaths, spanishPaths } from "../src/lib/locales.ts";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import {
  cp,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { join } from "node:path";
import process from "node:process";
import { test } from "node:test";
import { fileURLToPath, URL } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = fileURLToPath(new URL("../", import.meta.url));
const modules = join(root, "node_modules");

async function project(t) {
  // The fixture can resolve the installed packages without copying or linking them.
  const dir = await mkdtemp(join(modules, ".investprofit-editorial-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await Promise.all(
    ["src", "public", "Logo", "package.json", "tsconfig.json"].map((name) =>
      cp(join(root, name), join(dir, name), {
        recursive: true,
        filter: (path) => path !== join(root, "src", "content"),
      }),
    ),
  );
  const config = await readFile(join(root, "astro.config.mjs"), "utf8");
  await writeFile(
    join(dir, "astro.config.mjs"),
    config.replace(
      'output: "static",',
      'output: "static", cacheDir: "./.cache",',
    ),
  );
  const registryPath = join(dir, "src/data/editorial-registry.json");
  const registry = JSON.parse(await readFile(registryPath, "utf8"));
  await writeFile(
    registryPath,
    JSON.stringify({
      ...registry,
      categories: [
        ...registry.categories,
        { id: "categoria-teste", title: "Categoria de teste" },
        { id: "categoria-vazia", title: "Categoria sem publicações" },
      ],
      subcategories: [
        ...registry.subcategories,
        {
          id: "subcategoria-teste",
          title: "Subcategoria de teste",
          categoryId: "categoria-teste",
        },
        {
          id: "subcategoria-vazia",
          title: "Subcategoria sem publicações",
          categoryId: "categoria-teste",
        },
      ],
      contributors: [
        ...registry.contributors,
        {
          id: "autoria-teste",
          displayName: "Autoria de teste",
          roles: ["author"],
        },
        {
          id: "revisao-teste",
          displayName: "Revisão de teste",
          roles: ["reviewer"],
        },
      ],
    }),
  );
  return dir;
}

function build(dir, options = {}) {
  return run(
    process.execPath,
    [join(modules, "astro/bin/astro.mjs"), "build"],
    {
      cwd: dir,
      timeout: 60_000,
      env: {
        ...process.env,
        ASTRO_TELEMETRY_DISABLED: "1",
        FORCE_COLOR: "0",
        ...options,
      },
    },
  );
}

// A massa abaixo é sintética e só existe no projeto temporário do teste.
const approvedMetadata = {
  categoryId: "categoria-teste",
  authorId: "autoria-teste",
  reviewerIds: ["revisao-teste"],
  reviewedAt: "2020-01-01",
  origin: { kind: "original", description: "Origem de teste" },
  license: "Licenciamento de teste",
  seo: { title: "Título de teste", description: "Descrição de teste" },
  sources: [
    {
      title: "Fonte de teste",
      publisher: "Teste",
      url: "https://example.invalid",
    },
  ],
};

const approvedFields = {
  ...approvedMetadata,
  level: "iniciante",
  readingMinutes: 2,
  educationalNotice: "Aviso de teste",
};

async function entry(dir, folder, id, kind, status, extra = {}) {
  const contentDir = join(dir, "src/content", folder);
  await mkdir(contentDir, { recursive: true });
  const data = {
    kind,
    slug: id,
    title: `Entrada ${id}`,
    ...(kind === "termo"
      ? {
          definition: "Definição sintética.",
          example: "Exemplo sintético com R$ 10.",
        }
      : { summary: "Resumo de teste" }),
    status,
    ...extra,
  };
  const frontmatter = Object.entries(data)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join("\n");
  await writeFile(
    join(contentDir, `${id}.md`),
    `---\n${frontmatter}\n---\n\nTexto editorial de teste: ${id}.\n`,
  );
}

test("o build usa as coleções e expõe apenas entradas publicadas ao catálogo", async (t) => {
  const dir = await project(t);
  const entries = [
    entry(dir, "artigos", "artigo-publico", "artigo", "publicado", {
      ...approvedFields,
      publishedAt: "2020-01-02",
    }),
    entry(dir, "guias", "guia-publico", "guia", "publicado", {
      ...approvedFields,
      subcategoryId: "subcategoria-teste",
      publishedAt: "2020-01-02",
    }),
    entry(dir, "guias", "guia-oculto", "guia", "em-revisao", {
      categoryId: "categoria-vazia",
    }),
    entry(dir, "artigos", "artigo-em-rascunho", "artigo", "rascunho"),
    entry(dir, "artigos", "artigo-em-revisao", "artigo", "em-revisao"),
    entry(
      dir,
      "artigos",
      "artigo-aprovado",
      "artigo",
      "aprovado",
      approvedFields,
    ),
    entry(dir, "artigos", "artigo-arquivado", "artigo", "arquivado", {
      ...approvedFields,
      publishedAt: "2020-01-02",
    }),
    entry(dir, "trilhas", "trilha-publica", "trilha", "publicado", {
      ...approvedFields,
      publishedAt: "2020-01-02",
      objective: "Objetivo de teste",
      steps: ["guia-publico"],
    }),
    entry(dir, "glossario", "termo-publico", "termo", "publicado", {
      ...approvedMetadata,
      subcategoryId: "subcategoria-teste",
      publishedAt: "2020-01-02",
      relatedTermIds: ["outro-termo-publico", "termo-oculto"],
      relatedGuideIds: ["guia-publico", "guia-oculto"],
    }),
    entry(dir, "glossario", "outro-termo-publico", "termo", "publicado", {
      ...approvedMetadata,
      title: "Álgebra de teste",
      publishedAt: "2020-01-02",
    }),
    entry(dir, "glossario", "termo-oculto", "termo", "em-revisao", {
      categoryId: "categoria-teste",
      subcategoryId: "subcategoria-vazia",
    }),
  ];
  await Promise.all(entries);
  await writeFile(
    join(dir, "src/pages/editorial-test.json.ts"),
    `import { getPublicEditorialEntries } from "../lib/editorial-content";
export async function GET() {
  const entries = await getPublicEditorialEntries();
  return Response.json(Object.values(entries).flat().map(({ id }) => id));
}
`,
  );
  const origin = "https://fixture.investprofit.invalid";
  await build(dir, { PAGES_ORIGIN: origin, PAGES_INDEXABLE: "true" });
  const dist = join(dir, "dist");
  const manifest = await readFile(join(dist, "editorial-test.json"), "utf8");
  assert.deepEqual(JSON.parse(manifest), [
    "artigo-publico",
    "guia-publico",
    "trilha-publica",
    "outro-termo-publico",
    "termo-publico",
  ]);
  const base = (process.env.PAGES_BASE_PATH || "/").replace(/\/?$/, "/");
  const guide = await readFile(
    join(dist, "guias/guia-publico/index.html"),
    "utf8",
  );
  const track = await readFile(
    join(dist, "trilhas/trilha-publica/index.html"),
    "utf8",
  );
  const guideList = await readFile(join(dist, "guias/index.html"), "utf8");
  const article = await readFile(
    join(dist, "artigos/artigo-publico/index.html"),
    "utf8",
  );
  assert.match(article, /Texto editorial de teste: artigo-publico\./);
  assert.match(guide, /aria-label="Caminho da página"/);
  assert.match(guide, /Autoria de teste/);
  assert.match(guide, /Revisão de teste/);
  assert.match(guide, /Conteúdo educacional/);
  assert.match(guide, /https:\/\/example\.invalid/);
  assert.ok(guide.includes(`href="${base}trilhas/trilha-publica/"`));
  assert.ok(track.includes(`href="${base}guias/guia-publico/"`));
  assert.ok(guideList.includes(`href="${base}guias/guia-publico/"`));
  assert.doesNotMatch(guide + track + guideList, /Prévia editorial/);
  const term = await readFile(
    join(dist, "glossario/termo-publico/index.html"),
    "utf8",
  );
  const glossary = await readFile(join(dist, "glossario/index.html"), "utf8");
  const category = await readFile(
    join(dist, "categorias/categoria-teste/index.html"),
    "utf8",
  );
  const categories = await readFile(
    join(dist, "categorias/index.html"),
    "utf8",
  );
  const home = await readFile(join(dist, "index.html"), "utf8");
  const search = await readFile(join(dist, "busca/index.html"), "utf8");
  const favorites = await readFile(join(dist, "favoritos/index.html"), "utf8");
  const sitemap = await readFile(join(dist, "sitemap.xml"), "utf8");
  const canonicalUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, url]) => url,
  );
  assert.deepEqual(
    new Set(canonicalUrls),
    new Set(
      [
        ...englishPaths,
        ...spanishPaths,
        ...dictionaryPairs.map((p) => p[0]),
        ...academyPairs.map((p) => p[0]),
        "",
        "objetivos/",
        "indicadores/",
        ...marketPaths,
        "investidor/",
        ...["petr4", "vale3", "aapl", "msft", "o"].map(
          (t) => "investidor/" + t + "/",
        ),
        ...[
          "selic",
          "cdi",
          "ipca",
          "inpc",
          "igpm",
          "icbr-agro",
          "fed-funds",
          "us-cpi",
          "us-unemployment",
        ].map((id) => "indicadores/" + id + "/"),
        "minhas-financas/",
        "centrais/",
        ...centers.map((center) => `centrais/${center.id}/`),
        "modelos/",
        "planilhas/",
        ...[
          "producao-leiteira",
          "custos-por-hectare",
          "alimentacao-animal",
          "financeiro-pessoal",
          "financeiro-empresarial",
          "pacote-completo",
        ].map((slug) => `planilhas/${slug}/`),
        ...portalLinks.map((item) => item.path),
        "ferramentas/quitacao-de-dividas/",
        "ferramentas/custo-de-racao/",
        "ferramentas/juros-compostos/",
        "ferramentas/meta-financeira/",
        "ferramentas/parcela-ou-a-vista/",
        "ferramentas/reserva-de-emergencia/",
        "ferramentas/corte-de-gastos/",
        "ferramentas/orcamento-mensal/",
        "ferramentas/planejamento/conversor-de-unidades/",
        "ferramentas/planejamento/criacao-e-engorda/",
        "ferramentas/planejamento/inflacao-e-poder-de-compra/",
        "ferramentas/planejamento/perdas-na-criacao/",
        "sobre/",
        "contato/",
        "criacao-de-sites/",
        "privacidade/",
        "termos-de-uso/",
        "direitos-autorais/",
        "artigos/",
        "artigos/artigo-publico/",
        "guias/",
        "guias/guia-publico/",
        "trilhas/",
        "trilhas/trilha-publica/",
        "glossario/",
        "glossario/termo-publico/",
        "glossario/outro-termo-publico/",
        "categorias/",
        "categorias/categoria-teste/",
      ].map((path) => new URL(`${base}${path}`, origin).href),
    ),
  );
  assert.equal(new Set(canonicalUrls).size, canonicalUrls.length);
  const titles = new Set();
  const descriptions = new Set();
  assert.match(sitemap, /<lastmod>2020-01-02<\/lastmod>/);
  for (const location of canonicalUrls) {
    const url = new URL(location);
    const html = await readFile(
      join(dist, url.pathname.slice(base.length), "index.html"),
      "utf8",
    );
    titles.add(html.match(/<title>(.*?)<\/title>/)?.[1]);
    descriptions.add(
      html.match(/<meta name="description" content="(.*?)"/s)?.[1],
    );
    assert.ok(html.includes(`<link rel="canonical" href="${location}"`));
    assert.ok(html.includes(`<meta property="og:url" content="${location}"`));
    assert.doesNotMatch(html, /<meta name="robots" content="noindex"/);
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const link = new URL(href.replaceAll("&amp;", "&"), url);
      if (link.origin !== url.origin) continue;
      assert.ok(link.pathname.startsWith(base), href);
      if (/\.(?:csv|png)$/.test(link.pathname)) {
        await readFile(join(dist, link.pathname.slice(base.length)));
        continue;
      }
      const target = await readFile(
        join(dist, link.pathname.slice(base.length), "index.html"),
        "utf8",
      );
      if (link.hash)
        assert.ok(
          target.includes(`id="${decodeURIComponent(link.hash.slice(1))}"`),
          href,
        );
    }
  }
  assert.ok(!titles.has(undefined));
  assert.ok(!descriptions.has(undefined));
  if (base === "/") {
    const robots = await readFile(join(dist, "robots.txt"), "utf8");
    assert.ok(
      robots.includes(`Sitemap: ${new URL("/sitemap.xml", origin).href}`),
    );
  } else
    await assert.rejects(readFile(join(dist, "robots.txt")), {
      code: "ENOENT",
    });
  assert.match(search, /<meta name="robots" content="noindex"/);
  assert.match(favorites, /<meta name="robots" content="noindex"/);
  const schema = (html) =>
    [
      ...html.matchAll(
        /<script type="application\/ld\+json">(.*?)<\/script>/gs,
      ),
    ].map(([, json]) => JSON.parse(json));
  const guideSchema = schema(guide);
  assert.equal(
    guideSchema.find((item) => item["@type"] === "Article")?.datePublished,
    "2020-01-02",
  );
  const breadcrumb = guideSchema.find(
    (item) => item["@type"] === "BreadcrumbList",
  );
  assert.equal(
    breadcrumb?.itemListElement.at(-1).item,
    new URL(`${base}guias/guia-publico/`, origin).href,
  );
  assert.equal(
    schema(term).find((item) => item["@type"] === "DefinedTerm")
      ?.inDefinedTermSet,
    new URL(`${base}glossario/`, origin).href,
  );
  const tool = await readFile(
    join(dist, "ferramentas/meta-financeira/index.html"),
    "utf8",
  );
  assert.equal(
    schema(tool).find((item) => item["@type"] === "WebApplication")?.name,
    "Calculadora de meta financeira",
  );
  const ogImage = home.match(
    /<meta property="og:image" content="([^"]+)"/,
  )?.[1];
  assert.ok(ogImage);
  const ogImageUrl = new URL(ogImage);
  assert.ok(ogImageUrl.pathname.startsWith(base));
  assert.ok(
    (await readFile(join(dist, ogImageUrl.pathname.slice(base.length))))
      .length > 0,
  );
  assert.match(guide, /data-favorite-control="conteudo:guia-publico"/);
  assert.match(favorites, /data-favorite-id="conteudo:guia-publico"/);
  assert.doesNotMatch(favorites, /termo-oculto|guia-oculto|primeiro-orcamento/);
  assert.match(term, /Definição sintética\./);
  assert.match(term, /Exemplo sintético com R\$ 10/);
  assert.ok(guide.includes(`href="${base}glossario/termo-publico/"`));
  assert.ok(term.includes(`href="${base}guias/guia-publico/"`));
  assert.ok(term.includes(`href="${base}glossario/outro-termo-publico/"`));
  assert.ok(term.includes(`href="${base}categorias/categoria-teste/"`));
  assert.ok(categories.includes(`href="${base}categorias/categoria-teste/"`));
  assert.match(category, /<h2 id="subcategoria-teste"/);
  assert.ok(category.includes(`href="${base}glossario/termo-publico/"`));
  assert.doesNotMatch(category, /subcategoria-vazia/);
  assert.doesNotMatch(categories, /categoria-vazia/);
  assert.ok(
    glossary.indexOf("Álgebra de teste") <
      glossary.indexOf("Entrada termo-publico"),
  );
  assert.ok(home.includes(`href="${base}categorias/"`));
  assert.ok(home.includes(`href="${base}glossario/"`));
  assert.ok(search.includes(`href="${base}glossario/termo-publico/"`));
  assert.ok(search.includes(`href="${base}guias/guia-publico/"`));
  assert.match(search, /data-category="categoria-teste"/);
  assert.match(search, /data-level="iniciante"/);
  assert.doesNotMatch(search, /termo-oculto|guia-oculto|categoria-vazia/);
  await assert.rejects(
    readFile(join(dist, "categorias/categoria-vazia/index.html")),
    { code: "ENOENT" },
  );
  const paths = await readdir(dist, { recursive: true });
  for (const path of paths.filter((name) =>
    /\.(html|json|js|xml|md)$/.test(name),
  )) {
    assert.doesNotMatch(
      await readFile(join(dist, path), "utf8"),
      /artigo-(em-rascunho|em-revisao|aprovado|arquivado)|montar-orcamento-mensal|primeiro-orcamento|termo-oculto|guia-oculto|saldo-do-orcamento/,
      path,
    );
  }
  assert.ok(paths.every((path) => !path.endsWith(".md")));
});

test("o build rejeita estados editoriais inválidos no frontmatter", async (t) => {
  const dir = await project(t);
  await entry(dir, "artigos", "artigo-invalido", "artigo", "publicavel");
  await assert.rejects(build(dir), (error) => {
    const output = error.stdout + error.stderr;
    assert.match(output, /artigo-invalido/);
    assert.match(output, /status/);
    return true;
  });
});

test("a geração falha com metadados, duplicações e vínculos incoerentes", async (t) => {
  const dir = await project(t);
  await Promise.all([
    entry(dir, "artigos", "entrada-repetida", "artigo", "rascunho", {
      categoryId: "categoria-ausente",
    }),
    entry(dir, "guias", "entrada-repetida", "guia", "rascunho"),
    entry(dir, "guias", "segundo-guia", "guia", "aprovado", {
      slug: "entrada-repetida",
      publishedAt: "2020-01-02",
      updatedAt: "2019-01-01",
    }),
    entry(dir, "trilhas", "trilha-invalida", "trilha", "publicado", {
      ...approvedFields,
      objective: "Objetivo de teste",
      steps: ["entrada-repetida", "guia-inexistente", "termo-invalido"],
    }),
    entry(dir, "glossario", "termo-invalido", "termo", "em-revisao", {
      categoryId: "categoria-vazia",
      subcategoryId: "subcategoria-teste",
      relatedTermIds: ["termo-invalido", "segundo-guia", "termo-invalido"],
      relatedGuideIds: ["trilha-invalida", "guia-inexistente"],
    }),
  ]);
  await assert.rejects(build(dir), (error) => {
    const output = error.stdout + error.stderr;
    for (const message of [
      /catálogo\.id: valor repetido/,
      /catálogo\.kind\/slug: valor repetido/,
      /categoryId: categoria "categoria-ausente" inexistente/,
      /updatedAt: a atualização requer/,
      /segundo-guia\.reviewerIds: obrigatório/,
      /trilha-invalida\.publishedAt: obrigatório/,
      /"entrada-repetida" precisa estar publicado/,
      /"guia-inexistente" deve identificar um artigo ou guia existente/,
      /"termo-invalido" deve identificar um artigo ou guia existente/,
      /termo-invalido\.subcategoryId: a subcategoria deve pertencer/,
      /termo-invalido\.relatedTermIds: valor repetido/,
      /"termo-invalido" deve identificar outro termo existente/,
      /"segundo-guia" deve identificar outro termo existente/,
      /"trilha-invalida" deve identificar um guia existente/,
      /"guia-inexistente" deve identificar um guia existente/,
    ]) {
      assert.match(output, message);
    }
    return true;
  });
});
