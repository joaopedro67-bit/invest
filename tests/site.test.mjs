import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { URL } from "node:url";

const output = new URL("../dist/", import.meta.url);

test("a página técnica é gerada como HTML em português", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");

  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /<title>InvestProfit<\/title>/);
  assert.match(html, /<h1>InvestProfit<\/h1>/);
  assert.match(html, /<meta name="robots" content="noindex"/);
});

test("a página 404 é gerada como arquivo estático e aponta para a inicial", async () => {
  const html = await readFile(new URL("404.html", output), "utf8");

  assert.match(html, /<h1>Página não encontrada<\/h1>/);
  assert.match(html, /<a href="[^"]*\/">Voltar à página inicial<\/a>/);
});

test("a folha de estilos referenciada pelas páginas está no artefato", async () => {
  const stylesheet = "styles/base.css";
  const source = new URL(`../public/${stylesheet}`, import.meta.url);
  const asset = await readFile(new URL(stylesheet, output));

  assert.deepEqual(asset, await readFile(source));
  for (const page of ["index.html", "404.html"]) {
    const html = await readFile(new URL(page, output), "utf8");

    assert.match(
      html,
      /<link rel="stylesheet" href="[^"]*\/styles\/base\.css"/,
    );
  }
});
