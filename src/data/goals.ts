export const goals = [
  {
    id: "organizar-financas",
    title: "Organizar as finanças",
    summary:
      "Veja para onde vai seu dinheiro e monte um orçamento que caiba no mês.",
    steps: [
      "Liste quanto entra, quais contas se repetem e o que varia a cada mês.",
      "Compare o total que entra com o que sai. Use os vencimentos para organizar o próximo mês.",
    ],
    source: {
      label: "Orçamento pessoal no Banco Central",
      href: "https://www.bcb.gov.br/meubc/faqs/s/educacao-financeira-sub",
    },
  },
  {
    id: "sair-das-dividas",
    title: "Sair das dívidas",
    summary: "Reúna as pendências e entenda o que considerar ao negociar.",
    steps: [
      "Liste cada dívida com o valor em aberto, os juros e o vencimento.",
      "Registre as despesas essenciais e compare o custo total e o prazo das propostas de negociação.",
    ],
    source: {
      label: "Administração de dívidas no Banco Central",
      href: "https://www.bcb.gov.br/content/cidadaniafinanceira/documentos_cidadania/cuidando_do_seu_dinheiro_gestao_de_Financas_Pessoais/caderno_cidadania_financeira.pdf#page=40",
    },
  },
  {
    id: "montar-reserva",
    title: "Montar uma reserva",
    summary:
      "Identifique seus gastos essenciais e planeje como lidar com imprevistos.",
    steps: [
      "Anote suas despesas essenciais e separe os gastos previsíveis dos imprevistos.",
      "Avalie quanto cabe guardar no orçamento e quando você precisaria acessar esse dinheiro.",
    ],
    source: {
      label: "Como lidar com imprevistos no Banco Central",
      href: "https://www.bcb.gov.br/cidadaniafinanceira/lidando-imprevistos",
    },
  },
  {
    id: "comecar-a-investir",
    title: "Começar a investir",
    summary: "Entenda risco, prazo e liquidez antes de comparar alternativas.",
    steps: [
      "Defina o objetivo e o prazo em que pode precisar do dinheiro.",
      "Aprenda como risco e liquidez afetam as alternativas e confira as condições de cada produto.",
    ],
    source: {
      label: "Antes de investir no Portal do Investidor",
      href: "https://www.gov.br/investidor/pt-br/investir/antes-de-investir",
    },
  },
  {
    id: "meta-financeira",
    title: "Planejar uma viagem",
    summary: "Estime quanto juntar até a data da viagem.",
    steps: [
      "Some transporte, hospedagem, alimentação e passeios. Desconte o que já foi pago.",
      "Informe o valor restante e o prazo para simular quanto guardar por mês.",
    ],
    tool: "Calcular minha meta",
  },
  {
    id: "corte-de-gastos",
    title: "Reduzir gastos recorrentes",
    summary: "Compare despesas antes e depois de um corte.",
    steps: [
      "Liste assinaturas e mensalidades e marque as que você pouco usa.",
      "Teste uma redução no simulador e compare a sobra mensal antes e depois da mudança.",
    ],
    tool: "Simular corte de gastos",
  },
  {
    id: "parcela-ou-a-vista",
    title: "Planejar uma compra",
    summary: "Compare o preço à vista e o total parcelado.",
    steps: [
      "Anote o preço com desconto, a quantidade de parcelas e o valor de cada uma.",
      "Compare os totais e confira como cada opção muda o orçamento dos próximos meses.",
    ],
    tool: "Comparar formas de pagamento",
  },
  {
    id: "inflacao-e-poder-de-compra",
    planning: true,
    title: "Acompanhar o poder de compra",
    summary: "Explore como os preços afetam uma meta futura.",
    steps: [
      "Escolha uma despesa de hoje e defina o prazo que quer analisar.",
      "Simule diferentes taxas de inflação e compare o valor necessário para manter a mesma compra.",
    ],
    tool: "Simular inflação",
  },
] as const;
