const titles: Record<string, string> = {
  "en/cash-conversion-cycle-calculator/":
    "Cash Conversion Cycle Calculator: DIO + DSO − DPO",
  "en/electricity-cost-calculator/":
    "Appliance Electricity Cost Calculator: Watts to kWh",
  "en/led-savings-calculator/":
    "LED Savings Calculator: Compare Bulb Wattage and Cost",
  "en/solar-payback-calculator/":
    "Solar Payback Calculator With Remaining Utility Bills",
  "en/grain-yield-calculator/":
    "Grain Yield Calculator and Corn Yield by Kernel Count",
  "en/mortgage-calculator/":
    "Mortgage Payment Calculator With Points Break-Even",
  "en/overtime-pay-calculator/":
    "Overtime Pay Calculator for One or Two Hourly Rates",
  "ferramentas/calculo/ciclo-caixa/":
    "Ciclo de caixa e antecipação de recebíveis por parcela",
  "ferramentas/calculo/emprestimo-pessoal/":
    "Empréstimo pessoal: simule parcelas e estime o CET anual",
  "ferramentas/calculo/financiamento-veiculos/":
    "Financiamento de veículos e estimativa de IPVA RS 2027",
  "ferramentas/calculo/aluguel-ou-compra/":
    "Alugar ou comprar? Simule o reajuste do aluguel e compare",
  "ferramentas/calculo/bruto-para-liquido-alvo/":
    "Salário bruto para receber o líquido desejado: simulador",
  "ferramentas/calculo/preco-embalagens/":
    "Qual embalagem compensa? Compare o preço por kg",
  "en/gross-up-calculator/": "Gross-Up Calculator: Find Gross Pay From Net Pay",
  "en/hourly-to-annual-calculator/":
    "Hourly to Annual Salary Calculator With Paid Weeks",
  "en/debt-to-income-calculator/":
    "Debt-to-Income Calculator Before and After a New Loan",
  "en/fertilizer-bags-calculator/":
    "Fertilizer Bags per Acre and Cost per Pound of Nitrogen",
  "en/irrigation-runtime-calculator/":
    "Irrigation Runtime Calculator: Gallons, GPM and Rainfall",
  "en/grocery-pack-value-calculator/":
    "Grocery Unit Price Calculator: Compare Cost per Ounce",
  "en/freelance-hourly-rate-calculator/":
    "Freelance Hourly Rate Calculator With Nonbillable Time",
  "en/grain-bin-volume-calculator/":
    "Round Grain Bin Volume Calculator by Diameter and Depth",
  "en/inventory-turnover-calculator/":
    "Inventory Turnover Calculator: Turns and Days on Hand",
  "en/annual-car-cost-calculator/":
    "Annual Car Cost Calculator: Running Costs per Mile",
  "en/propane-tank-duration-calculator/":
    "Propane Tank Duration Calculator by Pounds and Hours",
  "en/roth-ira-calculator/":
    "Roth IRA Growth Calculator With Annual Contributions",
  "en/tax-set-aside-calculator/":
    "Tax Set-Aside Calculator: Monthly Savings for a Tax Bill",
  "ferramentas/calculo/comissao-vendas/":
    "Comissão de vendas e taxa de maquininha: quanto cobrar?",
  "ferramentas/calculo/area-por-orcamento/":
    "Orçamento de obra: área, concreto para laje e blocos",
  "ferramentas/calculo/importacao/":
    "Imposto de importação com frete e ICMS | Remessa Conforme",
  "ferramentas/calculo/ferias/":
    "Calculadora de férias com 1/3: simule 10, 20 ou 30 dias",
  "ferramentas/calculo/energia-eletrica/":
    "Consumo de energia por aparelho: calcule kWh e custo mensal",
  "ferramentas/calculo/custo-anual-carro/":
    "Quanto custa manter um carro? Seguro, IPVA e custo por km",
  "ferramentas/calculo/custos-compra-imovel/":
    "Compra de imóvel: quanto falta pagar na assinatura?",
  "ferramentas/calculo/hora-freelancer/":
    "Quanto cobrar por hora como freelancer? Calcule sua tarifa",
  "ferramentas/reserva-de-emergencia/":
    "Reserva de emergência: quanto guardar por mês?",
  "ferramentas/calculo/taxa-marketplace/":
    "Taxas de marketplace: calcule quanto sobra por venda",
  "ferramentas/calculo/vazamento-agua/":
    "Vazamento de água: calcule litros perdidos e custo mensal",
  "ferramentas/calculo/sac-price/":
    "SAC ou Price? Compare primeira parcela e juros totais",
  "ferramentas/calculo/latas-tinta/":
    "Quantas latas de tinta comprar para duas demãos?",
  "en/cash-to-close-calculator/":
    "Cash to Close Calculator: Subtract Your Earnest Money",
  "en/emergency-fund-calculator/":
    "Emergency Fund Calculator: Target and Monthly Savings",
  "en/mortgage-refinance-calculator/":
    "Mortgage Refinance Break-Even Calculator with Closing Costs",
  "en/trade-in-equity-calculator/":
    "Negative Equity Trade-In Calculator: Offer vs. Payoff",
  "en/shift-differential-calculator/":
    "Night Shift Differential Calculator: Extra and Total Pay",
  "en/split-expenses-calculator/":
    "Split Expenses Calculator: Divide a Bill to the Cent",
  "en/home-loan-amortization-calculator/":
    "Home Loan Amortization: Fixed Payment vs. Fixed Principal",
  "en/marketplace-fees-calculator/":
    "Marketplace Fee Calculator: Net Payout After Shipping",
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
  "indicadores/ipca/":
    "IPCA mensal e acumulado em 12 meses: gráfico e histórico",
  "en/indicators/us-cpi/":
    "US CPI-U Chart and 12-Month Change, Seasonally Adjusted",
  "en/indicators/us-unemployment/":
    "US Unemployment Rate: Monthly Chart and CSV",
  "indicadores/cdi/": "Taxa CDI anualizada: consulte o histórico por período",
  "en/indicators/selic/": "Brazil Selic Target Rate: History and Chart",
  "en/": "Free Calculators for Money, Work and Everyday Costs",
  "ferramentas/calculo/salario-liquido/":
    "Calculadora de salário líquido: INSS, IRRF e descontos",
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
  if (path === "") return "Simula e Poupa | Calculadoras e Simuladores Grátis";
  const brand = " | Simula e Poupa";
  const subject =
    titles[path] ?? original.trim().replace(/ \| Simula e Poupa$/, "");
  const branded = subject + brand;
  return branded.length <= 62 ? branded : subject;
}
