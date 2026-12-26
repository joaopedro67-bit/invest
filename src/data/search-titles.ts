const titles: Record<string, string> = {
  "en/stock-exchanges/index-dow-jones/":
    "Dow Jones vs. Nasdaq: Monthly Chart and Historical Data",
  "ferramentas/calculo/lucro-bovinos/":
    "Lucro por cabeça de gado: calcule o preço de equilíbrio",
  "ferramentas/calculo/custo-arroba/":
    "Custo da arroba do boi: calcule pelo peso vivo",
  "ferramentas/calculo/lucro-hectare/":
    "Lucro por hectare: calcule custo e resultado da safra",
  "en/cattle-profit-calculator/":
    "Cattle Profit Calculator: Break-Even Price per Head",
  "en/dairy-production-calculator/":
    "Dairy Profit Calculator: Milk Cost and Margin per Liter",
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
    "Simulador Tesouro Prefixado: quanto rende líquido?",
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
    "Calculadora de leite: custo e margem por litro",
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
