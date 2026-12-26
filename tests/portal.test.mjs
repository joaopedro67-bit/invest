import { test } from "node:test";
import assert from "node:assert/strict";
import { portal, evaluate, loan, fixed, payroll } from "../src/lib/portal.ts";
import { observed } from "../src/lib/series.ts";
import { readFile } from "node:fs/promises";
import { URL } from "node:url";
test("indicadores só aceitam datas válidas já iniciadas em Brasília", () => {
  const now = Date.parse("2026-12-14T02:00:00Z");
  assert.equal(observed("14/12/2026", now), false);
  assert.equal(observed("13/12/2026", now), true);
  assert.equal(observed("31/02/2026", now), false);
});
test("estoque fracionado e orçamento inverso", () => {
  assert.equal(
    run("duracao-estoque-racao", 7.5, 50, 10, 2, 20)[
      "Compra adicional (sacas)"
    ],
    1,
  );
  assert.equal(
    run("duracao-estoque-racao", 0, 50, 10, 2, 5)["Compra adicional (sacas)"],
    2,
  );
  assert.equal(
    run("area-por-orcamento", 120000, 2000, 10000, 20)["Área estimada (m²)"],
    45,
  );
  assert.equal(
    run("area-por-orcamento", 500, 2000, 10000, 10)["Área estimada (m²)"],
    0,
  );
});
test("102 páginas e todos os exemplos produzem números finitos e rejeitam entradas fora de faixa", async () => {
  assert.equal(new Set(portal.map((t) => t.slug)).size, 102);
  for (const t of portal) {
    const args = t.fields.map((f) => f.example);
    assert.ok(Object.values(evaluate(t, args)).every(Number.isFinite));
    for (const [i, f] of t.fields.entries())
      for (const value of [NaN, Infinity, f.min - 1, f.max + 1])
        assert.throws(() => evaluate(t, args.with(i, value)), t.slug);
    const html = await readFile(
      new URL(
        "../dist/ferramentas/calculo/" + t.slug + "/index.html",
        import.meta.url,
      ),
      "utf8",
    );
    assert.ok(
      html.includes("data-toolkit") &&
        html.includes("data-portal=") &&
        html.includes("data-favorite-toggle"),
    );
  }
});
function run(slug, ...values) {
  return evaluate(
    portal.find((t) => t.slug === slug),
    values,
  );
}
test("IR regressivo, isenção, taxa zero e alíquotas nas fronteiras", () => {
  for (const [d, r] of [
    [180, 0.225],
    [181, 0.2],
    [360, 0.2],
    [361, 0.175],
    [720, 0.175],
    [721, 0.15],
  ]) {
    const x = fixed(10000, 10, d);
    assert.ok(
      Math.abs(x["Imposto de renda"] - x["Rendimento bruto"] * r) < 0.0051,
    );
  }
  assert.equal(run("cdb-lci-lca", 2, 1000, 10, 365)["Saldo líquido"], 1100);
  assert.equal(run("poupanca", 1000, 0, 0, 12).Saldo, 1000);
  assert.ok(Math.abs(run("poupanca", 1000, 8.5, 0, 12).Saldo - 1059.5) < 0.001);
  assert.equal(
    run("tesouro-direto", 10000, 10, 365, 20)["Saldo líquido"],
    10805,
  );
  assert.equal(
    run("comparador-renda-fixa", 1000, 365, 1, 10, 0, 10)[
      "Diferença A menos B"
    ],
    17.5,
  );
});
test("folha e direitos trabalhistas", () => {
  assert.equal(payroll(1621, 0).INSS, 121.58);
  assert.equal(payroll(5000, 0).IRRF, 0);
  assert.equal(payroll(6000, 0).IRRF, 385.1);
  assert.equal(payroll(10000, 0).INSS, payroll(8475.55, 0).INSS);
  assert.equal(run("fgts", 3000, 12, 0, 3000)["Depósitos no período"], 3120);
  assert.equal(run("ferias", 3000, 30)["Total bruto"], 4000);
  assert.equal(run("decimo-terceiro", 3000, 6, 0, 0).Bruto, 1500);
  assert.equal(
    run("rescisao", 3000, 15, 30, 6, 6, 0, 5000)["Verbas brutas"],
    8000,
  );
  assert.equal(run("reajuste-salarial", 1000, 5, 5)["Variação real (%)"], 0);
});
test("financiamentos, orçamento e deslocamento", () => {
  assert.equal(loan(1200, 0, 12, false).Total, 1200);
  assert.equal(loan(1200, 1, 12, true).Juros, 78);
  assert.ok(loan(1200, 1, 12, false).Juros > 78);
  assert.throws(() => run("financiamento-veiculos", 500, 500, 0, 1, 0));
  assert.equal(
    run("financiamento-imobiliario", 200000, 50000, 0, 150, 0)[
      "Primeira parcela"
    ],
    1000,
  );
  assert.equal(
    run("aluguel-ou-compra", 100000, 500, 100, 0, 0, 12)[
      "Compra menos aluguel"
    ],
    4800,
  );
  assert.equal(
    run("independencia-financeira", 1000, 4, 0)["Capital alvo"],
    300000,
  );
  assert.equal(run("energia-eletrica", 1000, 1, 2, 30, 0.5).Custo, 30);
  assert.equal(run("consumo-combustivel", 100, 10, 5).Total, 50);
  assert.equal(run("custo-viagem", 100, 10, 5, 10, 40, 2)["Por viajante"], 50);
  assert.equal(run("assinaturas", 50, 120, 10)["Novo total anual"], 600);
  assert.equal(run("descontos-porcentagens", 100, 25)["Com desconto"], 75);
});
test("produção, custos e conversões rurais", () => {
  assert.equal(
    run("lucro-bovinos", 25, 1200, 1550, 7500)[
      "Preço de equilíbrio por cabeça"
    ],
    1500,
  );
  assert.equal(
    run("producao-leiteira", 5, 10, 2, 3, 50)["Margem por litro"],
    2.5,
  );
  assert.equal(run("lucro-hectare", 5, 4000, 4500)["Custo por hectare"], 900);
  assert.equal(run("lucro-bovinos", 2, 100, 150, 20).Resultado, 80);
  assert.equal(run("custo-arroba", 300, 50, 100)["Custo por arroba"], 10);
  assert.equal(run("producao-leiteira", 5, 10, 2, 3, 50).Resultado, 250);
  assert.equal(run("lotacao-pastagem", 5, 10, 450, 450)["Lotação (UA/ha)"], 2);
  assert.equal(run("plantio-hectare", 2, 1000, 500, 100)["Por hectare"], 800);
  assert.equal(
    run("produtividade-graos", 1, 10, 30000, 60)["Produtividade (sc/ha)"],
    50,
  );
  assert.equal(run("arrendamento-rural", 10, 5, 120, 2).Total, 12000);
  assert.equal(run("hectares-alqueires", 1, 1, 24200)["Hectares (ha)"], 2.42);
  assert.equal(run("custo-silagem", 100, 20, 800)["Por tonelada útil"], 10);
  assert.throws(() => run("equilibrio-rural", 100, 5, 5));
  assert.equal(run("agua-animais", 10, 50, 2)["Volume (m³)"], 1);
  assert.equal(run("lucro-hectare", 5, 4000, 4500)["Lucro por hectare"], -100);
  assert.equal(
    run("maquinas-agricolas", 10000, 2000, 1000, 10, 2)["Custo do serviço"],
    36,
  );
  assert.equal(run("diesel-rural", 10, 5, 20, 6)["Custo por hectare"], 60);
  assert.equal(
    run("transporte-producao", 41, 20, 50, 4, 20)["Frete total"],
    660,
  );
});

