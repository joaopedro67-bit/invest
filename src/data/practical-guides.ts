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
  "ferramentas/calculo/duracao-estoque-racao/": {
    heading: "Como contar sacas abertas de pesos diferentes?",
    example:
      "Se restam oito sacas de 40 kg e mais 10 kg soltos, informe 8,25 sacas de 40 kg. São 330 kg. Com 15 animais consumindo 2 kg por dia cada, o estoque dura 11 dias. Se a entrega passar para o dia 13, faltam 60 kg para cobrir os 13 dias completos.",
    target: "ferramentas/custo-de-racao/",
    label: "Simular o custo da ração do lote",
  },
  "ferramentas/calculo/custo-silagem/": {
    heading: "Por que uma perda de 20% aumenta o custo por tonelada em 25%?",
    example:
      "Com 100 t de massa verde e custo total de R$ 12.000, cada tonelada colhida custa R$ 120. Se 20 t se perdem, as 80 t restantes absorvem a despesa inteira. O custo sobe para R$ 150 por tonelada útil. Se você já pesou a silagem após as perdas, evite descontá-las de novo.",
    target: "ferramentas/calculo/duracao-estoque-racao/",
    label: "Estimar quantos dias o estoque cobre",
  },
  "ferramentas/calculo/mudanca-cidade/": {
    heading: "Quanto separar antes da mudança?",
    example:
      "Um frete de R$ 1.400, instalação de R$ 350 e hospedagem de R$ 750 somam R$ 2.500. Com R$ 500 de reserva, a meta é R$ 3.000. Se você já tem R$ 900 e faltam seis meses, precisa separar R$ 350 por mês, sem contar rendimentos. Planeje o aluguel recorrente no orçamento mensal.",
    target: "ferramentas/meta-financeira/",
    label: "Calcular a economia mensal para a mudança",
  },
  "ferramentas/parcela-ou-a-vista/": {
    heading: "O desconto é de 10% ou o parcelamento custa 11,11% a mais?",
    example:
      "Uma compra de 12 parcelas de R$ 100 totaliza R$ 1.200. À vista por R$ 1.080, você economiza R$ 120, ou 10% do total parcelado. Já os R$ 120 divididos pelo preço à vista representam 11,11%. Essa diferença não é uma taxa mensal de juros.",
    target: "ferramentas/juros-compostos/",
    label: "Simular separadamente o rendimento de uma reserva",
  },
  "ferramentas/calculo/agua-animais/": {
    heading: "Como usar a leitura do hidrômetro do bebedouro?",
    example:
      "Se um medidor exclusivo registra 3.600 litros em dois dias para 40 animais, a média é de 45 litros por cabeça ao dia. Nesse exemplo, sete dias representam 12.600 litros. Desconte usos de limpeza e verifique vazamentos. Repita a medição quando mudar o clima ou a composição do lote.",
    target: "ferramentas/planejamento/criacao-e-engorda/",
    label: "Planejar o ciclo de criação e engorda",
  },
  "ferramentas/calculo/diesel-rural/": {
    heading: "Como comparar duas operações em áreas diferentes?",
    example:
      "Um trator que consome 12 L/h em 5 horas usa 60 L. Em 15 ha, são 4 L/ha. A R$ 6 por litro, a operação custa R$ 24/ha em combustível. Compare com outra passada usando a área realmente trabalhada em cada uma.",
    target: "ferramentas/calculo/maquinas-agricolas/",
    label: "Incluir outros custos da máquina agrícola",
  },
  "ferramentas/calculo/margem-lucro/": {
    heading: "Qual a diferença entre margem e markup?",
    example:
      "Com custo de R$ 100, receita líquida de R$ 125 e nenhuma outra despesa, sobram R$ 25. A margem divide o lucro pela receita (25 ÷ 125 = 20%). O markup percentual usa o custo (25 ÷ 100 = 25%). Inclua outras despesas na simulação para ver quanto resta.",
    target: "ferramentas/calculo/preco-venda/",
    label: "Calcular o preço de venda para a margem desejada",
  },
  "en/feed-inventory-calculator/": {
    description:
      "Enter full or partial bags, bag weight in kg and daily intake per animal. Check how many days of feed are left and how much you need before delivery.",
    heading: "Will your feed last through a delivery delay?",
    example:
      "With 12 bags at 25 kg each, you have 300 kg on hand. If 20 animals eat 1.5 kg each per day, the feed lasts 10 days. Change the delivery interval to 12 days and the shortfall is 60 kg. If you can only buy full bags, three bags cover the gap with 15 kg left.",
    target: "en/feed-cost-and-conversion-calculator/",
    label: "Compare feed costs and feed conversion",
  },
  "ferramentas/meta-financeira/": {
    heading: "Como juntar R$ 10 mil em 12 meses?",
    example:
      "Com R$ 1.600 já guardados, faltam R$ 8.400. Divida por 12 para chegar a R$ 700 mensais. Se o orçamento comporta apenas R$ 600, selecione o cálculo de prazo e informe esse aporte. A mesma meta leva 14 meses sem rendimentos.",
    target: "ferramentas/orcamento-mensal/",
    label: "Conferir se o aporte cabe no orçamento",
  },
  "ferramentas/quitacao-de-dividas/": {
    heading: "Como a amortização extra muda o segundo mês?",
    example:
      "Sobre R$ 5.000 a 2% ao mês, os primeiros juros são R$ 100. Uma parcela de R$ 500 deixa saldo de R$ 4.600. Com mais R$ 200, o saldo cai para R$ 4.400. No mês seguinte os juros passam de R$ 92 para R$ 88. Para liquidar hoje, solicite o valor atualizado ao credor.",
    target: "ferramentas/orcamento-mensal/",
    label: "Planejar o valor extra no orçamento mensal",
  },
  "ferramentas/calculo/comparador-renda-fixa/": {
    heading: "Como comparar um CDB e uma LCI em 365 dias?",
    example:
      "Simule R$ 10.000 por 365 dias. Selecione CDB no produto A e LCI no B, com taxas anuais ilustrativas de 12% e 10%. Compare os saldos líquidos e depois altere apenas a taxa do CDB até aproximar os resultados. Uma oferta de 95% do CDI não equivale a 95% ao ano.",
    target: "ferramentas/calculo/cdb-lci-lca/",
    label: "Simular uma aplicação individual em CDB, LCI ou LCA",
  },
  "ferramentas/calculo/custo-construcao/": {
    heading:
      "Separe os materiais vendidos em caixas do orçamento por metro quadrado",
    example:
      "Uma estimativa por metro quadrado ajuda a começar o orçamento. Para cotar o piso, use a área que será revestida, a reserva para cortes e a cobertura indicada na embalagem. Confira se esse custo já está contemplado na estimativa da obra antes de somá-lo.",
    target: "ferramentas/calculo/caixas-piso/",
    label: "Comparar quantas caixas de piso comprar para dois cômodos",
  },
  "en/construction-cost-calculator/": {
    heading:
      "Estimate separately priced materials before adding them to your budget",
    example:
      "A project estimate based on square feet is useful for a first budget. For a flooring quote, measure only the areas to be covered and use the coverage printed on the box. Check whether the base estimate already includes flooring before adding the material quote.",
    target: "en/flooring-boxes-calculator/",
    label: "Compare flooring boxes for two rooms",
  },

  "ferramentas/calculo/custo-viagem/": {
    heading: "Como somar gasolina e pedágio na ida e volta?",
    example:
      "Em uma viagem de 240 km por trecho, informe 480 km de distância total. Se o carro faz 12 km/L e o litro custa R$ 6, o combustível sai por R$ 240. Some R$ 60 de pedágio dos dois sentidos e divida por três pessoas: R$ 100 por viajante. A ferramenta usa o total de pedágio que você informar e não consulta praças por rota.",
    target: "ferramentas/calculo/consumo-combustivel/",
    label: "Calcular o gasto de combustível em um trecho",
    extra: [
      "ferramentas/calculo/divisao-despesas/",
      "Dividir uma despesa em partes iguais",
    ],
  },
  "ferramentas/calculo/reajuste-salarial/": {
    heading: "Quanto um aumento muda meu salário bruto e meu poder de compra?",
    example:
      "Um reajuste de 6% sobre R$ 3.000 acrescenta R$ 180 ao mês. Se a inflação no mesmo período foi de 4%, o ganho real é cerca de 1,92%, pois 1,06 dividido por 1,04 é aproximadamente 1,0192. Informe o percentual do seu acordo ou o percentual que quer simular.",
    target: "ferramentas/calculo/salario-liquido/",
    label: "Estimar quanto sobra após os descontos do salário",
  },
  "ferramentas/calculo/arrendamento-rural/": {
    heading: "Que parte da colheita paga o arrendamento?",
    example:
      "Com aluguel equivalente a 10 sacas por hectare e preço de R$ 120 por saca, o custo é de R$ 1.200 por hectare na safra. Se a colheita esperada for de 50 sacas por hectare, o aluguel equivale a 20% da produção. Inclua o arrendamento entre as despesas antes de estimar o lucro. Use o preço e a referência de safra do seu contrato para simular.",
    target: "ferramentas/calculo/lucro-hectare/",
    label: "Estimar o lucro da safra com o arrendamento nos custos",
    extra: [
      "ferramentas/calculo/produtividade-graos/",
      "Calcular sacas colhidas por hectare",
    ],
  },
  "ferramentas/calculo/divisao-despesas/": {
    heading: "Como dividir R$ 100 entre três pessoas sem sobrar centavos?",
    example:
      "Duas pessoas pagam R$ 33,33 e uma paga R$ 33,34. O centavo extra fica com uma única pessoa para a soma fechar em R$ 100. Esta ferramenta divide um total em partes iguais. Para uma viagem, some primeiro combustível, pedágio e demais gastos compartilhados.",
    target: "ferramentas/calculo/custo-viagem/",
    label: "Calcular quanto custa a viagem por pessoa",
  },
  "en/trip-cost-calculator/": {
    heading: "How do I use miles and MPG for a US road trip?",
    example:
      "For a 300-mile round trip at 25 US mpg and $3.50 per US gallon, fuel costs $42. To reproduce it in the form, convert to about 482.8 km, 10.63 km/L and $0.925/L. Add manually estimated round-trip tolls and shared expenses before splitting the total.",
    target: "en/split-expenses-calculator/",
    label: "Split another shared expense evenly",
    description:
      "Estimate total road trip costs and the amount per traveler. Add fuel, tolls, lodging and other shared costs, with a worked US miles and MPG example.",
  },
  "en/savings-calculator/": {
    heading: "How much per month gets me to my savings goal?",
    example:
      "For a $2,400 goal, a $600 starting balance and 12 months to save, set aside $150 per month. If you can set aside $100 instead, allow 18 months. The estimate assumes no interest and uses the remaining amount, so there is no need to guess a return for a short-term purchase.",
    target: "en/emergency-fund-calculator/",
    label: "Estimate a separate emergency fund target",
  },
  "ferramentas/calculo/caixas-piso/": {
    heading: "Quantas caixas de piso preciso comprar para dois cômodos?",
    example:
      "Dois ambientes de 12 e 5 m², com 10% de reserva e caixas de 2,2 m², pedem 9 caixas se o mesmo modelo e lote puderem ser compartilhados. Comprando para cada ambiente separadamente, são 6 caixas para o primeiro e 3 para o segundo. Para ver quando o arredondamento muda a compra, teste dois espaços de 5 m², sem reserva, com caixas de 2 m²: 5 caixas juntas ou 6 separadas.",
    target: "ferramentas/calculo/custo-construcao/",
    label: "Planejar o orçamento completo da obra",
    description:
      "Calcule quantas caixas de piso comprar para dois cômodos, incluindo reserva para cortes. Compare custo da compra conjunta com caixas separadas.",
  },
  "en/flooring-boxes-calculator/": {
    heading: "Can buying flooring for two rooms together save a box?",
    example:
      "Two rooms measuring 105 sq ft each need 210 sq ft before waste. With 10% extra and 25 sq ft per box, buy 10 boxes together or 5 boxes per room. At 100 sq ft per room, zero waste and 24 sq ft per box, the result is 9 boxes together versus 10 separately. Pool leftovers only when both rooms use compatible flooring from the same product lot.",
    target: "en/construction-cost-calculator/",
    label: "Estimate the rest of the construction budget",
    description:
      "Compare flooring boxes and cost for two rooms together or separately. Enter square feet, waste allowance, box coverage and price per box.",
  },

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
    heading: "Quanto custa uma carta de R$ 150 mil em 60 meses?",
    example:
      "Com administração total de 15% e reserva de 2%, a soma chega a R$ 175.500, ou R$ 2.925 por mês sem seguro. Um seguro mensal de R$ 25 eleva o desembolso para R$ 177.000. Confira no contrato os reajustes e as regras de devolução da reserva antes de comparar com um financiamento.",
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
