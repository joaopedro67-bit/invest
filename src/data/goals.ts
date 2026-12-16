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
  {
    id: "estudar-com-planejamento",
    title: "Planejar os custos dos estudos",
    summary: "Some mensalidades, materiais e transporte no período.",
    steps: [
      "Some mensalidades, materiais e transporte no período.",
      "Divida o total ainda não coberto pelo número de meses até o início dos estudos.",
    ],
    tool: "Calcular quanto guardar",
    path: "ferramentas/meta-financeira/",
    icon: "guias",
  },
  {
    id: "avaliar-mudanca",
    title: "Preparar uma mudança de cidade",
    summary: "Orce o frete, a instalação e a moradia temporária.",
    steps: [
      "Orce o frete, a instalação e a moradia temporária.",
      "Separe esse desembolso das despesas mensais no novo endereço.",
    ],
    tool: "Estimar custo da mudança",
    path: "ferramentas/calculo/mudanca-cidade/",
    icon: "inicio",
  },
  {
    id: "precificar-produto",
    title: "Definir o preço de um produto",
    summary: "Anote materiais, embalagens e custos fixos por unidade.",
    steps: [
      "Anote materiais, embalagens e custos fixos por unidade.",
      "Compare preços com diferentes taxas e margens antes de definir um cenário.",
    ],
    tool: "Calcular preço de venda",
    path: "ferramentas/calculo/preco-venda/",
    icon: "calculadoras",
  },
  {
    id: "planejar-lote",
    title: "Estimar os custos de um lote",
    summary:
      "Registre o número de animais e estime o consumo de ração por dia.",
    steps: [
      "Registre o número de animais e estime o consumo de ração por dia.",
      "Compare períodos usando a mesma unidade de peso e o mesmo preço de referência.",
    ],
    tool: "Calcular custo de ração",
    path: "ferramentas/custo-de-racao/",
    icon: "custo-de-racao",
  },
  {
    id: "acompanhar-contas",
    title: "Organizar as contas de cada mês",
    summary: "Registre receitas, despesas e vencimentos no calendário.",
    steps: [
      "Registre receitas, despesas e vencimentos no calendário.",
      "Marque os pagamentos realizados e compare o saldo previsto com o realizado.",
    ],
    tool: "Abrir painel financeiro",
    path: "painel/",
    icon: "historico",
  },
  {
    id: "dividir-gastos",
    title: "Dividir os gastos de um grupo",
    summary: "Some apenas as despesas que todos concordaram em dividir.",
    steps: [
      "Some apenas as despesas que todos concordaram em dividir.",
      "Confira a cota de cada pessoa e distribua os centavos restantes.",
    ],
    tool: "Dividir despesas",
    path: "ferramentas/calculo/divisao-despesas/",
    icon: "conversor-de-unidades",
  },
  {
    id: "planejar-energia-solar",
    title: "Avaliar energia solar",
    summary:
      "Separe a conta de luz atual, o orçamento de instalação e os custos de manutenção.",
    steps: [
      "Separe a conta de luz atual, o orçamento de instalação e os custos de manutenção.",
      "Compare cenários com contas residuais diferentes.",
    ],
    tool: "Simular economia com energia solar",
    path: "ferramentas/calculo/energia-solar/",
    icon: "selic",
  },
  {
    id: "comparar-combustiveis",
    title: "Escolher combustível para um trajeto",
    summary:
      "Anote os dois preços por litro e o rendimento do veículo com cada combustível.",
    steps: [
      "Anote os dois preços por litro e o rendimento do veículo com cada combustível.",
      "Compare o custo por quilômetro para o mesmo trajeto.",
    ],
    tool: "Comparar gasolina e etanol",
    path: "ferramentas/calculo/gasolina-etanol/",
    icon: "cotacoes",
  },
  {
    id: "orcamento-de-obra",
    title: "Estimar o orçamento de uma obra",
    summary:
      "Registre a área e use cotações locais para estimar o custo por metro quadrado.",
    steps: [
      "Registre a área e use cotações locais para estimar o custo por metro quadrado.",
      "Separe os gastos extras e teste uma reserva para imprevistos.",
    ],
    tool: "Estimar custo de construção",
    path: "ferramentas/calculo/custo-construcao/",
    icon: "inicio",
  },
  {
    id: "planejar-renda-futura",
    title: "Planejar uma renda no futuro",
    summary:
      "Defina por quantos anos pretende fazer retiradas e qual renda mensal deseja simular.",
    steps: [
      "Defina por quantos anos pretende fazer retiradas e qual renda mensal deseja simular.",
      "Compare aportes com hipóteses diferentes de retorno real líquido.",
    ],
    tool: "Simular renda complementar",
    path: "ferramentas/calculo/aposentadoria/",
    icon: "meta-financeira",
  },
] as const;