test("cenários independentes das 15 novas ferramentas", () => {
  const near = (a, b) =>
    assert.ok(Math.abs(a - b) < 0.005, String(a) + " ≠ " + b);
  near(run("aposentadoria", 0, 1000, 10, 20, 0)["Aporte mensal"], 2000);
  near(run("horas-extras", 2200, 220, 10, 50)["Total adicional bruto"], 150);
  for (const [avg, v] of [
    [1000, 1621],
    [2222.17, 1777.74],
    [3000, 2166.66],
    [3704, 2518.65],
  ])
    near(run("seguro-desemprego", avg, 3)["Parcela tabelada"], v);
  near(run("irpf", 60000, 0)["Imposto devido"], 0);
  near(run("irpf", 100000, 0)["Imposto devido"], 11744.34);
  near(run("mei", 2, 12)["Total no período"], 1044.6);
  near(run("consorcio", 10000, 10, 10, 5, 2).Total, 11520);
  near(run("emprestimo-pessoal", 1000, 10, 1, 50).Total, 1155);
  near(run("juros-cartao", 1000, 500, 10).Juros, 50);
  near(run("gasolina-etanol", 6, 12, 4, 8, 100)["Trajeto com etanol"], 50);
  near(run("energia-solar", 12000, 300, 100, 0)["Retorno (anos)"], 5);
  near(run("custo-construcao", 50, 1000, 0, 10).Total, 55000);
  near(run("margem-lucro", 100, 70, 10)["Margem (%)"], 20);
  near(run("preco-venda", 60, 10, 30)["Preço unitário"], 100);
  near(run("funcionario-clt", 3000, 0, 0)["Custo anual"], 43200);
  near(run("importacao", 45, 5, 5, 20, 0).Total, 312.5);
  near(run("importacao", 100, 0, 5, 20, 0).Total, 812.5);
  near(run("importacao", 50, 0, 5, 20, 1).Total, 500);
  assert.throws(() => run("importacao", 3000, 1, 5, 20, 1));
  assert.throws(() => run("preco-venda", 1, 20, 80));
  assert.throws(() => run("juros-cartao", 1, 2, 10));
});

test("projeções domésticas e empresariais conciliam custos, percentuais e centavos", () => {
  assert.equal(run("mudanca-cidade", 500, 300, 200, 100).Desembolso, 1100);
  assert.equal(run("retorno-empresarial", 1000, 500, 800)["Retorno (%)"], -30);
  assert.equal(run("depreciacao-linear", 1200, 0, 5)["Depreciação mensal"], 20);
  assert.throws(() => run("depreciacao-linear", 100, 200, 2));
  assert.equal(
    run("divisao-despesas", 10, 3)[
      "Pessoas que acrescentam um centavo (pessoas)"
    ],
    1,
  );
  assert.equal(
    run("custo-producao-unitario", 600, 400, 5)["Custo unitário"],
    200,
  );
  assert.equal(run("descontos-progressivos", 100, 20, 10)["Preço final"], 72);
});
