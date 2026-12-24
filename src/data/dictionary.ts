export const terms = [
  {
    group: 0,
    name: ["Renda bruta", "Gross income"],
    definition: [
      "Total recebido antes de impostos e descontos. Use o mesmo período ao comparar propostas.",
      "Pay before taxes and deductions. Match pay periods when comparing offers.",
    ],
    example: [
      "Salário de 3200 mais comissão de 400 soma 3600 brutos.",
      "A $3,200 base plus $400 in commissions gives $3,600 gross.",
    ],
    formula: ["3200 + 400 = 3600", "3200 + 400 = 3600"],
  },
  {
    group: 0,
    name: ["Renda líquida", "Net pay"],
    definition: [
      "Valor da remuneração que chega à conta após descontos em folha.",
      "Amount deposited after payroll deductions such as withholding and benefits.",
    ],
    example: [
      "De R$ 3500 saem R$ 520 em descontos. Entram R$ 2980.",
      "A $3,500 paycheck with $520 withheld leaves $2,980.",
    ],
    formula: ["3500 − 520 = 2980", "3500 − 520 = 2980"],
  },
  {
    group: 0,
    name: ["Custo fixo", "Fixed cost"],
    definition: [
      "Gasto que independe do volume de uso dentro de determinada faixa e período.",
      "A cost that stays constant within a given range of activity.",
    ],
    example: [
      "Um aluguel de R$ 900 custa R$ 30 por dia em um mês de 30 dias, mesmo com o imóvel vazio.",
      "A $900 lease costs $30 a day in a 30-day month even if the unit sits empty.",
    ],
    formula: ["900 ÷ 30 = 30", "900 ÷ 30 = 30"],
  },
  {
    group: 0,
    name: ["Custo variável", "Variable cost"],
    definition: [
      "Despesa cujo total acompanha o consumo ou a produção. Uma tarifa mínima pode adicionar parte fixa.",
      "Cost that changes with output or usage. A base fee can add a fixed component.",
    ],
    example: [
      "Produzir 80 peças com R$ 3 em material por peça consome R$ 240.",
      "Shipping 80 orders at $3 each costs $240.",
    ],
    formula: ["80 × 3 = 240", "80 × 3 = 240"],
  },
  {
    group: 0,
    name: ["Fluxo de caixa", "Cash flow"],
    definition: [
      "Movimento de dinheiro pelas datas de entrada e saída. Uma venda a prazo entra quando o cliente paga.",
      "Cash entering and leaving over time. An unpaid invoice contributes only when collected.",
    ],
    example: [
      "Entraram R$ 800 em Pix e saíram R$ 650 em boletos. O caixa cresceu R$ 150.",
      "Deposits of $800 and checks clearing for $650 add $150 to cash.",
    ],
    formula: ["800 − 650 = 150", "800 − 650 = 150"],
  },
  {
    group: 0,
    name: ["Patrimônio líquido", "Net worth"],
    definition: [
      "Valor dos bens e direitos após deduzir as obrigações na mesma data.",
      "Current value of assets less outstanding liabilities on one date.",
    ],
    example: [
      "Um imóvel de R$ 300 mil com dívida de R$ 120 mil representa R$ 180 mil líquidos.",
      "A $300,000 home with $120,000 outstanding adds $180,000 to net worth.",
    ],
    formula: ["300000 − 120000 = 180000", "300000 − 120000 = 180000"],
  },
  {
    group: 0,
    name: ["Taxa de poupança", "Savings rate"],
    definition: [
      "Parcela da renda reservada no período. Informe se a base é líquida ou bruta.",
      "Share of income set aside over a period. State whether you use gross or take-home pay.",
    ],
    example: [
      "Guardar R$ 300 de R$ 2500 líquidos representa 12%.",
      "Setting aside $300 from $2,500 take-home pay yields 12%.",
    ],
    formula: ["300 ÷ 2500 × 100 = 12%", "300 ÷ 2500 × 100 = 12%"],
  },
  {
    group: 0,
    name: ["Liquidez", "Liquidity"],
    definition: [
      "Facilidade de converter um bem em dinheiro no prazo desejado com pequena perda de valor.",
      "How quickly an asset converts to cash near its market value.",
    ],
    example: [
      "Entre R$ 500 disponíveis hoje e R$ 900 bloqueados, apenas R$ 500 pagam uma conta imediata.",
      "Of $500 in checking and $900 locked in a CD, only $500 is immediately accessible.",
    ],
    formula: ["500 ÷ 1400 ≈ 35,7%", "500 ÷ 1400 ≈ 35.7%"],
  },
  {
    group: 0,
    name: ["Custo de oportunidade", "Opportunity cost"],
    definition: [
      "Benefício da melhor alternativa viável abandonada ao tomar uma decisão.",
      "Benefit forgone by passing up the next best feasible alternative.",
    ],
    example: [
      "Usar R$ 2000 hoje dispensa um desconto alternativo de R$ 80 em outra compra planejada.",
      "Spending $2,000 today means giving up an $80 discount on another planned purchase.",
    ],
    formula: ["80 ÷ 2000 = 4%", "80 ÷ 2000 = 4%"],
  },
  {
    group: 0,
    name: ["Ponto de equilíbrio", "Break-even point"],
    definition: [
      "Volume que cobre custos fixos e variáveis. Exige margem unitária positiva para absorver os fixos.",
      "Sales volume that covers fixed and variable costs when unit contribution is positive.",
    ],
    example: [
      "Com R$ 600 fixos e R$ 15 livres por venda, são necessárias 40 vendas.",
      "With $600 overhead and $15 left per sale, 40 sales cover costs.",
    ],
    formula: ["600 ÷ 15 = 40", "600 ÷ 15 = 40"],
  },
  {
    group: 1,
    name: ["Principal", "Loan principal"],
    definition: [
      "Capital emprestado ainda sujeito à amortização. Juros pagos têm outra função no contrato.",
      "Borrowed amount outstanding after principal payments. Interest charges are tracked separately.",
    ],
    example: [
      "De uma prestação de R$ 500, R$ 120 são juros e R$ 380 reduzem a dívida.",
      "Of a $500 payment, $120 covers interest and $380 reduces principal.",
    ],
    formula: ["500 − 120 = 380", "500 − 120 = 380"],
  },
  {
    group: 1,
    name: ["Amortização", "Amortization"],
    definition: [
      "Redução do principal ao longo do contrato. O demonstrativo separa juros e abatimento.",
      "Gradual principal reduction through scheduled payments that can also cover interest.",
    ],
    example: [
      "Uma amortização de R$ 600 sobre R$ 9000 deixa R$ 8400 antes de correções.",
      "A $600 principal payment reduces a $9,000 loan to $8,400.",
    ],
    formula: ["9000 − 600 = 8400", "9000 − 600 = 8400"],
  },
  {
    group: 1,
    name: ["Entrada", "Down payment"],
    definition: [
      "Parte do preço paga com recursos próprios na contratação, reduzindo o valor financiado.",
      "Upfront share of the purchase paid from your funds, reducing the amount borrowed.",
    ],
    example: [
      "Num carro de R$ 60000 com R$ 12000 de entrada, financiam-se R$ 48000 antes das tarifas.",
      "A $60,000 purchase with $12,000 down requires $48,000 before fees.",
    ],
    formula: ["60000 − 12000 = 48000", "60000 − 12000 = 48000"],
  },
  {
    group: 1,
    name: ["CET do empréstimo", "Loan APR"],
    definition: [
      "O custo efetivo total reúne juros e demais custos da operação em uma taxa anual baseada nos fluxos contratados.",
      "Annual percentage rate expresses borrowing cost as a yearly rate including interest and certain fees.",
    ],
    example: [
      "Com R$ 1000 líquidos hoje e pagamento único de R$ 1150 após um ano, o custo anual é 15%.",
      "Receive $1,000 net and repay $1,150 exactly one year later in a single payment. The annual cost is 15%.",
    ],
    formula: ["(1150 ÷ 1000 − 1) × 100 = 15%", "(1150 ÷ 1000 − 1) × 100 = 15%"],
  },
  {
    group: 1,
    name: ["Prazo de carência", "Grace period"],
    definition: [
      "Intervalo contratual até começar a pagar determinadas parcelas. Verifique se os juros se acumulam.",
      "Window during which a payment or interest charge may be deferred under specific terms.",
    ],
    example: [
      "Se R$ 10000 acumulam 1% em um mês de carência, o saldo chega a R$ 10100.",
      "If a $10,000 student loan accrues $100 during a grace period, total owed reaches $10,100.",
    ],
    formula: ["10000 + 100 = 10100", "10000 + 100 = 10100"],
  },
  {
    group: 1,
    name: ["Limite de crédito", "Credit limit"],
    definition: [
      "Teto concedido para operações de crédito. Compras parceladas podem comprometer o limite disponível.",
      "Maximum revolving balance allowed by the issuer. Pending authorizations may reduce availability.",
    ],
    example: [
      "Um cartão com R$ 3000 de limite e R$ 900 ocupados tem R$ 2100 livres sem outras reservas.",
      "A $3,000 line with $900 used has $2,100 available before pending holds.",
    ],
    formula: ["3000 − 900 = 2100", "3000 − 900 = 2100"],
  },
  {
    group: 1,
    name: ["Comprometimento de renda", "Debt-to-income ratio"],
    definition: [
      "Fatia da renda consumida por parcelas de dívidas. A base depende da instituição.",
      "Monthly debt payments divided by gross monthly income, commonly used in underwriting.",
    ],
    example: [
      "Com renda bruta de R$ 5000 e parcelas de R$ 1250, a proporção é 25%.",
      "A lender counting $1,250 in monthly debt against $5,000 gross income gets 25%.",
    ],
    formula: ["1250 ÷ 5000 × 100 = 25%", "1250 ÷ 5000 × 100 = 25%"],
  },
  {
    group: 1,
    name: ["Refinanciamento", "Refinancing"],
    definition: [
      "Substituição de uma dívida por novo contrato. Custos iniciais e prazo afetam a economia.",
      "Replacing existing debt with a new loan. Closing costs and term changes affect savings.",
    ],
    example: [
      "Uma tarifa de R$ 900 exige dez reduções mensais de R$ 90 para empatar em caixa.",
      "Saving $90 a month recovers $900 in closing costs in ten months before timing effects.",
    ],
    formula: ["900 ÷ 90 = 10", "900 ÷ 90 = 10"],
  },
  {
    group: 1,
    name: ["Saldo devedor", "Outstanding balance"],
    definition: [
      "Valor ainda devido na data consultada. A quitação pode incluir encargos acumulados desde o último extrato.",
      "Amount owed on a statement date. A payoff quote may include additional accrued interest.",
    ],
    example: [
      "R$ 8000 em aberto mais R$ 40 de juros vencidos resultam em R$ 8040 para quitar, sem outras cobranças.",
      "An $8,000 balance plus $40 accrued interest gives an $8,040 payoff with no other fees.",
    ],
    formula: ["8000 + 40 = 8040", "8000 + 40 = 8040"],
  },
  {
    group: 1,
    name: ["Relação dívida e garantia", "Loan-to-value ratio"],
    definition: [
      "Percentual do valor avaliado do bem que corresponde ao saldo financiado.",
      "Outstanding loan divided by appraised collateral value. A lower appraisal increases the ratio.",
    ],
    example: [
      "Financiar R$ 160 mil de um imóvel avaliado em R$ 200 mil resulta em 80%.",
      "A $160,000 mortgage on a $200,000 appraisal has an 80% LTV.",
    ],
    formula: ["160000 ÷ 200000 × 100 = 80%", "160000 ÷ 200000 × 100 = 80%"],
  },
  {
    group: 2,
    name: ["Juros simples", "Simple interest"],
    definition: [
      "Encargo proporcional ao capital e ao tempo quando a base permanece constante.",
      "Interest proportional to principal and elapsed time while the principal stays constant.",
    ],
    example: [
      "R$ 600 a 2% simples por três meses geram R$ 36 de juros.",
      "At 2% simple monthly interest, $600 earns $36 over three months.",
    ],
    formula: ["600 × 2% × 3 = 36", "600 × 2% × 3 = 36"],
  },
  {
    group: 2,
    name: ["Juros compostos", "Compound interest"],
    definition: [
      "Juros incorporados ao saldo passam a render nos períodos seguintes.",
      "Interest added to the balance earns interest in subsequent periods.",
    ],
    example: [
      "R$ 200 a 5% por dois períodos chegam a R$ 220,50 sem aportes.",
      "At 5% per period, $200 grows to $220.50 after two periods without deposits.",
    ],
    formula: ["200 × 1,05² = 220,50", "200 × 1.05² = 220.50"],
  },
  {
    group: 2,
    name: ["Taxa efetiva anual", "Annual percentage yield"],
    definition: [
      "Retorno de um ano após considerar a frequência de capitalização.",
      "APY reflects a deposit account’s annual yield including compounding.",
    ],
    example: [
      "Com 2% por semestre e reinvestimento, a taxa anual é 4,04%.",
      "A deposit earning 2% twice a year with reinvestment has a 4.04% APY.",
    ],
    formula: ["(1,02² − 1) × 100 = 4,04%", "(1.02² − 1) × 100 = 4.04%"],
  },
  {
    group: 2,
    name: ["Valor presente", "Present value"],
    definition: [
      "Equivalente hoje de uma quantia futura descontada à taxa do prazo.",
      "Today’s equivalent of a future payment discounted at a rate for the term.",
    ],
    example: [
      "Com taxa de 5% no período, R$ 840 futuros equivalem a R$ 800 hoje.",
      "A future $840 payment discounted at 5% is worth $800 today.",
    ],
    formula: ["840 ÷ 1,05 = 800", "840 ÷ 1.05 = 800"],
  },
  {
    group: 2,
    name: ["Valor futuro", "Future value"],
    definition: [
      "Saldo projetado numa data após aplicar a taxa e considerar os movimentos de caixa.",
      "Projected balance on a target date after growth and cash flows.",
    ],
    example: [
      "R$ 400 a 3% por período durante dois períodos chegam a R$ 424,36.",
      "At 3% per period, $400 reaches $424.36 after two periods.",
    ],
    formula: ["400 × 1,03² = 424,36", "400 × 1.03² = 424.36"],
  },
  {
    group: 2,
    name: ["Aporte", "Contribution"],
    definition: [
      "Dinheiro novo colocado em um investimento. Separá-lo do rendimento evita superestimar ganhos.",
      "New money added to an investment. Separate deposits from performance when tracking gains.",
    ],
    example: [
      "O saldo subiu R$ 450 e houve aporte de R$ 400. O ganho foi R$ 50 sem saques.",
      "An account rose $450 with a $400 contribution and no withdrawals. Growth was $50.",
    ],
    formula: ["450 − 400 = 50", "450 − 400 = 50"],
  },
  {
    group: 2,
    name: ["Renda fixa", "Fixed income"],
    definition: [
      "Investimentos com regra de remuneração definida na emissão. O preço de revenda pode variar.",
      "Debt investments with contractual payment terms whose resale prices can fluctuate.",
    ],
    example: [
      "Um título de R$ 2000 com juros simples anuais de 6% paga R$ 120 em um ano se honrado.",
      "A $2,000 bond with a 6% annual coupon pays $120 a year if honored.",
    ],
    formula: ["2000 × 6% = 120", "2000 × 6% = 120"],
  },
  {
    group: 2,
    name: ["CDB", "Certificate of deposit"],
    definition: [
      "Certificado de Depósito Bancário representa dinheiro emprestado a um banco conforme prazo e remuneração contratados.",
      "A CD is a bank time deposit with maturity terms and possible early withdrawal penalties.",
    ],
    example: [
      "Um CDB de R$ 3000 a 8% por um ano gera R$ 240 brutos no vencimento.",
      "A $3,000 CD held one year at 4% APY earns $120 before taxes.",
    ],
    formula: ["3000 × 8% = 240", "3000 × 4% = 120"],
  },
  {
    group: 2,
    name: ["Tesouro Prefixado", "Treasury bill"],
    definition: [
      "Título público brasileiro com taxa definida na compra para quem mantém até o vencimento.",
      "Short-term US Treasury security typically purchased at a discount and redeemed at face value.",
    ],
    example: [
      "Pagar R$ 920 e receber R$ 1000 no vencimento produz ganho bruto de R$ 80.",
      "Buying a T-bill for $980 and receiving $1,000 at maturity earns $20.",
    ],
    formula: ["1000 − 920 = 80", "1000 − 980 = 20"],
  },
  {
    group: 2,
    name: ["Marcação a mercado", "Mark-to-market pricing"],
    definition: [
      "Atualização do preço de uma posição pelas condições atuais de negociação.",
      "Revaluing a holding at current market prices, even before selling.",
    ],
    example: [
      "Se dez títulos passam de R$ 100 para R$ 96 cada, a posição cai R$ 40.",
      "A drop from $100 to $96 on ten bonds reduces market value by $40.",
    ],
    formula: ["10 × (96 − 100) = −40", "10 × (96 − 100) = −40"],
  },
  {
    group: 3,
    name: ["Ação", "Stock share"],
    definition: [
      "Fração do capital de uma companhia que dá ao acionista direitos conforme a classe do papel.",
      "Unit of ownership in a company with rights determined by share class.",
    ],
    example: [
      "Comprar 25 ações a R$ 16 exige R$ 400 antes de custos.",
      "Buying 25 shares at $16 costs $400 before fees.",
    ],
    formula: ["25 × 16 = 400", "25 × 16 = 400"],
  },
  {
    group: 3,
    name: ["Dividendo", "Dividend"],
    definition: [
      "Parcela do resultado distribuída aos acionistas elegíveis conforme deliberação da companhia.",
      "Distribution declared by a company for eligible shareholders, often quoted per share.",
    ],
    example: [
      "Com R$ 0,60 por ação, 150 ações elegíveis recebem R$ 90 brutos.",
      "At $0.60 per share, 150 eligible shares receive $90 before taxes.",
    ],
    formula: ["150 × 0,60 = 90", "150 × 0.60 = 90"],
  },
  {
    group: 3,
    name: ["Dividend yield", "Dividend yield"],
    definition: [
      "Relação entre proventos por ação de um período e preço de referência. Depende da data escolhida.",
      "Distributions per share over a stated period divided by a reference price. Trailing yield reflects past payments.",
    ],
    example: [
      "Proventos de R$ 3 em doze meses sobre preço de R$ 50 indicam 6%.",
      "Trailing dividends of $3 on a $50 stock give a 6% yield.",
    ],
    formula: ["3 ÷ 50 × 100 = 6%", "3 ÷ 50 × 100 = 6%"],
  },
  {
    group: 3,
    name: ["ETF", "Exchange-traded fund"],
    definition: [
      "Fundo com cotas negociadas em bolsa. No Brasil muitos ETFs acompanham uma carteira de referência.",
      "A fund traded on an exchange throughout the day. US ETFs may track indexes or follow active strategies.",
    ],
    example: [
      "Oito cotas de R$ 125 representam R$ 1000 em exposição ao fundo.",
      "Eight ETF shares at $125 represent a $1,000 position.",
    ],
    formula: ["8 × 125 = 1000", "8 × 125 = 1000"],
  },
  {
    group: 3,
    name: ["Fundo imobiliário", "Real estate investment trust"],
    definition: [
      "Um FII reúne recursos de cotistas para investir em imóveis ou ativos imobiliários conforme seu regulamento.",
      "A REIT owns, operates or finances income-producing real estate. Publicly traded REITs have market prices.",
    ],
    example: [
      "Uma distribuição de R$ 0,75 por cota rende R$ 30 para 40 cotas elegíveis.",
      "A REIT paying $0.75 per share distributes $30 on 40 eligible shares.",
    ],
    formula: ["40 × 0,75 = 30", "40 × 0.75 = 30"],
  },
  {
    group: 3,
    name: ["Valor de mercado", "Market capitalization"],
    definition: [
      "Preço de mercado do capital da empresa, calculado pelas ações em circulação consideradas em cada classe.",
      "Equity market value based on shares outstanding and their market prices.",
    ],
    example: [
      "Com uma classe de 2 milhões de ações a R$ 15, a companhia vale R$ 30 milhões em bolsa.",
      "Two million outstanding shares at $15 give a market cap of $30 million.",
    ],
    formula: ["2000000 × 15 = 30000000", "2000000 × 15 = 30000000"],
  },
  {
    group: 3,
    name: ["Lucro por ação", "Earnings per share"],
    definition: [
      "O LPA básico divide o lucro atribuível às ações ordinárias pela média ponderada dessas ações.",
      "Basic EPS divides earnings available to common shareholders by weighted average common shares outstanding.",
    ],
    example: [
      "R$ 900 mil atribuíveis a 300 mil ações médias dão R$ 3 por ação.",
      "Earnings of $900,000 across 300,000 weighted average shares give $3 EPS.",
    ],
    formula: ["900000 ÷ 300000 = 3", "900000 ÷ 300000 = 3"],
  },
  {
    group: 3,
    name: ["Preço sobre lucro", "Price-to-earnings ratio"],
    definition: [
      "O P/L compara o preço da ação ao lucro por ação. Prejuízos dificultam comparar o múltiplo.",
      "P/E compares share price with earnings per share. Negative earnings limit the usefulness of this multiple.",
    ],
    example: [
      "Uma ação a R$ 30 com lucro anual de R$ 2 tem P/L de 15 vezes.",
      "A $30 share earning $2 annually trades at 15 times earnings.",
    ],
    formula: ["30 ÷ 2 = 15", "30 ÷ 2 = 15"],
  },
  {
    group: 3,
    name: ["Diversificação", "Diversification"],
    definition: [
      "Distribuição das exposições entre riscos diferentes. Ativos muito correlacionados podem cair juntos.",
      "Spreading investments across distinct risks. Highly correlated holdings can still decline together.",
    ],
    example: [
      "Uma posição de R$ 1500 em carteira de R$ 6000 concentra 25% em um ativo.",
      "A $1,500 holding accounts for 25% of a $6,000 portfolio.",
    ],
    formula: ["1500 ÷ 6000 × 100 = 25%", "1500 ÷ 6000 × 100 = 25%"],
  },
  {
    group: 3,
    name: ["Volatilidade", "Volatility"],
    definition: [
      "Dispersão dos retornos em intervalos comparáveis, frequentemente medida pelo desvio padrão.",
      "Spread of returns over comparable periods, often measured with standard deviation.",
    ],
    example: [
      "Retornos de −2% e 2% têm média zero e desvio padrão populacional de 2 pontos percentuais.",
      "Returns of −2% and 2% average zero with a population standard deviation of two percentage points.",
    ],
    formula: ["√((2² + 2²) ÷ 2) = 2", "√((2² + 2²) ÷ 2) = 2"],
  },
  {
    group: 4,
    name: ["Inflação", "Inflation"],
    definition: [
      "Aumento do nível geral de preços de uma cesta ao longo do tempo. Cada item pode variar de forma diferente.",
      "Increase in the overall price level of a basket over time. Individual prices may move differently.",
    ],
    example: [
      "Uma cesta de R$ 500 passa a R$ 525. O aumento é de 5%.",
      "A basket rising from $500 to $525 costs 5% more.",
    ],
    formula: ["(525 ÷ 500 − 1) × 100 = 5%", "(525 ÷ 500 − 1) × 100 = 5%"],
  },
  {
    group: 4,
    name: ["Deflação", "Deflation"],
    definition: [
      "Queda do nível geral de preços. Uma promoção isolada é insuficiente para caracterizá-la.",
      "A decline in the general price level across the economy. A sale on one item is insufficient evidence.",
    ],
    example: [
      "Se um índice amplo recua de 200 para 198, a variação é de −1%.",
      "A broad price index falling from 200 to 198 records a 1% decline.",
    ],
    formula: ["(198 ÷ 200 − 1) × 100 = −1%", "(198 ÷ 200 − 1) × 100 = −1%"],
  },
  {
    group: 4,
    name: ["IPCA", "Consumer Price Index"],
    definition: [
      "Índice do IBGE que mede a variação dos preços de consumo de uma população urbana de referência no Brasil.",
      "The BLS publishes CPI measures tracking prices paid by urban consumers for goods and services.",
    ],
    example: [
      "Se o número índice passa de 150 para 153, a inflação do período é 2%.",
      "A CPI move from 150 to 153 indicates a 2% increase over that interval.",
    ],
    formula: ["(153 ÷ 150 − 1) × 100 = 2%", "(153 ÷ 150 − 1) × 100 = 2%"],
  },
  {
    group: 4,
    name: ["Selic meta", "Federal funds target range"],
    definition: [
      "Taxa básica definida pelo Copom para orientar a política monetária brasileira.",
      "Range set by the FOMC for the overnight federal funds rate in the US.",
    ],
    example: [
      "Uma meta hipotética de 10% passando a 10,5% sobe meio ponto percentual.",
      "A hypothetical range moving from 4–4.25% to 4.5–4.75% rises half a percentage point.",
    ],
    formula: ["10,5 − 10 = 0,5", "4.5 − 4 = 0.5"],
  },
  {
    group: 4,
    name: ["Juro real", "Real interest rate"],
    definition: [
      "Taxa de crescimento do poder de compra após descontar a inflação do período.",
      "Change in purchasing power after adjusting nominal growth for inflation over the same period.",
    ],
    example: [
      "Uma alta de 8% com inflação de 4% deixa ganho real de cerca de 3,85%.",
      "An 8% nominal gain with 4% inflation leaves about 3.85% in real growth.",
    ],
    formula: [
      "(1,08 ÷ 1,04 − 1) × 100 ≈ 3,85%",
      "(1.08 ÷ 1.04 − 1) × 100 ≈ 3.85%",
    ],
  },
  {
    group: 4,
    name: ["Câmbio", "Exchange rate"],
    definition: [
      "Preço de uma moeda em unidades de outra. A direção da cotação determina se é preciso multiplicar ou dividir.",
      "Price of one currency in another. Check which currency is quoted per unit before converting.",
    ],
    example: [
      "A R$ 5 por dólar, US$ 80 custam R$ 400 antes de tarifas.",
      "At five Brazilian reais per dollar, R$400 converts to $80 before fees.",
    ],
    formula: ["80 × 5 = 400", "400 ÷ 5 = 80"],
  },
  {
    group: 4,
    name: ["Spread cambial", "Currency spread"],
    definition: [
      "Diferença entre as cotações de venda e compra de moeda oferecidas no mesmo momento.",
      "Gap between a dealer’s ask and bid for the same currency pair at the same time.",
    ],
    example: [
      "Se a casa compra dólar a R$ 4,95 e vende a R$ 5,10, o intervalo é R$ 0,15.",
      "A dealer buying euros at $1.08 and selling at $1.11 quotes a $0.03 spread.",
    ],
    formula: ["5,10 − 4,95 = 0,15", "1.11 − 1.08 = 0.03"],
  },
  {
    group: 4,
    name: ["Ponto-base", "Basis point"],
    definition: [
      "Unidade para descrever pequenas mudanças em taxas. Cem pontos-base equivalem a um ponto percentual.",
      "Unit equal to one hundredth of a percentage point, commonly used for rate changes.",
    ],
    example: [
      "Uma taxa de 9% para 9,25% subiu 25 pontos-base.",
      "A mortgage rate moving from 6% to 6.25% rose 25 basis points.",
    ],
    formula: ["(9,25 − 9) × 100 = 25", "(6.25 − 6) × 100 = 25"],
  },
  {
    group: 4,
    name: ["PIB", "Gross domestic product"],
    definition: [
      "Valor dos bens e serviços finais produzidos em determinado território e período. O PIB real desconta variações de preços.",
      "Value of final goods and services produced within an economy during a period. Real GDP adjusts for price changes.",
    ],
    example: [
      "Em uma economia fictícia, PIB real de 500 para 510 bilhões indica crescimento de 2%.",
      "Real GDP rising from $500 billion to $510 billion implies 2% growth.",
    ],
    formula: ["(510 ÷ 500 − 1) × 100 = 2%", "(510 ÷ 500 − 1) × 100 = 2%"],
  },
  {
    group: 4,
    name: ["Índice de ações", "Stock market index"],
    definition: [
      "Medida do desempenho de uma carteira teórica conforme regras de seleção e ponderação.",
      "Measure of a hypothetical basket of stocks using defined selection and weighting rules.",
    ],
    example: [
      "Um índice que vai de 120 mil a 126 mil pontos sobe 5%.",
      "An index rising from 5,000 to 5,250 points gains 5%.",
    ],
    formula: [
      "(126000 ÷ 120000 − 1) × 100 = 5%",
      "(5250 ÷ 5000 − 1) × 100 = 5%",
    ],
  },
  {
    group: 5,
    name: ["Faturamento bruto", "Gross sales"],
    definition: [
      "Valor total das vendas antes das deduções. Pode incluir parcelas ainda a receber.",
      "Total sales before returns and allowances. Credit sales may remain outstanding.",
    ],
    example: [
      "Vender 90 itens por R$ 40 gera R$ 3600 de faturamento bruto.",
      "Selling 90 units for $40 each generates $3,600 in gross sales.",
    ],
    formula: ["90 × 40 = 3600", "90 × 40 = 3600"],
  },
  {
    group: 5,
    name: ["Lucro bruto", "Gross profit"],
    definition: [
      "Receita líquida de vendas menos o custo direto dos bens ou serviços vendidos.",
      "Net sales less the cost of goods sold, before general operating expenses.",
    ],
    example: [
      "Receita líquida de R$ 8000 e mercadorias vendidas por custo de R$ 5000 deixam R$ 3000.",
      "Net sales of $8,000 with $5,000 cost of goods sold leave $3,000.",
    ],
    formula: ["8000 − 5000 = 3000", "8000 − 5000 = 3000"],
  },
  {
    group: 5,
    name: ["Margem bruta", "Gross margin"],
    definition: [
      "Percentual da receita líquida de vendas que permanece após o custo das vendas.",
      "Share of net sales remaining after deducting cost of goods sold.",
    ],
    example: [
      "R$ 1800 de lucro bruto sobre R$ 6000 de receita líquida dão margem de 30%.",
      "A $1,800 gross profit on $6,000 net sales yields a 30% gross margin.",
    ],
    formula: ["1800 ÷ 6000 × 100 = 30%", "1800 ÷ 6000 × 100 = 30%"],
  },
  {
    group: 5,
    name: ["Lucro líquido", "Net income"],
    definition: [
      "Resultado final do período após custos, despesas, resultado financeiro e tributos aplicáveis.",
      "Bottom-line earnings after costs, expenses, financing results and applicable taxes.",
    ],
    example: [
      "Se todas as receitas somam R$ 15000 e os gastos reconhecidos R$ 13200, sobram R$ 1800.",
      "Total income of $15,000 less $13,200 in recognized costs and expenses leaves $1,800.",
    ],
    formula: ["15000 − 13200 = 1800", "15000 − 13200 = 1800"],
  },
  {
    group: 5,
    name: ["Margem líquida", "Net profit margin"],
    definition: [
      "Parcela da receita líquida que se converte em lucro final após todas as despesas.",
      "Percentage of net sales retained as earnings after all expenses.",
    ],
    example: [
      "Uma loja com lucro líquido de R$ 750 e receita líquida de R$ 10000 tem margem de 7,5%.",
      "A retailer earning $750 on $10,000 net sales has a 7.5% margin.",
    ],
    formula: ["750 ÷ 10000 × 100 = 7,5%", "750 ÷ 10000 × 100 = 7.5%"],
  },
  {
    group: 5,
    name: ["Markup", "Markup percentage"],
    definition: [
      "Acréscimo percentual calculado sobre o custo para chegar ao preço de venda.",
      "Percentage added to cost when setting a selling price. The denominator is unit cost.",
    ],
    example: [
      "Um produto de custo R$ 40 vendido por R$ 60 tem markup de 50%.",
      "A $40 item sold for $60 carries a 50% markup.",
    ],
    formula: ["(60 − 40) ÷ 40 × 100 = 50%", "(60 − 40) ÷ 40 × 100 = 50%"],
  },
  {
    group: 5,
    name: ["Capital de giro líquido", "Net working capital"],
    definition: [
      "Diferença entre ativos e passivos circulantes. Estoque pode demorar a virar caixa.",
      "Current assets minus current liabilities. Inventory may take time to convert to cash.",
    ],
    example: [
      "R$ 23000 em ativos circulantes e R$ 17000 em obrigações correntes deixam R$ 6000.",
      "Current assets of $23,000 against $17,000 due short term leave $6,000.",
    ],
    formula: ["23000 − 17000 = 6000", "23000 − 17000 = 6000"],
  },
  {
    group: 5,
    name: ["Giro de estoque", "Inventory turnover"],
    definition: [
      "Número de renovações do estoque médio a custo durante o período de análise.",
      "How many times average inventory at cost is sold over a period.",
    ],
    example: [
      "Custo anual das mercadorias de R$ 72000 sobre estoque médio de R$ 12000 indica seis giros.",
      "Annual cost of goods sold of $72,000 on $12,000 average inventory implies six turns.",
    ],
    formula: ["72000 ÷ 12000 = 6", "72000 ÷ 12000 = 6"],
  },
  {
    group: 5,
    name: ["Depreciação linear", "Straight-line depreciation"],
    definition: [
      "Distribuição uniforme do custo depreciável ao longo da vida útil estimada do bem.",
      "Equal allocation of an asset’s depreciable cost across its estimated useful life.",
    ],
    example: [
      "Máquina de R$ 11000 com residual de R$ 1000 e vida útil de cinco anos gera R$ 2000 anuais de depreciação contábil.",
      "Equipment costing $11,000 with $1,000 salvage value over five years incurs $2,000 annual book depreciation.",
    ],
    formula: ["(11000 − 1000) ÷ 5 = 2000", "(11000 − 1000) ÷ 5 = 2000"],
  },
  {
    group: 5,
    name: ["Retorno sobre patrimônio", "Return on equity"],
    definition: [
      "O ROE relaciona lucro líquido do período ao patrimônio líquido médio. Dívidas podem influenciar a leitura.",
      "ROE relates net income to average shareholders’ equity. Leverage can magnify the ratio.",
    ],
    example: [
      "Lucro anual de R$ 12000 sobre patrimônio médio de R$ 100000 corresponde a 12%.",
      "Annual earnings of $12,000 on average equity of $100,000 imply 12% ROE.",
    ],
    formula: ["12000 ÷ 100000 × 100 = 12%", "12000 ÷ 100000 × 100 = 12%"],
  },
];
const slug = (name: string) =>
  name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
export const dictionaryPairs = terms.map(
  ({ name }) =>
    [
      "glossario/" + slug(name[0]) + "/",
      "en/glossary/" + slug(name[1]) + "/",
    ] as const,
);
export const groups = [
  ["Finanças pessoais", "Personal finance"],
  ["Crédito", "Credit"],
  ["Juros e renda fixa", "Interest and fixed income"],
  ["Bolsa e investimentos", "Investing"],
  ["Economia", "Economics"],
  ["Empresas", "Business"],
];
