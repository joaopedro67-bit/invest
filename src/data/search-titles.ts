const titles: Record<string, string> = {
  "": "Calculadoras financeiras grátis para seu dia a dia",
  "en/": "Free Calculators for Money, Work and Everyday Costs",
  "ferramentas/calculo/salario-liquido/":
    "Salário líquido: calcule quanto cai na conta",
  "en/take-home-pay-calculator/":
    "Brazil Take-Home Pay Calculator: Pay After Deductions",
  "ferramentas/calculo/ltv/":
    "Calculadora de LTV: quanto do imóvel você financia?",
  "en/loan-to-value-calculator/":
    "Loan-to-Value Calculator: Find Your LTV and Equity",
  "ferramentas/calculo/producao-leiteira/":
    "Produção leiteira: calcule receita e custo por litro",
  "ferramentas/calculo/consorcio/":
    "Simulador de consórcio: estime parcelas e custo total",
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
