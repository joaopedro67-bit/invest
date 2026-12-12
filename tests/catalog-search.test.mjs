import assert from "node:assert/strict";
import { test } from "node:test";
import { createSearchIndex, searchCatalog } from "../src/lib/catalog-search.ts";

const guide = {
  title: "Como montar um orçamento",
  description: "Registre receitas e despesas do mês.",
  terms: "Planejamento financeiro",
  kind: "guia",
  category: "planejamento-financeiro",
  level: "iniciante",
};
const term = {
  title: "Orçamento pessoal",
  description: "Plano para organizar suas receitas e despesas.",
  terms: "Planejamento financeiro",
  kind: "termo",
  category: "planejamento-financeiro",
};
const tool = {
  title: "Cotações e conversor de moedas",
  description: "Consulte dólar e euro pela PTAX.",
  terms: "câmbio USD EUR BRL",
  kind: "ferramenta",
};

const index = createSearchIndex([guide, term, tool]);

test("busca em pt-BR ignora acentos, caso e pontuação entre palavras", () => {
  assert.deepEqual(searchCatalog(index, "ORÇAMENTO pessoal"), [term]);
  assert.deepEqual(searchCatalog(index, "orcamento, PESSOAL"), [term]);
  assert.deepEqual(searchCatalog(index, "orc\u0327amento pessoal"), [term]);
  assert.deepEqual(searchCatalog(index, "dolar"), [tool]);
});

test("todos os termos relevantes precisam corresponder e o título recebe maior peso", () => {
  assert.deepEqual(searchCatalog(index, "como montar o orca"), [guide]);
  assert.deepEqual(searchCatalog(index, "orcamento pessoal"), [term]);
  assert.deepEqual(searchCatalog(index, "moe"), [tool]);
  assert.deepEqual(searchCatalog(index, "financeiro despesas"), [guide, term]);
  assert.deepEqual(searchCatalog(index, "orcamento euro"), []);
  const titles = createSearchIndex([
    { ...guide, title: "Aluguel e orçamento" },
    { ...guide, title: "Orçamento" },
    { ...tool, description: "Veja seu orçamento." },
  ]);
  assert.deepEqual(
    searchCatalog(titles, "orcamento").map(({ title }) => title),
    ["Orçamento", "Aluguel e orçamento", "Cotações e conversor de moedas"],
  );
});

test("combina tipo, categoria e nível com a consulta", () => {
  assert.deepEqual(searchCatalog(index, "", { kind: "termo" }), [term]);
  assert.deepEqual(
    searchCatalog(index, "despesas", {
      category: "planejamento-financeiro",
      level: "iniciante",
      kind: "guia",
    }),
    [guide],
  );
  assert.deepEqual(searchCatalog(index, "", { category: "inexistente" }), []);
  assert.deepEqual(
    searchCatalog(index, "", { kind: "termo", level: "iniciante" }),
    [],
  );
});

test("lista vazia e consulta vazia são tratadas sem perder links ou ordenação", () => {
  assert.deepEqual(searchCatalog([], "orçamento"), []);
  assert.deepEqual(searchCatalog(index, "  "), [guide, tool, term]);
  assert.deepEqual(searchCatalog(index, "sem correspondência"), []);
});
