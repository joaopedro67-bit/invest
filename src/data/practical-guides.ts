type Guide = {
  heading: string;
  example: string;
  extra?: [string, string];
  target: string;
  label: string;
  description?: string;
  conversion?: [string, string, number];
};
export const guides: Partial<Record<string, Guide>> = {
  "ferramentas/calculo/plantio-hectare/": {
    heading: "Como comparar o custo de plantio entre áreas?",
    example:
      "Se sementes, adubo, máquinas e mão de obra somarem R$ 36.000 em 20 ha, o custo informado é de R$ 1.800/ha. Compare talhões usando a mesma lista de despesas. Esse orçamento mede o plantio. Para saber o lucro da safra, inclua as demais despesas e a receita no cálculo de margem.",
    target: "ferramentas/calculo/lucro-hectare/",
    label: "Estimar o lucro da safra por hectare",
    extra: [
      "ferramentas/calculo/produtividade-graos/",
      "Calcular sacas colhidas por hectare",
    ],
  },
  "ferramentas/custo-de-racao/": {
    heading: "Quanto a ração custou por quilo de ganho?",
    example:
      "Se um lote consumiu 900 kg a R$ 2 por kg e ganhou 300 kg de peso no mesmo período, o custo de ração foi de R$ 6 por kg de ganho. A conversão foi de 3 kg de ração por kg de ganho. Use consumo e ganho do mesmo lote e período. O indicador cobre apenas alimentação.",
    target: "ferramentas/calculo/duracao-estoque-racao/",
    label: "Descobrir quantos dias dura o estoque de ração",
    extra: [
      "ferramentas/planejamento/criacao-e-engorda/",
      "Simular o ciclo de criação e engorda",
    ],
  },
  "ferramentas/planejamento/criacao-e-engorda/": {
    heading: "Da previsão de ganho ao custo de venda",
    example:
      "Se 20 animais ganharem 50 kg cada, o lote ganhou 1.000 kg de peso vivo. Com R$ 4.000 em gastos de ração, a alimentação custou R$ 4 por kg de ganho. Compare peso vivo e rendimento de carcaça separadamente ao testar um preço em arrobas.",
    target: "ferramentas/calculo/custo-arroba/",
    label: "Calcular o custo por arroba de carcaça",
    extra: [
      "ferramentas/calculo/lucro-bovinos/",
      "Estimar o lucro do lote e o preço de equilíbrio",
    ],
  },

  "bolsas-de-valores/indice-dow-jones/": {
    heading: "Quanto vale uma alta de 500 pontos no Dow Jones?",
    example:
      "Se o índice passar de 40.000 para 40.500 pontos, a alta é de 1,25%. Partindo de 50.000, os mesmos 500 pontos representam 1%. Para comparar com o S&P 500, use as mesmas datas de fechamento e compare percentuais. Uma série de preços não inclui dividendos reinvestidos.",
    target: "bolsas-de-valores/indice-sp-500/",
    label: "Comparar com o índice S&P 500",
    description:
      "Compare Dow Jones e Nasdaq no mesmo período. Veja quanto o DJIA variou em pontos e em %, confira a maior queda entre fechamentos e baixe o histórico em CSV.",
  },
  "ferramentas/calculo/producao-leiteira/": {
    extra: [
      "ferramentas/calculo/custo-silagem/",
      "Estimar o custo da silagem após perdas",
    ],
    heading: "Quanto uma queda de R$ 0,10 por litro muda no mês?",
    example:
      "Com 20 vacas produzindo 15 litros por dia durante 30 dias, são 9.000 litros. Se todo o leite for vendido, a queda reduz a receita em R$ 900. Para descobrir se o preço cobre os gastos, divida os custos do mesmo mês pelos litros vendidos. Desconte o leite descartado ao estimar a receita.",
    target: "ferramentas/custo-de-racao/",
    label: "Calcular o gasto com ração por animal",
  },
  "ferramentas/calculo/lucro-bovinos/": {
    heading: "Qual é o preço mínimo de venda por cabeça?",
    example:
      "Se a compra custou R$ 2.400 por animal e o lote de 30 consumiu R$ 18 mil em despesas, cada cabeça precisa cobrir mais R$ 600. Vendendo todas, o ponto de equilíbrio é R$ 3.000 por cabeça. Se a proposta vier em arrobas, confira o rendimento de carcaça antes de comparar.",
    target: "ferramentas/calculo/custo-arroba/",
    label: "Converter custos do boi em reais por arroba",
  },
  "ferramentas/calculo/produtividade-graos/": {
    heading: "Como comparar talhões de tamanhos diferentes?",
    example:
      "Um talhão de 10 ha com 60 sc/ha rende 600 sacas. Outro de 30 ha com 80 sc/ha rende 2.400. A média da fazenda é 3.000 ÷ 40 = 75 sc/ha. A média simples de 70 daria o mesmo peso a áreas diferentes. Use sacas do mesmo peso e a produção líquida.",
    target: "ferramentas/calculo/lucro-hectare/",
    label: "Calcular a margem da safra por hectare",
  },
  "ferramentas/calculo/custo-arroba/": {
    heading: "Como o rendimento de carcaça muda o custo da arroba?",
    example:
      "Com 500 kg de peso vivo e rendimento de 54%, a carcaça tem 270 kg, ou 18 arrobas de 15 kg. Um custo de R$ 3.600 equivale a R$ 200/@. A 50% de rendimento, o mesmo gasto sobe para R$ 216/@. Faça a conta antes de comparar propostas do frigorífico.",
    target: "ferramentas/calculo/lucro-bovinos/",
    label: "Estimar o lucro por cabeça e por lote",
  },
  "en/stock-exchanges/taiwan/": {
    heading: "What time does the Taiwan market open in New York?",
    example:
      "The regular 9:00 a.m. to 1:30 p.m. Taipei session runs from 8:00 p.m. to 12:30 a.m. EST or 9:00 p.m. to 1:30 a.m. EDT. A Monday session in Taipei starts on Sunday evening in New York. Check the exchange calendar for holidays before comparing trading days.",
    target: "en/stock-exchanges/tokyo/",
    label: "Check Tokyo Stock Exchange hours",
    description:
      "Check when the TWSE opens and closes in Eastern Time during EST and EDT, including the previous-day start for US investors.",
  },
  "en/dairy-production-calculator/": {
    extra: [
      "en/milk-feed-breakeven-calculator/",
      "Check the milk yield needed to cover feed",
    ],
    heading: "How much does a gallon of milk cost to produce?",
    example:
      "If the herd produces 10,000 liters for $4,000, each liter costs $0.40. Multiply by 3.7854 for about $1.51 per US gallon. Divide a price per gallon by the same factor before entering it as a price per liter. A price per hundredweight requires a weight measurement.",
    target: "en/farm-diesel-cost-calculator/",
    label: "Estimate fuel expenses for your dairy",
    description:
      "Estimate milk yield, revenue and cost per liter using your herd and expenses. Convert US gallons to liters and test changes in milk price.",
    conversion: ["US gallons", "liters", 3.785411784],
  },
  "en/profit-per-hectare-calculator/": {
    extra: [
      "en/grain-yield-calculator/",
      "Check grain yield before estimating revenue",
    ],
    heading: "How do I calculate profit per acre?",
    example:
      "Subtract $48,000 in costs from $60,000 in crop sales and divide by 80 harvested acres. That gives $150 per acre. For the main calculation, convert the area to hectares first. Keep the dollar totals unchanged.",
    target: "en/land-area-converter-calculator/",
    label: "Convert field area in both directions",
    description:
      "Find net crop income per hectare from harvest revenue and total costs. Convert the result to USD per acre to compare fields of different sizes.",
    conversion: ["Profit per hectare ($)", "USD per acre", 0.40468564224],
  },
  "en/cattle-profit-calculator/": {
    extra: [
      "en/cattle-carcass-cost-calculator/",
      "Calculate carcass cost per pound",
    ],
    heading: "What sale price covers the cost of each steer?",
    example:
      "For 25 steers bought at $1,200 each, $7,500 in feeding and other expenses adds $300 per head. Selling all 25 at $1,550 leaves $50 per head, or $1,250 total. If fewer animals reach sale, spread total costs over the survivors.",
    target: "en/livestock-loss-calculator/",
    label: "Check how losses affect cost per survivor",
    description:
      "Estimate profit per head, whole-herd profit and the break-even sale price. See how lower sale prices and higher operating costs affect the result.",
  },
  "ferramentas/calculo/lucro-hectare/": {
    extra: [
      "ferramentas/calculo/plantio-hectare/",
      "Detalhar o custo de plantio por hectare",
    ],
    heading: "Quantas sacas por hectare pagam a safra?",
    example:
      "Com custo de R$ 4.800/ha e preço líquido de R$ 120 por saca, são necessárias 40 sc/ha. Se a lavoura entregar 46 sc/ha, sobram R$ 720/ha após os custos informados. Use o preço já descontado do frete apenas se o transporte não entrou nas despesas.",
    target: "ferramentas/calculo/produtividade-graos/",
    label: "Converter a colheita em sacas por hectare",
  },
  "en/land-area-converter-calculator/": {
    heading: "How many hectares are in 40 acres?",
    example:
      "A 40-acre field covers about 16.19 hectares. Multiply acres by 0.404686 to estimate hectares, or multiply hectares by 2.47105 to get acres. For rent quoted at $200 per acre, budget $8,000 for the field. Applying the acre rate to 16.19 would understate the bill.",
    target: "en/profit-per-hectare-calculator/",
    label: "Estimate net income for that field",
    description:
      "Convert hectares to acres, acres to hectares or square meters. Check a 40-acre field example and use the area in a farm budget.",
  },
  "en/indicators/us-cpi/": {
    heading: "How do you calculate 12-month inflation from CPI?",
    example:
      "Divide the latest index level by the level 12 months earlier, subtract one and multiply by 100. A move from 300 to 309 means 3% inflation, not 9%. CPIAUCSL is seasonally adjusted. Published annual headlines may use unadjusted data, so check the series before comparing.",
    target: "en/glossary/consumer-price-index/",
    label: "Explore what the CPI basket measures",
    description:
      "Read the monthly US CPI-U series and calculate inflation over one month or a year using index levels from the same series.",
  },
  "ferramentas/calculo/consorcio/": {
    heading: "Quanto custa uma carta de R$ 50 mil em 60 meses?",
    example:
      "Com administração total de 15% e reserva de 2%, a soma chega a R$ 58.500, ou R$ 975 por mês sem seguro. Um seguro mensal de R$ 25 eleva o desembolso para R$ 60 mil. Confira no contrato os reajustes e as regras de devolução da reserva antes de comparar com um financiamento.",
    target: "ferramentas/juros-compostos/",
    label: "Simular aportes mensais para juntar o valor da carta",
  },
  "en/farm-diesel-cost-calculator/": {
    heading: "How much diesel does a tractor use per acre?",
    example:
      "At 5 US gallons per hour for 8 hours, a tractor burns 40 gallons. Across 80 acres that is 0.5 gallon per acre, or $2 per acre at $4 per gallon. Divide the gallon price by 3.7854 to enter dollars per liter.",
    target: "en/land-area-converter-calculator/",
    label: "Convert acres to hectares for the area field",
    description:
      "Estimate tractor fuel costs from operating hours and diesel use. Convert gallons per hour to liters per hour and compare fuel cost per acre.",
    conversion: ["US gallons per hour", "L/hr", 3.785411784],
  },
  "en/silage-cost-calculator/": {
    heading: "What does silage shrink cost per ton?",
    example:
      "With 100 metric tons harvested and 10% shrink, only 90 metric tons remain. At $4,500 total cost, that raises cost from $45 to $50 per usable metric ton. Compare feeds on the same moisture basis. Fresh weight and dry matter are different measures.",
    target: "en/farm-diesel-cost-calculator/",
    label: "Estimate harvest fuel costs",
    description:
      "Estimate usable silage after storage losses and convert cost per metric ton to dollars per US short ton.",
    conversion: ["Cost per metric ton ($)", "USD per US short ton", 0.90718474],
  },
  "ferramentas/calculo/tesouro-direto/": {
    heading: "Quanto rendem R$ 10 mil a 10% em um ano?",
    example:
      "No exemplo de 365 dias do simulador, o ganho bruto é R$ 1.000. Para obter o ganho líquido, desconte o imposto estimado e os custos do ganho bruto. O saldo final inclui também os R$ 10 mil iniciais. Se vender antes do vencimento, o preço de mercado pode mudar o resultado.",
    target: "glossario/tesouro-prefixado/",
    label: "Entender o preço do Tesouro Prefixado",
  },
  "en/livestock-loss-calculator/": {
    heading: "How does a 5% mortality rate affect cost per head?",
    example:
      "Starting with 100 animals and losing five leaves 95 to sell. A fixed batch cost of $6,000 rises from $60 per animal to $63.16 per survivor. Use a single cohort and exclude animals transferred or sold when counting deaths.",
    target: "en/cattle-profit-calculator/",
    label: "Estimate profit on cattle sold",
    description:
      "Estimate livestock mortality, animals remaining and cost per surviving head. Compare the same batch budget before and after losses.",
  },
  "en/indicators/cdi/": {
    heading: "What does 100% of CDI mean?",
    example:
      "It means tracking the benchmark over the holding period. If the benchmark accumulated 2% over that period, a BRL 1,000 balance tracking it would gain BRL 20 before costs and taxes. An annualized observation alone cannot tell you that period return or the dollar value.",
    target: "en/indicators/selic/",
    label: "Compare Brazil’s Selic target",
    description:
      "Read Brazil’s annualized CDI series, compare it with the Selic target and understand what 100% of CDI means for a BRL investment.",
  },
  "indicadores/selic/": {
    heading: "Quanto representa uma mudança de 0,25 ponto na Selic?",
    example:
      "Uma meta que passe de 10% para 10,25% ao ano sobe 0,25 ponto percentual, ou 25 pontos-base. Para comparar duas reuniões, subtraia as metas. Para medir o rendimento de uma aplicação, consulte o índice contratado e o período em que o dinheiro ficou aplicado.",
    target: "indicadores/cdi/",
    label: "Consultar o histórico do CDI anualizado",
    description:
      "Consulte o histórico da meta Selic, entenda mudanças em pontos percentuais e compare a taxa básica com o CDI anualizado.",
  },
  "en/indicators/fed-funds/": {
    heading: "Why can the monthly average differ from the latest rate?",
    example:
      "A policy change late in a month affects only part of that month’s average. In a simplified 30-day example, 20 days at 4% and 10 at 4.3% average 4.1%. Use the daily effective rate for a specific date and the target range for a policy decision.",
    target: "en/glossary/federal-funds-target-range/",
    label: "Understand the FOMC target range",
    description:
      "Compare monthly FEDFUNDS averages with the FOMC target range. Learn how to measure rate changes in basis points.",
  },
};
