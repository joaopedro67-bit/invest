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
      cp(join(root, name), join(dir, name), { recursive: true }),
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

function build(dir) {
  return run(
    process.execPath,
    [join(modules, "astro/bin/astro.mjs"), "build"],
    {
      cwd: dir,
      timeout: 60_000,
      env: { ...process.env, ASTRO_TELEMETRY_DISABLED: "1", FORCE_COLOR: "0" },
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
  await build(dir);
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
