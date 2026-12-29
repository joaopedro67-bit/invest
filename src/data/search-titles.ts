const titles: Record<string, string> = {
  "ferramentas/calculo/custo-producao-unitario/":
    "Custo de produção unitário: calcule o custo por peça",
  "ferramentas/calculo/maquinas-agricolas/":
    "Quanto custa a hora do trator? Calcule a hora-máquina",
  "ferramentas/calculo/mei/":
    "Calculadora DAS MEI 2026 e contribuição do INSS em 2027",
  "ferramentas/calculo/transporte-producao/":
    "Frete agrícola: calcule viagens e custo por tonelada",
  "en/rent-vs-buy-calculator/":
    "Rent vs. Buy Calculator: Cash Purchase vs. Renting",
  "ferramentas/calculo/funcionario-clt/":
    "Custo mensal de um funcionário CLT com encargos",
  "ferramentas/calculo/horas-extras/":
    "Calculadora de horas extras 50% e 100% com divisor mensal",
  "ferramentas/calculo/preco-venda/":
    "Preço de venda com margem de lucro e taxas | Calculadora",
  "ferramentas/calculo/feno-materia-seca/":
    "Custo do feno por kg de matéria seca | Calculadora",
  "en/hay-dry-matter-cost-calculator/":
    "Hay Cost Calculator per Ton of Dry Matter and per Pound",
  "ferramentas/calculo/secagem-graos/":
    "Secagem de grãos: calcule peso final e perda de água",
  "en/grain-shrink-calculator/":
    "Grain Shrink Calculator: Weight After Moisture Loss",
  "ferramentas/calculo/tempo-irrigacao/":
    "Tempo de irrigação por vazão, lâmina e área em hectares",
  "en/water-leak-cost-calculator/":
    "Water Leak Cost Calculator: Gallons and Monthly Cost",
  "ferramentas/calculo/equilibrio-rural/":
    "Ponto de equilíbrio rural: quantas sacas por hectare?",
  "en/crop-transport-cost-calculator/":
    "Grain Hauling Cost Calculator per Bushel and Metric Ton",
  "ferramentas/calculo/consumo-combustivel/":
    "Combustível por km: calcule o gasto em reais e litros",
  "en/pasture-stocking-rate-calculator/":
    "Pasture Stocking Rate Calculator: Acres per Cow and AU/ha",
  "en/seed-bags-calculator/":
    "Seed Bags per Acre Calculator with Germination Rate",
  "ferramentas/calculo/capacidade-silo/":
    "Capacidade de silo cilíndrico em toneladas e m³",
  "ferramentas/calculo/duracao-estoque-racao/":
    "Quanto tempo dura o estoque de ração do lote?",
  "ferramentas/calculo/custo-silagem/":
    "Custo da silagem por tonelada após perdas | Calculadora",
  "ferramentas/calculo/mudanca-cidade/":
    "Quanto custa mudar de cidade? Calcule o orçamento",
  "ferramentas/parcela-ou-a-vista/":
    "À vista ou parcelado? Compare desconto e parcelas",
  "ferramentas/calculo/agua-animais/":
    "Consumo de água do gado por dia e por lote | Calculadora",
  "ferramentas/calculo/diesel-rural/":
    "Diesel do trator por hectare: calcule litros e custo",
  "ferramentas/calculo/margem-lucro/":
    "Calculadora de margem de lucro: compare com markup",
  "en/feed-inventory-calculator/":
    "Feed Inventory Calculator: Days Left and Feed Shortfall",
  "ferramentas/meta-financeira/":
    "Quanto guardar por mês? Calculadora de meta financeira",
  "ferramentas/quitacao-de-dividas/":
    "Quitação antecipada: simule prazo e juros da dívida",
  "ferramentas/calculo/comparador-renda-fixa/":
    "CDB ou LCI? Compare o saldo líquido no mesmo prazo",
  "en/flooring-boxes-calculator/":
    "Flooring Box Calculator: Two Rooms, Waste and Cost",
  "ferramentas/calculo/caixas-piso/":
    "Calculadora de piso: caixas para dois cômodos e custo",
  "en/401k-calculator/":
    "401(k) Calculator: Employer Match and Projected Balance",
  "en/savings-calculator/":
    "Savings Goal Calculator: Monthly Savings or Time to Goal",
  "en/trip-cost-calculator/":
    "Road Trip Cost Calculator: Fuel, Tolls and Cost per Person",
  "ferramentas/calculo/divisao-despesas/":
    "Calculadora para dividir despesas igualmente",
  "ferramentas/calculo/arrendamento-rural/":
    "Calculadora de arrendamento rural em sacas por hectare",
  "ferramentas/calculo/reajuste-salarial/":
    "Calculadora de aumento salarial: percentual e novo bruto",
  "ferramentas/calculo/custo-viagem/":
    "Calculadora de viagem: combustível, pedágio e divisão",
  "ferramentas/custo-de-racao/":
    "Custo de ração na engorda: por animal e kg de ganho",
  "ferramentas/calculo/produtividade-graos/":
    "Calculadora de produtividade: sacas por hectare",
  "ferramentas/calculo/plantio-hectare/":
    "Custo de plantio por hectare: calculadora da safra",
  "en/stock-exchanges/index-dow-jones/":
    "Dow Jones vs. Nasdaq: Monthly Chart and Historical Data",
  "ferramentas/calculo/lucro-bovinos/":
    "Calculadora de lucro de bovinos por cabeça e lote",
  "ferramentas/calculo/custo-arroba/":
    "Calculadora de custo da arroba de carcaça",
  "ferramentas/calculo/lucro-hectare/":
    "Calculadora de lucro por hectare da safra",
  "en/cattle-profit-calculator/":
    "Cattle Profit Calculator: Profit and Break-Even per Head",
  "en/dairy-production-calculator/":
    "Dairy Production Calculator: Milk Yield and Cost per Liter",
  "bolsas-de-valores/indice-dow-jones/":
    "Dow Jones: gráfico histórico e comparação com Nasdaq",
  "en/stock-exchanges/taiwan/":
    "Taiwan Stock Exchange Hours in Taipei and New York",
  "en/profit-per-hectare-calculator/":
    "Farm Profit per Acre and Hectare Calculator",
  "en/farm-diesel-cost-calculator/":
    "Farm Diesel Cost Calculator: Fuel Cost per Acre",
  "en/silage-cost-calculator/":
    "Silage Cost Calculator: Cost per Ton After Shrink",
  "ferramentas/calculo/tesouro-direto/":
    "Simulador Tesouro Direto: rendimento líquido do Prefixado",
  "en/indicators/cdi/": "Brazil CDI Rate History: Annualized CDI vs. Selic",
  "indicadores/selic/":
    "Taxa Selic histórica: meta do Copom e diferença em pontos",
  "en/indicators/fed-funds/":
    "Effective Federal Funds Rate History: Monthly Averages",
  "en/grain-yield-calculator/":
    "Grain Yield Calculator: Pounds per Acre and kg/ha",
  "indicadores/ipca/":
    "IPCA mensal e acumulado em 12 meses: gráfico e histórico",
  "en/indicators/us-cpi/":
    "US CPI-U Chart and 12-Month Change, Seasonally Adjusted",
  "en/indicators/us-unemployment/":
    "US Unemployment Rate: Monthly Chart and CSV",
  "indicadores/cdi/": "Taxa CDI anualizada: consulte o histórico por período",
  "en/indicators/selic/": "Brazil Selic Target Rate: History and Chart",
  "": "Calculadoras financeiras grátis para seu dia a dia",
  "en/": "Free Calculators for Money, Work and Everyday Costs",
  "ferramentas/calculo/salario-liquido/":
    "Salário líquido: calcule quanto cai na conta",
  "en/take-home-pay-calculator/":
    "Take-Home Pay Calculator: Net Pay After Deductions",
  "ferramentas/calculo/ltv/":
    "Calculadora de LTV: quanto do imóvel você financia?",
  "en/loan-to-value-calculator/":
    "Loan-to-Value Calculator: Find Your LTV and Equity",
  "ferramentas/calculo/producao-leiteira/":
    "Calculadora de produção leiteira e custo por litro",
  "ferramentas/calculo/consorcio/":
    "Simulador de consórcio: parcela, taxas e custo total",
  "academia-financeira/":
    "Academia Financeira: aprenda com exemplos e exercícios",
  "en/financial-academy/": "Financial Academy: Learn with Examples and Quizzes",
  "indicadores/": "Central Econômica: juros, inflação e calendário",
  "en/indicators/": "Economic Hub: Interest Rates, Inflation and Calendar",
  "bolsas-de-valores/": "Bolsas Mundiais: confira índices e horários",
  "en/stock-exchanges/": "Global Stock Exchanges: Indexes and Trading Hours",
  "planilhas/": "Planilhas Excel para finanças e agro com prévias",
  "en/spreadsheets/": "Excel Templates for Budgeting, Business and Farms",
};

export function searchTitle(path: string, original: string) {
  const brand = " | Simula e Poupa";
  const subject =
    titles[path] ?? original.trim().replace(/ \| Simula e Poupa$/, "");
  const branded = subject + brand;
  return branded.length <= 62 ? branded : subject;
}
