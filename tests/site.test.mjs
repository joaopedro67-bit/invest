import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { env } from "node:process";
import { test } from "node:test";
import { URL } from "node:url";

const output = new URL("../dist/", import.meta.url);
const base = (env.PAGES_BASE_PATH || "/").replace(/\/?$/, "/");

test("a página técnica é gerada como HTML em português", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");

  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /<title>InvestProfit<\/title>/);
  assert.match(html, /<h1>InvestProfit<\/h1>/);
  assert.match(html, /<meta name="robots" content="noindex"/);

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const expected = env.PAGES_ORIGIN
    ? new URL(base, env.PAGES_ORIGIN).href
    : undefined;
  assert.equal(canonical, expected);
});

test("a página 404 é gerada como arquivo estático e aponta para a inicial", async () => {
  const html = await readFile(new URL("404.html", output), "utf8");

  assert.match(html, /<h1>Página não encontrada<\/h1>/);
  const links = [
    ...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/g),
  ];
  assert.ok(
    links.some(
      ([, href, label]) =>
        href === base && label.trim() === "Voltar à página inicial",
    ),
  );
  assert.doesNotMatch(html, /<link rel="canonical"/);
});

test("a galeria fica fora do artefato público", async () => {
  await assert.rejects(
    readFile(new URL("design-system/componentes/index.html", output)),
    { code: "ENOENT" },
  );
});

test("as páginas apontam para versões locais e otimizadas da marca", async () => {
  for (const page of ["index.html", "404.html"]) {
    const html = await readFile(new URL(page, output), "utf8");
    const favicon = html.match(/<link rel="icon"[^>]*href="([^"]+)"/)?.[1];
    const logo = html.match(
      /<img[^>]*src="([^"]+)"[^>]*alt="InvestProfit"/,
    )?.[1];

    assert.ok(favicon?.startsWith(`${base}_astro/`));
    assert.ok(logo?.startsWith(`${base}_astro/`));
    const icon = await readFile(new URL(favicon.slice(base.length), output));
    const wordmark = await readFile(new URL(logo.slice(base.length), output));
    assert.equal(icon.readUInt32BE(16), 64);
    assert.equal(icon.readUInt32BE(20), 64);
    assert.ok(icon.length < 16_000);
    assert.ok(wordmark.length < 32_000);
  }
});

test("a folha de estilos referenciada pelas páginas está no artefato", async () => {
  const stylesheet = "styles/base.css";
  const source = new URL(`../public/${stylesheet}`, import.meta.url);
  const asset = await readFile(new URL(stylesheet, output));

  assert.deepEqual(asset, await readFile(source));
  for (const page of ["index.html", "404.html"]) {
    const html = await readFile(new URL(page, output), "utf8");

    assert.ok(
      html.includes(`<link rel="stylesheet" href="${base}${stylesheet}"`),
    );
  }
});
