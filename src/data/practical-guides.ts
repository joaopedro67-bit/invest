type Guide = {
  pair?: [string, string, string, number, "*" | "/"];
  heading: string;
  example: string;
  extra?: [string, string];
  target: string;
  label: string;
  description?: string;
  conversion?: [string, string, number];
};
export const guides: Partial<Record<string, Guide>> = {
  "en/cash-conversion-cycle-calculator/": {
    heading: "What does a negative cash cycle mean?",
    example:
      "With 30 days of inventory, 15 days to collect and 50 days to pay suppliers, the cycle is −5 days. On average cash arrives five days before payment is due. This timing advantage does not establish profitability.",
    description:
      "Enter inventory, receivable and payable days to find your cash gap. Test faster collections and see when the operating cycle turns negative.",
    target: "en/inventory-turnover-calculator/",
    label: "Calculate inventory days from cost of goods sold",
  },
  "en/electricity-cost-calculator/": {
    heading: "Which watts should you enter for a cycling appliance?",
    example:
      "A 1,500 W heater running for 20 minutes each hour over a six-hour evening draws power for two hours. At $0.18 per kWh, that is 3 kWh or $0.54. Use two hours at full power, not six, if the heater draws nothing between cycles.",
    description:
      "Estimate electricity use and cost for multiple appliances. Enter watts, daily hours, billing days and your own rate per kilowatt-hour.",
    target: "en/led-savings-calculator/",
    label: "Compare old and new bulb wattage",
  },
  "en/led-savings-calculator/": {
    heading: "How long does a bulb upgrade take to pay back?",
    example:
      "Replacing 60 W with 10 W saves 0.05 kW while on. At four hours per day and $0.20 per kWh, that saves four cents daily. A $3 price difference takes 75 days to recover. Compare bulbs with similar lumen ratings.",
    description:
      "Compare the electricity cost of two bulbs at your rate. Turn the daily wattage difference into yearly savings and estimate replacement payback.",
    target: "en/electricity-cost-calculator/",
    label: "Estimate the cost of all bulbs in a room",
  },
  "en/solar-payback-calculator/": {
    heading: "Why keep a utility bill after installation?",
    example:
      "If a $150 monthly bill falls to $40, annual bill savings are $1,320. Deduct $120 for upkeep and a $12,000 system takes ten years to recover its cost. This simple estimate holds prices constant and ignores financing.",
    description:
      "Estimate simple solar payback from installation cost, remaining electric bills and annual maintenance. Check how fixed utility fees affect savings.",
    target: "en/electricity-cost-calculator/",
    label: "Estimate electricity use before sizing a system",
  },
  "ferramentas/calculo/bruto-para-liquido-alvo/": {
    heading: "Por que somar 20% ao líquido dá um valor menor?",
    example:
      "Para receber R$ 3.200 com retenção fixa de 20%, divida por 0,80. O bruto é R$ 4.000. Somar 20% daria R$ 3.840 e sobrariam apenas R$ 3.072. Para descontos por faixa, use a simulação de folha.",
    target: "ferramentas/calculo/salario-liquido/",
    label: "Conferir o salário com descontos de folha",
  },
  "ferramentas/calculo/preco-embalagens/": {
    heading: "Vale levar o pacote de 1 kg?",
    example:
      "Por R$ 7,20, o pacote de 400 g custa R$ 18 por kg. O de 1 kg por R$ 16 parece melhor, mas se você usar apenas 800 g antes do vencimento, o custo por quilo aproveitado sobe para R$ 20.",
    target: "ferramentas/calculo/custo-refeicao/",
    label: "Calcular o custo dos ingredientes por refeição",
  },
  "en/gross-up-calculator/": {
    heading: "How much gross pay leaves $750?",
    example:
      "At a flat 25% withholding rate, you keep 75 cents per dollar. Divide $750 by 0.75 to get $1,000. Adding 25% instead would leave just $703.13 after rounding. This estimate does not calculate tax brackets.",
    description:
      "Enter your take-home target and a flat withholding percentage. Find the gross payment needed and check the difference against a simple markup.",
    target: "en/hourly-to-annual-calculator/",
    label: "Convert hourly wages to annual pay",
  },
  "en/hourly-to-annual-calculator/": {
    heading: "What does $22 an hour pay at 35 hours a week?",
    example:
      "One paid week earns $770 before deductions. Enter 50 paid weeks for $38,500 or 52 for $40,040. Include paid vacation once and leave unpaid weeks out. A separate overtime rate needs its own calculation.",
    description:
      "Turn hourly pay into yearly gross income using your actual workweek. Compare full-year pay with a schedule that includes unpaid time off.",
    target: "en/gross-up-calculator/",
    label: "Estimate gross pay for a take-home target",
  },
  "en/debt-to-income-calculator/": {
    heading: "What happens if you replace a loan?",
    example:
      "With $6,000 in gross income and $900 in debt payments, DTI is 15%. An additional $300 takes it to 20%. If that payment replaces a $200 loan, enter $700 of remaining debts plus $300 instead. The new ratio is 16.67%.",
    description:
      "Compare monthly debts with gross income. See how a proposed car or mortgage payment changes your DTI before you apply.",
    target: "en/cash-to-close-calculator/",
    label: "Estimate cash needed at mortgage closing",
  },
  "en/fertilizer-bags-calculator/": {
    heading: "Is your rate for product or for nitrogen?",
    example:
      "A 50 lb bag labeled 20-0-0 contains 10 lb of nitrogen. At 75 lb of product per acre over 3 acres, you need 225 lb of product. Buy five bags and keep 25 lb in reserve. Use the product rate in the bag calculator.",
    description:
      "Estimate whole bags from acres, application rate and bag weight. Compare fertilizer prices by the cost of one pound of actual nitrogen.",
    target: "en/seed-bags-calculator/",
    label: "Estimate seed bags for the same acreage",
  },
  "en/irrigation-runtime-calculator/": {
    heading: "Can one tank cover a full watering cycle?",
    example:
      "A 900-gallon cycle at 15 gallons per minute takes 60 minutes. A 600-gallon tank covers 40 minutes at that flow. Use measured combined flow for outlets that run together and calculate separate zones individually.",
    description:
      "Convert gallons and total flow into irrigation time. Estimate roof runoff from rainfall and compare collected water with your irrigation needs.",
    target: "en/water-leak-cost-calculator/",
    label: "Estimate water lost to leaks",
  },
  "en/grocery-pack-value-calculator/": {
    heading: "How do you compare a multipack with a family size?",
    example:
      "Four 6 oz cups for $5.40 contain 24 oz at 22.5 cents per ounce. A 32 oz tub for $6.40 costs 20 cents per ounce. Enter total ounces per pack and use net weights rather than fluid ounces.",
    description:
      "Compare two grocery sizes in ounces, including multipacks. Find the lower unit cost even when the shelf prices use different pack sizes.",
    target: "en/split-expenses-calculator/",
    label: "Split the grocery bill",
  },
  "en/freelance-hourly-rate-calculator/": {
    heading: "Which hours belong in your quote?",
    example:
      "With a $4,000 pay target and $500 of expenses, 100 billable hours require $45 per hour. If proposals and revisions reduce paid time to 90 hours, the same target requires $50. Exclude time you cannot invoice.",
    description:
      "Set a monthly income target, add overhead and divide by hours you can invoice. Compare rates when admin work reduces client time.",
    target: "en/tax-set-aside-calculator/",
    label: "Plan a monthly tax reserve",
  },
  "en/grain-bin-volume-calculator/": {
    heading: "How much does one extra foot of grain add?",
    example:
      "A round bin 20 ft across has a floor area of about 314.16 square feet. One level foot adds 314.16 cubic feet, or about 14,137 lb at an illustrative 45 lb per cubic foot. Use grain depth rather than wall height and account separately for a peaked top.",
    description:
      "Estimate filled volume and grain weight from bin diameter, fill height and bulk density. Check how a change in depth affects available capacity.",
    target: "en/grain-shrink-calculator/",
    label: "Estimate weight after drying grain",
  },
  "en/inventory-turnover-calculator/": {
    heading: "Which inventory value should you enter?",
    example:
      "Opening stock of $8,000 and closing stock of $12,000 average $10,000. With $60,000 in annual cost of goods sold, that gives six turns or about 61 days per turn. For seasonal stock, average monthly balances instead.",
    description:
      "Use annual cost of goods sold and average inventory at cost to estimate turnover and days of stock. Check how seasonal inventory affects the result.",
    target: "en/cash-conversion-cycle-calculator/",
    label: "Calculate days of cash tied up in operations",
  },
  "en/annual-car-cost-calculator/": {
    heading: "How do you add depreciation to a driving budget?",
    example:
      "At $200 per month plus $1,600 in yearly insurance and service, annual expenses total $4,000. Over 10,000 miles that is 40 cents per mile. A separate $1,500 decline in resale value adds 15 cents per mile. Do not add loan principal again as depreciation.",
    description:
      "Combine monthly expenses, annual insurance and service fees to estimate cost per mile. See how to account separately for depreciation.",
    target: "en/trade-in-equity-calculator/",
    label: "Compare car value with the loan payoff",
  },
  "en/propane-tank-duration-calculator/": {
    heading: "Is a 20 lb cylinder still full?",
    example:
      "If a cylinder weighs 29 lb and its stamped tare weight is 17 lb, the fuel weighs 12 lb. At 0.6 lb per hour that gives 20 hours, or five days at four hours per day. Use the burn rate for the actual burner setting.",
    description:
      "Estimate burner hours and days of use from propane remaining in pounds, fuel consumption per hour and your daily schedule.",
    target: "en/electricity-cost-calculator/",
    label: "Estimate appliance electricity costs",
  },
  "en/roth-ira-calculator/": {
    heading: "How much comes from deposits alone?",
    example:
      "Start with $2,000 and contribute $3,000 annually for ten years. At zero growth the balance is $32,000. Run the same inputs with an assumed return and compare against that baseline. The calculator does not check eligibility or contribution limits.",
    description:
      "Project a Roth IRA balance from your starting savings, yearly contributions and assumed return. Compare growth with a zero-return baseline.",
    target: "en/401k-calculator/",
    label: "Compare a workplace plan with employer matching",
  },
  "en/tax-set-aside-calculator/": {
    heading: "What if the deadline moves closer?",
    example:
      "For a projected $3,600 bill with $1,200 saved, six monthly deposits require $400 each. With four deposits left, the target rises to $600. Count only deposits available before the payment date. This is a savings schedule, not a tax assessment.",
    description:
      "Enter your estimated bill, amount saved and months remaining. Calculate the monthly gap for a 2027 tax reserve or another planning period.",
    target: "en/freelance-hourly-rate-calculator/",
    label: "Calculate a rate based on billable hours",
  },
  "ferramentas/calculo/comissao-vendas/": {
    heading: "Como repassar a taxa da maquininha sem perder margem?",
    example:
      "Para receber R$ 95 com taxa de 5% sobre a venda, cobre R$ 100. Se houver mais R$ 0,95 fixos por operação, o preço sobe para R$ 101. Separe a tarifa do cartão da comissão de quem vendeu.",
    target: "ferramentas/calculo/preco-venda/",
    label: "Revisar o preço de venda e a margem",
  },
  "ferramentas/calculo/area-por-orcamento/": {
    heading: "Como passar dos metros quadrados à compra de materiais?",
    example:
      "Uma laje plana de 30 m² com 10 cm de espessura consome 3 m³ antes de perdas. Já para uma parede de 12 m² com porta de 2 m², conte blocos para 10 m². Use as medidas do projeto. As estimativas não dimensionam a estrutura.",
    target: "ferramentas/calculo/custo-construcao/",
    label: "Estimar o custo total da construção",
  },
  "ferramentas/calculo/salario-liquido/": {
    heading: "Como conferir os descontos do holerite?",
    example:
      "Faça uma simulação sem outros descontos e anote o líquido. Se houver R$ 120 de plano de saúde e R$ 45 de coparticipação descontados depois dos impostos, repita com R$ 165 nesse campo. O líquido diminui em R$ 165. Não inclua novamente o INSS e o IRRF já calculados.",
    target: "ferramentas/calculo/bruto-para-liquido-alvo/",
    label: "Calcular o salário bruto para receber o líquido desejado",
  },
  "ferramentas/calculo/importacao/": {
    heading: "O frete já está no valor da compra?",
    example:
      "Se o pedido custou US$ 48 no total, sendo US$ 8 de transporte e seguro, preencha US$ 40 em mercadorias e US$ 8 no campo seguinte. Com câmbio ilustrativo de R$ 5, o valor antes de tributos é R$ 240. Inserir US$ 48 e somar o frete outra vez elevaria essa base para R$ 280.",
    target: "ferramentas/parcela-ou-a-vista/",
    label: "Comparar o total da compra à vista e parcelado",
  },
  "ferramentas/calculo/ferias/": {
    heading: "Quanto dão 20 dias de férias com salário de R$ 3.600?",
    example:
      "Divida R$ 3.600 por 30 e multiplique pelos 20 dias de descanso. São R$ 2.400 de férias e R$ 800 de adicional, totalizando R$ 3.200 brutos. Para comparar com 30 dias, mude apenas a duração. O total passa a R$ 4.800. Os dias trabalhados fora das férias não entram nessa soma.",
    target: "ferramentas/calculo/salario-liquido/",
    label: "Simular o salário líquido de um mês normal",
  },
  "ferramentas/calculo/energia-eletrica/": {
    heading: "Quanto custa usar um aparelho de 1.500 W por meia hora?",
    example:
      "Digite 0,5 hora por dia. Em 30 dias, um aparelho de 1.500 W ligado nessa potência consome 22,5 kWh. A R$ 0,90/kWh, são R$ 20,25 no mês. Para equipamentos que desligam automaticamente, use o tempo efetivo de funcionamento.",
    target: "ferramentas/calculo/energia-solar/",
    label: "Estimar o retorno de um sistema de energia solar",
  },
  "ferramentas/calculo/custo-anual-carro/": {
    heading: "Como incluir o IPVA sem contar o imposto duas vezes?",
    example:
      "Considere R$ 600 mensais de uso, R$ 1.800 de seguro anual, R$ 1.200 de IPVA e R$ 600 de revisão. Informe R$ 1.800 em taxas e revisão e deixe o IPVA fora do gasto mensal. O total é R$ 10.800 por ano. Em 12.000 km, são R$ 0,90/km.",
    target: "ferramentas/calculo/consumo-combustivel/",
    label: "Separar o custo de combustível por km",
  },
  "ferramentas/calculo/custos-compra-imovel/": {
    heading: "Como descontar o sinal da entrada?",
    example:
      "Se a entrada combinada é R$ 60 mil e o vendedor já recebeu R$ 8 mil dela, mantenha a entrada integral no primeiro campo. Some R$ 5 mil de ITBI e R$ 2 mil de cartório no campo de custos. Com o sinal de R$ 8 mil, faltam R$ 59 mil. Use os valores locais da sua negociação.",
    target: "ferramentas/calculo/sac-price/",
    label: "Comparar parcelas SAC e Price para o saldo financiado",
  },
  "ferramentas/calculo/hora-freelancer/": {
    heading: "E se só metade do mês for faturável?",
    example:
      "De 160 horas disponíveis, suponha que 80 sejam dedicadas a projetos pagos e as outras a propostas, administração e prospecção. Para cobrir R$ 4.000 de retirada e R$ 800 de despesas, divida R$ 4.800 por 80. A hora sai por R$ 60. Um trabalho de 12 horas nessa base custa R$ 720.",
    target: "ferramentas/orcamento-mensal/",
    label: "Estimar a retirada necessária no orçamento",
  },
  "ferramentas/reserva-de-emergencia/": {
    heading: "Qual a diferença entre meses de cobertura e prazo para juntar?",
    example:
      "Para cobrir quatro meses com despesas essenciais de R$ 2.100, a meta é R$ 8.400. Com R$ 2.400 guardados, faltam R$ 6.000. Se você escolher um prazo de 12 meses para completar a reserva, o aporte será de R$ 500. Alterar o prazo muda o aporte, mas preserva os quatro meses de cobertura.",
    target: "ferramentas/orcamento-mensal/",
    label: "Conferir quanto sobra por mês",
  },
  "ferramentas/calculo/taxa-marketplace/": {
    heading: "Repasse líquido é igual ao lucro da venda?",
    example:
      "Em uma venda de R$ 120 com comissão de 15%, tarifa fixa de R$ 6 e frete de R$ 12, a plataforma cobra R$ 24 em taxas e o repasse fica em R$ 84. Se a mercadoria custou R$ 55, restam R$ 29 antes de embalagem, tributos e outras despesas.",
    target: "ferramentas/calculo/preco-venda/",
    label: "Calcular o preço para uma margem desejada",
  },
  "ferramentas/calculo/vazamento-agua/": {
    heading: "Como medir a vazão com uma garrafa e um relógio?",
    example:
      "Se uma garrafa de 1 litro enche em 20 minutos, são 3 litros por hora. Em 30 dias de vazamento contínuo, o desperdício chega a 2.160 litros. A R$ 10 por mil litros, o custo variável estimado é R$ 21,60. Uma tarifa por faixa pode mudar o efeito na conta.",
    target: "ferramentas/calculo/energia-eletrica/",
    label: "Estimar também o consumo de energia dos aparelhos",
  },
  "ferramentas/calculo/sac-price/": {
    heading: "Como comparar as parcelas sem mudar a taxa?",
    example:
      "Para um bem de R$ 150 mil com R$ 30 mil de entrada, o saldo é R$ 120 mil. Em 120 meses pelo SAC, a amortização mensal é R$ 1.000. A 1% ao mês, os primeiros juros são R$ 1.200 e a prestação inicial é R$ 2.200. Compare esse valor com a primeira Price e confira os juros totais de cada opção.",
    target: "ferramentas/calculo/custos-compra-imovel/",
    label: "Somar entrada e despesas da assinatura",
  },
  "ferramentas/calculo/latas-tinta/": {
    heading: "Como descontar as aberturas antes de arredondar as latas?",
    example:
      "De 54 m² de paredes, retire 2 m² de porta e 4 m² de janelas. Informe 48 m² e duas demãos. Se cada lata cobre 40 m² por demão, são 96 ÷ 40 = 2,4 latas. Compre três latas inteiras. Se o rótulo já indicar rendimento acabado para duas demãos, use uma aplicação desse rendimento.",
    target: "ferramentas/calculo/custo-construcao/",
    label: "Estimar o orçamento da obra por metro quadrado",
  },
  "en/cash-to-close-calculator/": {
    heading: "Does earnest money count toward cash to close?",
    example:
      "Suppose your down payment is $40,000 and estimated closing costs are $8,500. If a $5,000 deposit has already been credited, you still need $43,500. For a $2,000 seller credit already reflected in the $8,500 estimate, leave that figure alone. Subtracting it again would understate the cash due. Check the final amount on your closing disclosure.",
    target: "en/mortgage-calculator/",
    label: "Estimate your monthly mortgage payment",
    description:
      "Add your down payment and closing costs, then subtract the deposit already credited. See how much cash you still need on closing day.",
  },
  "en/emergency-fund-calculator/": {
    heading: "How much would it take to add one more month of coverage?",
    example:
      "If essentials cost $2,500 per month, moving from three months of coverage to four raises the target from $7,500 to $10,000. With $7,500 saved and ten months to build the extra cushion, the difference is $250 per month. Try a longer timeline to see how the deposit changes.",
    target: "en/savings-calculator/",
    label: "Compare savings timelines",
    description:
      "Choose how many months of essential expenses to cover. Subtract your existing savings and calculate a monthly deposit to close the gap.",
  },
  "en/mortgage-refinance-calculator/": {
    heading: "What if you move before the refinance breaks even?",
    example:
      "If a new loan cuts your monthly payment by $150 and costs $4,500 upfront, simple break-even takes 30 months. Moving after 24 months would leave $900 of those fees unrecovered through payment savings. Compare remaining loan balances too, especially if the new term runs longer.",
    target: "en/home-loan-amortization-calculator/",
    label: "Compare principal payments and total interest",
    description:
      "Compare your current mortgage with a new fixed-rate loan. Estimate monthly savings and how long it takes to recover upfront closing costs.",
  },
  "en/trade-in-equity-calculator/": {
    heading: "What happens when the payoff exceeds the trade-in offer?",
    example:
      "A dealer offers $14,000 and your payoff quote is $17,500. That leaves $3,500 in negative equity. With a $24,000 replacement car, the combined cost is $27,500 before taxes, fees or cash down. Check the payoff date on the quote before comparing offers.",
    target: "en/auto-loan-calculator/",
    label: "Estimate payments on the replacement vehicle",
    description:
      "Enter your trade-in offer, loan payoff quote and replacement price. See whether you have equity or a shortfall and what remains before fees.",
  },
  "en/shift-differential-calculator/": {
    heading: "How do you count a shift that crosses the premium start time?",
    example:
      "For an eight-hour shift with six eligible hours, enter six hours at $20 per hour with a 15% premium. The extra pay is $18 and the eligible hours pay $138 in total. Add $40 for the two regular hours to get $178 before deductions. This example assumes no overtime.",
    target: "en/hourly-to-annual-calculator/",
    label: "Convert base hourly pay to yearly earnings",
    description:
      "Calculate a percentage shift premium for eligible hours. See the extra pay and gross shift total separately before payroll deductions.",
  },
  "en/split-expenses-calculator/": {
    heading: "What if one person already paid the entire bill?",
    example:
      "For a $100 bill split three ways, one person owes $33.34 and two owe $33.33 each. If the person who paid takes the larger share, the other two each send that person $33.33. For multiple payers, subtract each person’s contribution from their share. A negative balance means they should receive money.",
    target: "en/trip-cost-calculator/",
    label: "Total up fuel and tolls before splitting a trip",
    description:
      "Split a group bill equally and see who needs to add a penny so the shares match the total. Account for amounts already paid in the example.",
  },
  "en/home-loan-amortization-calculator/": {
    heading: "Why does the first fixed-principal payment start higher?",
    example:
      "For a $300,000 home with $60,000 down, the loan is $240,000. Over 240 months, fixed principal repays $1,000 each month. At 0.5% monthly interest the first payment is $2,200 and the last is $1,005. Switch to fixed payments to compare interest totals. Enter the monthly rate, not the annual rate.",
    target: "en/mortgage-refinance-calculator/",
    label: "Estimate the break-even point for refinancing",
    description:
      "Compare first and last mortgage payments and total interest. Use the same loan amount, effective monthly rate and term for both repayment methods.",
  },
  "en/marketplace-fees-calculator/": {
    heading: "How much can a shipping discount change your payout?",
    example:
      "On an $80 sale with a 12% commission and a $2 flat fee, platform fees total $11.60. With $9 shipping, your payout is $59.40. Reducing shipping to $6 raises it to $62.40. Subtract inventory and packaging costs separately to estimate what remains.",
    target: "en/inventory-turnover-calculator/",
    label: "Check how long inventory sits before a sale",
    description:
      "Enter a sale price, percentage commission, flat fee and seller-paid shipping. See platform fees and your net payout before product costs.",
  },
  "ferramentas/calculo/custo-producao-unitario/": {
    heading: "Como descontar peças com defeito do lote?",
    example:
      "Uma oficina gastou R$ 600 em custos fixos e R$ 1.200 em materiais para fabricar 100 peças. Se dez ficaram inutilizáveis, informe 90 unidades. O custo passa de R$ 18 por peça produzida para R$ 20 por peça vendável. Mantenha no lote os materiais gastos nas peças descartadas.",
    target: "ferramentas/calculo/preco-venda/",
    label: "Usar o custo por peça na formação do preço",
  },
  "ferramentas/calculo/maquinas-agricolas/": {
    heading: "Quanto reservar por hora para substituir o trator?",
    example:
      "Um trator de R$ 180 mil com revenda estimada em R$ 36 mil perde R$ 144 mil em 6.000 horas de uso. A depreciação linear é R$ 24/h. Com R$ 96/h de operação e manutenção, um serviço de 8 horas custa R$ 960. Se já incluiu diesel nos R$ 96, evite somá-lo de novo.",
    target: "ferramentas/calculo/diesel-rural/",
    label: "Estimar o consumo de diesel por hectare",
  },
  "ferramentas/calculo/mei/": {
    heading: "Quanto muda a parte do INSS no DAS do MEI em 2027?",
    example:
      "Para o MEI comum, 5% do salário mínimo de R$ 1.743 equivalem a R$ 87,15 por competência a partir de janeiro de 2027. São R$ 6,10 a mais que os R$ 81,05 de 2026. Essa parcela não inclui os tributos da atividade. A calculadora acima usa as competências de 2026, inclusive dezembro, mesmo com pagamento em janeiro. Consulte o PGMEI para emitir a guia do período correto.",
    target: "ferramentas/orcamento-mensal/",
    label: "Reservar o pagamento mensal no orçamento",
  },
  "ferramentas/calculo/transporte-producao/": {
    heading: "Quanto custa a última viagem com carga parcial?",
    example:
      "Para escoar 65 t em um caminhão de 30 t, são três viagens. Com 100 km cobrados por viagem, tarifa de R$ 5/km e R$ 20 de extras por saída, o frete soma R$ 1.560, ou R$ 24/t. Informe 100 km no campo de distância. A calculadora já multiplica o trajeto pelas três viagens.",
    target: "ferramentas/calculo/equilibrio-rural/",
    label: "Avaliar o impacto do frete no ponto de equilíbrio",
  },
  "en/rent-vs-buy-calculator/": {
    heading: "What changes over five years if home prices stay flat?",
    example:
      "Try a $250,000 home, $1,600 in monthly rent and $600 in monthly owner costs. Set both annual rates to zero and enter 60 months. The buyer saves $1,000 a month, a $60,000 advantage before transaction costs. Raise the investment return to test how much the renter gains from keeping the cash invested. Use a separate calculation for a mortgage.",
    target: "en/mortgage-calculator/",
    label: "Estimate payments for a financed purchase",
    description:
      "Compare buying a home outright with renting and investing the cash. Set a five-year horizon or choose your own, then test rent and owner costs.",
  },
  "ferramentas/calculo/funcionario-clt/": {
    heading: "Como incluir benefícios mensais no custo anual?",
    example:
      "Se a empresa paga R$ 400 líquidos em benefícios por mês durante 12 meses, informe R$ 4.800 no campo anual. Com salário de R$ 3.000, a remuneração anual do modelo é R$ 40.000. Somando R$ 3.200 de FGTS e os benefícios, a média fica em R$ 4.000 por mês antes dos demais encargos. Informe a alíquota aplicável à empresa sem repetir o FGTS.",
    target: "ferramentas/calculo/horas-extras/",
    label: "Calcular o valor bruto de horas extras",
  },
  "ferramentas/calculo/horas-extras/": {
    heading: "Como somar horas extras de 50% e 100% no mesmo mês?",
    example:
      "Com salário de R$ 2.200 e divisor de 220 horas, a hora normal vale R$ 10. Simule quatro horas a 50% para obter R$ 60. Depois simule duas horas a 100% para obter R$ 40. Juntas, as seis horas somam R$ 100 brutos, antes de reflexos e descontos. Use o divisor e os adicionais aplicáveis ao seu contrato.",
    target: "ferramentas/calculo/funcionario-clt/",
    label: "Estimar o custo mensal do funcionário",
  },
  "ferramentas/calculo/preco-venda/": {
    heading: "Quanto cobrar para ter margem de 30%?",
    example:
      "Com custo de R$ 60 e taxas de 10% sobre a venda, sobram 60% do preço para cobrir o custo depois de reservar os 30% de margem. Divida R$ 60 por 0,60. O preço é R$ 100, dos quais R$ 10 pagam taxas e R$ 30 ficam como margem. Acrescentar 30% ao custo daria apenas R$ 78.",
    target: "ferramentas/calculo/custo-producao-unitario/",
    label: "Calcular o custo unitário incluindo perdas",
  },
  "ferramentas/calculo/feno-materia-seca/": {
    heading: "O fardo mais barato custa menos por kg seco?",
    example:
      "Um fardo de R$ 72 com 40 kg e 80% de matéria seca entrega 32 kg secos por R$ 2,25/kg. Outro de R$ 80 com 50 kg e 80% entrega 40 kg secos por R$ 2/kg. O segundo custa mais por fardo, mas menos por kg seco. Compare separadamente a composição nutricional.",
    target: "ferramentas/calculo/custo-silagem/",
    label: "Calcular o custo da silagem após perdas",
  },
  "en/hay-dry-matter-cost-calculator/": {
    heading: "Which bale costs less per dry ton?",
    example:
      "A $96 bale weighing 1,200 lb at 80% dry matter contains 960 dry pounds. That works out to $200 per dry US ton. A $90 bale weighing 1,000 lb at 80% costs $225 per dry ton. Use the dry weight before rounding the price per pound. If the lab reports 20% moisture, enter 80% dry matter.",
    target: "en/feed-inventory-calculator/",
    label: "Check how many days your feed will last",
    description:
      "Compare hay quotes on a dry matter basis. Use bale weight, price and dry matter percentage to calculate cost per dry pound and US short ton.",
    pair: [
      "Bale price ($)",
      "Dry weight per bale (lb)",
      "USD per dry US ton",
      2000,
      "/",
    ],
  },
  "ferramentas/calculo/secagem-graos/": {
    heading: "Por que baixar de 20% para 12% não tira só 8% do peso?",
    example:
      "Em 11.000 kg a 20% de umidade há 8.800 kg de matéria seca. Ao final, essa massa representa 88% do lote. Dividindo 8.800 por 0,88, restam 10.000 kg. A diferença de 1.000 kg corresponde à água retirada. Descontos por impurezas ou quebra mecânica exigem outro ajuste.",
    target: "ferramentas/calculo/capacidade-silo/",
    label: "Estimar a capacidade disponível no silo",
  },
  "en/grain-shrink-calculator/": {
    heading: "How much corn weight is lost drying from 20% to 15%?",
    example:
      "Start with 17,000 lb at 20% moisture. The dry portion weighs 13,600 lb. At 15% moisture, divide that dry weight by 0.85 to get 16,000 lb. The load loses 1,000 lb, about 5.88% of its original weight. An elevator settlement may also include handling shrink or drying charges.",
    target: "en/grain-bin-volume-calculator/",
    label: "Estimate grain bin capacity from fill height",
    description:
      "Enter grain weight and starting and target moisture percentages. Calculate pounds lost to drying and the remaining weight before handling losses.",
  },
  "ferramentas/calculo/tempo-irrigacao/": {
    heading: "Como converter a lâmina em litros por setor?",
    example:
      "Cada milímetro sobre um hectare equivale a 10.000 litros. Para aplicar 3 mm em 0,5 ha, use 15.000 L. Com vazão conjunta de 250 L/min, a duração é de 60 minutos. Se apenas um setor funciona de cada vez, use a área e a vazão desse setor. O exemplo não inclui perdas de aplicação.",
    target: "ferramentas/calculo/maquinas-agricolas/",
    label: "Calcular o custo por hora de equipamento",
    pair: ["Área irrigada (ha)", "Lâmina aplicada (mm)", "litros", 10000, "*"],
  },
  "en/water-leak-cost-calculator/": {
    heading: "How much does a 2 gallon per hour leak cost in 30 days?",
    example:
      "A steady 2 gal/h leak wastes 48 gallons a day or 1,440 gallons in 30 days. At $6 per 1,000 gallons, the added charge is $8.64. For a meter test, divide the gallons recorded while all fixtures are off by the elapsed hours. Leave fixed fees out of the rate.",
    target: "en/savings-calculator/",
    label: "Set a savings goal for a repair",
    description:
      "Estimate gallons wasted and the added water bill for a continuous leak. Use your hourly leak rate, billing days and price per 1,000 gallons.",
  },
  "ferramentas/calculo/equilibrio-rural/": {
    heading: "Como calcular o mínimo de sacas por hectare?",
    example:
      "Informe custos fixos de um único hectare, por exemplo R$ 3.000. A R$ 100 por saca e R$ 25 de custo variável por saca, cada venda contribui com R$ 75. São necessárias 40 sacas por hectare. Com mais R$ 5 de frete por saca, o mínimo sobe para 43 sacas inteiras.",
    target: "ferramentas/calculo/transporte-producao/",
    label: "Calcular o frete da produção por tonelada",
  },
  "en/crop-transport-cost-calculator/": {
    heading: "How do you compare a flat hauling quote with a per-bushel rate?",
    example:
      "A 75 metric ton shipment needs three trips with a 25 metric ton truck. At 80 billable km per trip, $2/km and $40 extra per trip, the total is $600. If the scale ticket lists 3,000 bushels, the rate is $0.20 per bushel. Use the actual bushel count because weight per bushel varies by commodity.",
    target: "en/grain-shrink-calculator/",
    label: "Estimate weight after grain drying",
    description:
      "Estimate grain hauling trips and total freight. Divide the quote by shipped bushels to compare trucking costs per bushel across carriers.",
    pair: ["Total freight ($)", "Bushels shipped", "USD per bushel", 1, "/"],
  },
  "ferramentas/calculo/consumo-combustivel/": {
    heading: "Como calcular o custo de combustível por km?",
    example:
      "Com gasolina a R$ 6/L e consumo de 12 km/L, cada quilômetro custa R$ 0,50. Em 180 km, são 15 litros e R$ 90. Se o rendimento cair para 10 km/L no trânsito, o mesmo percurso passa a custar R$ 108. Pedágio e estacionamento ficam fora desse valor.",
    target: "ferramentas/calculo/custo-viagem/",
    label: "Somar pedágios e dividir a viagem",
  },
  "en/pasture-stocking-rate-calculator/": {
    heading: "How many acres per cow are you using?",
    example:
      "With 80 grazeable acres and 32 cows, the herd occupies 2.5 acres per cow. For the weight-based calculation above, convert 80 acres to about 32.37 hectares and enter both weights in kilograms. This measures current stocking density. Grazing duration and forage supply are needed to estimate carrying capacity.",
    target: "en/livestock-water-use-calculator/",
    label: "Estimate water use for the herd",
    description:
      "Calculate acres per cow from usable pasture and head count. Compare animal units per hectare using herd weight and your chosen reference weight.",
    pair: ["Usable pasture (acres)", "Number of cows", "acres per cow", 1, "/"],
  },
  "en/seed-bags-calculator/": {
    heading: "Should you round up for every acre?",
    example:
      "For 10 acres at 27,000 plants per acre and 90% germination, allow 30,000 seeds per acre. With 80,000 seeds per bag, that is 0.375 bag per acre. The field needs 3.75 bags, so buy four whole bags if you have no seed on hand. Field emergence can differ from the lab germination rate.",
    target: "en/grain-yield-calculator/",
    label: "Estimate grain yield from field counts",
    description:
      "Estimate seed bags for a field using acres, target plants per acre, germination percentage and seeds per bag. Round up once for the whole field.",
  },
  "ferramentas/calculo/capacidade-silo/": {
    heading: "Quantas toneladas cabem na parte cilíndrica do silo?",
    example:
      "Com 6 m de diâmetro e 4 m de altura preenchida, o volume é π × 3² × 4, cerca de 113,10 m³. Com densidade ilustrativa de 750 kg/m³, são aproximadamente 84.823 kg ou 84,82 t. Use a densidade do lote e exclua o cone da altura medida.",
    target: "ferramentas/calculo/secagem-graos/",
    label: "Estimar o peso do lote após a secagem",
    conversion: ["Massa de grãos (kg)", "toneladas", 0.001],
  },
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
