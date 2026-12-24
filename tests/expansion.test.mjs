import { test } from "node:test";
import assert from "node:assert/strict";
import { expansion } from "../src/data/expansion.ts";
import { evaluate } from "../src/lib/portal.ts";
const expected = {
  "salario-por-hora": 50000,
  "adicional-turno": 200,
  "comissao-vendas": 2400,
  "bruto-para-liquido-alvo": 3750,
  "aliquota-efetiva": 12,
  "reserva-impostos": 300,
  "imposto-imovel": 1800,
  "imposto-incluso": 10,
  "sacos-sementes": 12,
  "secagem-graos": 888.888888888889,
  "capacidade-silo": 62.83185307179586,
  "tempo-irrigacao": 60,
  "sacos-adubo": 20,
  "feno-materia-seca": 1,
  "leite-por-racao": 6,
  "armazenar-graos": 4,
  ltv: 75,
  "troca-carro-financiado": 7000,
  "custos-compra-imovel": 33000,
  "entrada-maxima-imovel": 200000,
  "comprometimento-renda": 30,
  "parcela-balao": 1200,
  "custo-anual-carro": 7800,
  "equilibrio-vendas": 150,
  "taxa-marketplace": 70,
  "hora-freelancer": 60,
  "giro-estoque": 6,
  "ciclo-caixa": 30,
  roas: 5,
  cac: 50,
  "capital-giro-liquido": 6000,
  "juros-simples": 120,
  cagr: 10,
  "dividend-yield": 5,
  "preco-medio-acoes": 23,
  "patrimonio-liquido": 100000,
  "taxa-administracao-fundo": 100,
  "dobrar-capital": 7.272540897341719,
  "preco-embalagens": 2,
  "vazamento-agua": 14.4,
  "duracao-gas": 20,
  "custo-refeicao": 90,
  "latas-tinta": 3,
  "economia-led": 73,
};
test("44 cenários de referência e limites", () => {
  assert.equal(expansion.length, 44);
  for (const { tool } of expansion) {
    const result = evaluate(
      tool,
      tool.fields.map((f) => f.example),
    );
    assert.ok(
      Math.abs(Object.values(result)[0] - expected[tool.slug]) < 1e-7,
      tool.slug,
    );
    assert.equal(Object.keys(result).length, 2);
    evaluate(
      tool,
      tool.fields.map((f) => f.min),
    );
  }
});
