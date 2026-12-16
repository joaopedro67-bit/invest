export const centers = [
  {
    id: "simula",
    name: "Simula",
    icon: "calculadoras",
    description: "Encontre ferramentas e compare resultados.",
    links: [
      ["Catálogo de calculadoras", "#calculadoras"],
      ["Juros compostos", "ferramentas/juros-compostos/"],
    ],
    types: ["Projeto"],
  },
  {
    id: "poupa",
    name: "Poupa",
    icon: "orcamento-mensal",
    description: "Acompanhe contas, orçamento e metas.",
    links: [
      ["Painel financeiro", "painel/"],
      ["Objetivos financeiros", "objetivos/"],
      ["Meta financeira", "ferramentas/meta-financeira/"],
    ],
    types: ["Receita", "Despesa", "Meta", "Dívida"],
  },
  {
    id: "investe",
    name: "Investe",
    icon: "comecar-a-investir",
    description: "Registre posições virtuais e acompanhe aportes e avaliações.",
    links: [
      ["Comparar renda fixa", "ferramentas/calculo/comparador-renda-fixa/"],
      ["Planejar renda complementar", "ferramentas/calculo/aposentadoria/"],
    ],
    types: ["Aporte virtual", "Resgate virtual", "Avaliação patrimonial"],
  },
  {
    id: "agro",
    name: "Agro",
    icon: "custo-de-racao",
    description: "Registre a produção e organize os custos da propriedade.",
    links: [
      ["Custo de ração", "ferramentas/custo-de-racao/"],
      ["Produtividade de grãos", "ferramentas/calculo/produtividade-graos/"],
    ],
    types: [
      "Propriedade",
      "Rebanho (cabeças)",
      "Safra (kg)",
      "Estoque de ração (kg)",
      "Receita rural",
      "Custo rural",
    ],
  },
  {
    id: "negocios",
    name: "Negócios",
    icon: "parcela-ou-a-vista",
    description: "Acompanhe produtos, vendas, estoque e caixa.",
    links: [
      ["Preço de venda", "ferramentas/calculo/preco-venda/"],
      ["Margem de lucro", "ferramentas/calculo/margem-lucro/"],
    ],
    types: ["Produto", "Estoque (unidades)", "Venda", "Despesa"],
  },
  {
    id: "economia",
    name: "Economia",
    icon: "selic",
    description:
      "Consulte indicadores oficiais, cotações e registre observações.",
    links: [
      ["Indicadores econômicos", "indicadores/"],
      ["Cotações e conversor", "indicadores/#cotacoes"],
      [
        "Poder de compra",
        "ferramentas/planejamento/inflacao-e-poder-de-compra/",
      ],
    ],
    types: ["Observação econômica"],
  },
] as const;
