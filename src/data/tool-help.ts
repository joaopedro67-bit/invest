import { expansion } from "./expansion.ts";
export const help: Record<string, [string, string, string?]> = {
  ...Object.fromEntries(
    expansion.map(({ tool }) => [
      tool.slug,
      ["Que cuidado tomar ao simular?", tool.method.split(". ").at(-1)],
    ]),
  ),
  "duracao-estoque-racao": [
    "Uma fração de dia cobre a próxima alimentação?",
    "Depende do tamanho da refeição. Com 375 kg disponíveis e consumo de 20 kg por dia, sobram 15 kg após 18 dias completos. Para chegar ao fim do dia 20 faltam 25 kg. Se a loja vende apenas sacas de 50 kg, compre uma e registre os 25 kg restantes no próximo inventário.",
  ],
  "area-por-orcamento": [
    "Posso comparar duas propostas pelo preço por metro quadrado?",
    "Confira se ambas incluem fundação, acabamento e mão de obra. Se uma proposta já inclui o projeto, retire esse item das despesas extras antes de comparar a área. Use preços da mesma região e do mesmo mês.",
  ],
  "mudanca-cidade": [
    "Como interpretar a estimativa?",
    "Some os desembolsos únicos da mudança. Separe cauções recuperáveis dos gastos definitivos.",
  ],
  "retorno-empresarial": [
    "Como interpretar a estimativa?",
    "Divida o lucro do período pelo capital aplicado. Compare projetos com o mesmo horizonte.",
  ],
  "depreciacao-linear": [
    "Como interpretar a estimativa?",
    "Distribua a diferença entre aquisição e valor residual pela vida útil. Estimativa gerencial antes de efeitos fiscais.",
  ],
  "divisao-despesas": [
    "Como interpretar a estimativa?",
    "Divisão igual em centavos. Distribua os centavos restantes entre participantes distintos.",
  ],
  "custo-producao-unitario": [
    "Como interpretar a estimativa?",
    "Rateie os gastos do lote sobre as unidades que podem ser vendidas, descontando refugos.",
  ],
  "descontos-progressivos": [
    "Como interpretar a estimativa?",
    "Cada desconto incide sobre o saldo da etapa anterior.",
  ],

  "custo-construcao": [
    "Qual referência usar?",
    "Consulte o SINAPI do estado e mês da obra. Confira se terreno, projetos e licenças já estão no orçamento.",
  ],
  "margem-lucro": [
    "A margem pode ser negativa?",
    "Sim. Quando os gastos superam a receita, o sinal negativo mostra o prejuízo por cem reais vendidos.",
  ],
  "preco-venda": [
    "Margem é igual a acréscimo?",
    "A margem usa o preço como base. Um item de R$ 60 vendido por R$ 100 tem margem de 40% antes das taxas.",
  ],
  "funcionario-clt": [
    "Que taxa informar?",
    "Use a carga efetiva do regime da empresa sem FGTS. O exemplo é hipotético e pode variar conforme a atividade.",
  ],
  importacao: [
    "O frete entra no limite?",
    "Sim. Some mercadoria, frete e seguro antes de verificar a faixa. Confira o ICMS do estado de destino.",
  ],
  consorcio: [
    "A primeira parcela garante a carta?",
    "A contemplação depende das regras de sorteio e lance do grupo. Confira também como o crédito será reajustado.",
  ],
  "emprestimo-pessoal": [
    "Onde entram as tarifas?",
    "Informe só despesas incluídas no financiamento. Se a taxa já incorpora esses valores, evite contá-los duas vezes.",
  ],
  "juros-cartao": [
    "Posso repetir o rotativo todo mês?",
    "O saldo só fica no rotativo até o vencimento seguinte. Pagamentos abaixo do mínimo podem gerar encargos diferentes.",
  ],
  "gasolina-etanol": [
    "Por que medir o consumo?",
    "O rendimento muda entre trânsito urbano e estrada. Compare trajetos semelhantes com cada combustível.",
  ],
  "energia-solar": [
    "A conta pode continuar chegando?",
    "Inclua na conta residual o custo de disponibilidade, a iluminação pública e os componentes tarifários não compensados.",
  ],
  aposentadoria: [
    "Por que usar retorno real?",
    "Para comparar o poder de compra da renda futura com suas despesas atuais, desconte inflação e custos do retorno.",
  ],
  "horas-extras": [
    "Como informar meia hora?",
    "Use 0,5 hora. Confira o divisor e o adicional da convenção coletiva antes de calcular.",
  ],
  "seguro-desemprego": [
    "O cálculo confirma meu direito?",
    "Não. Consulte o número de parcelas no requerimento. Outras modalidades, como emprego doméstico, seguem regras próprias.",
  ],
  irpf: [
    "Incluo o décimo terceiro?",
    "Não inclua rendas isentas ou tributadas exclusivamente na fonte. Separe o imposto correspondente ao ajuste anual.",
  ],
  mei: [
    "E se não houver vendas?",
    "O valor mensal é fixo enquanto o MEI estiver ativo. Verifique as guias de cada competência no PGMEI.",
  ],
  "juros-compostos": [
    "Quando o aporte começa a render?",
    "No início do mês ele participa dos juros daquele mês. No fim, só do próximo.",
    "Com R$ 1.000 iniciais e 1% ao mês sem aportes, dois meses dão R$ 1.020,10.",
  ],
  "meta-financeira": [
    "O prazo inclui juros?",
    "Não. O cálculo distribui o valor que falta entre os aportes.",
    "Uma meta de R$ 900 com R$ 300 já guardados requer seis aportes de R$ 100.",
  ],
  "reserva-de-emergencia": [
    "Devo incluir todas as despesas?",
    "Use os gastos que precisaria manter durante uma interrupção da renda.",
    "R$ 2.000 por mês por três meses equivalem a R$ 6.000.",
  ],
  "orcamento-mensal": [
    "Onde coloco a meta de economia?",
    "Informe a meta no campo separado para não descontá-la duas vezes.",
    "Renda de R$ 3.000 menos gastos de R$ 2.200 e meta de R$ 500 deixa R$ 300.",
  ],
  "corte-de-gastos": [
    "O corte precisa se repetir?",
    "A projeção anual supõe o mesmo corte em todos os meses.",
    "Reduzir R$ 45 por mês representa R$ 540 em um ano.",
  ],
  "quitacao-de-dividas": [
    "Por que uma parcela pode não quitar a dívida?",
    "Se o pagamento não supera os juros do mês, o saldo não diminui.",
    "Uma dívida de R$ 1.000 a 2% gera R$ 20 de juros no primeiro mês.",
  ],
  "parcela-ou-a-vista": [
    "O parcelamento sem juros pode sair mais caro?",
    "Sim, se existir um desconto exclusivo para pagamento à vista.",
    "Dez parcelas de R$ 100 superam o preço à vista de R$ 950 em R$ 50.",
  ],
  "custo-de-racao": [
    "Qual ganho de peso devo usar?",
    "Informe o ganho médio por animal no período, sem incluir o peso inicial.",
    "Uma saca de 50 kg por R$ 100 custa R$ 2 por kg. Se dez animais consomem 2 kg cada por dia, o lote usa 600 kg em 30 dias. São 12 sacas, R$ 1.200 pelo lote ou R$ 120 por animal. Com ganho individual de 15 kg no período, a conversão é de 4 kg de ração por kg ganho. Use o consumo medido no seu lote.",
  ],
  "criacao-e-engorda": [
    "Sacos e quilos são equivalentes?",
    "Só após aplicar o peso de cada embalagem. Verifique também a unidade de tempo.",
    "Um animal consumindo 15 kg por mês usa 0,3 saco de 50 kg em um mês.",
  ],
  "conversor-de-unidades": [
    "Uma caixa sempre tem a mesma quantidade?",
    "Não. Use a capacidade real da embalagem negociada.",
    "Uma caixa de 360 ovos equivale a 30 dúzias.",
  ],
  "perdas-na-criacao": [
    "Por que o custo unitário aumenta?",
    "Os gastos informados são distribuídos entre as unidades que restam.",
    "Com R$ 900 gastos e 90 unidades finais, o custo é R$ 10 por unidade.",
  ],
  "inflacao-e-poder-de-compra": [
    "O valor nominal diminui?",
    "Sem movimentação o número de reais fica igual, mas a quantidade de bens comprados pode mudar.",
    "Uma cesta de R$ 100 com alta de 5% passa a custar R$ 105.",
  ],
  "cdb-lci-lca": [
    "Posso digitar 110 para um título que paga 110% do CDI?",
    "Não. O campo pede uma taxa efetiva anual em porcentagem, não a fração do CDI.",
  ],
  "tesouro-direto": [
    "Este cálculo serve para venda antes do prazo?",
    "Não. Na venda antecipada o preço de mercado pode mudar o saldo, inclusive gerar perda.",
  ],
  "comparador-renda-fixa": [
    "Como ler uma diferença negativa?",
    "O produto B teve saldo líquido maior nas condições simuladas. Liquidez e risco não entram nessa diferença.",
  ],
  poupanca: [
    "Por que o prazo usa meses inteiros?",
    "A conta considera apenas aniversários completos, sem remuneração proporcional por dias.",
  ],
  "salario-liquido": [
    "Onde incluo vale e plano de saúde?",
    "Informe a parte descontada do pagamento em outros descontos, sem somar INSS ou IRRF novamente.",
  ],
  ferias: [
    "O valor é adicional ao salário integral?",
    "A remuneração dos dias de férias substitui o pagamento desses dias. O terço é mostrado à parte.",
  ],
  "decimo-terceiro": [
    "Como tratar a primeira parcela?",
    "Informe o adiantamento já recebido para descontá-lo do valor líquido anual.",
  ],
  rescisao: [
    "A multa está somada às verbas brutas?",
    "Não. A multa é exibida separadamente e usa a base rescisória informada, que pode diferir do saldo da conta.",
  ],
  fgts: [
    "Incluo o décimo terceiro em cada mês?",
    "Não. Informe a soma das bases adicionais do período uma única vez.",
  ],
  "financiamento-veiculos": [
    "Incluo a entrada no preço?",
    "Use o preço integral do veículo. O simulador desconta a entrada antes de calcular os juros.",
  ],
  "financiamento-imobiliario": [
    "O cálculo considera correção do saldo?",
    "O saldo é nominal. Atualizações por índices e seguros do contrato podem alterar as prestações.",
  ],
  "sac-price": [
    "Por que as primeiras parcelas diferem?",
    "No SAC a amortização é constante. Na Price o valor total da prestação é constante e a amortização varia.",
  ],
  "aluguel-ou-compra": [
    "O aluguel sobe durante a simulação?",
    "O aluguel é constante. Para testar uma média maior, guarde um cenário e recalcule.",
  ],
  "independencia-financeira": [
    "O capital estimado garante renda vitalícia?",
    "Não. A retirada é hipotética e não simula a sequência de ganhos e perdas.",
  ],
  "energia-eletrica": [
    "Como usar um aparelho que liga e desliga?",
    "Informe horas equivalentes em funcionamento efetivo ou use uma medição de consumo.",
  ],
  "consumo-combustivel": [
    "Como medir o rendimento?",
    "Divida os quilômetros percorridos pelos litros necessários para completar o tanque até o mesmo nível.",
  ],
  "custo-viagem": [
    "Devo informar os custos por pessoa?",
    "Informe os gastos do grupo. O rateio é feito apenas ao final.",
  ],
  assinaturas: [
    "Como tratar um plano anual?",
    "Inclua o preço anual integral apenas no campo de planos anuais.",
  ],
  "reajuste-salarial": [
    "Qual inflação usar?",
    "Escolha a variação acumulada no mesmo intervalo do reajuste salarial.",
  ],
  "descontos-porcentagens": [
    "Dois descontos iguais se somam?",
    "A segunda redução incide no preço já descontado. Repita a conta com o novo preço.",
  ],
  "lucro-bovinos": [
    "Como incluir o custo do pasto?",
    "Some a parte do custeio atribuída ao lote durante a criação.",
  ],
  "custo-arroba": [
    "Uso o peso da carcaça ou do animal vivo?",
    "Use o peso vivo. O rendimento informado já faz a conversão para carcaça.",
  ],
  "producao-leiteira": [
    "Incluo vacas secas?",
    "Conte apenas as vacas em lactação para manter a média por animal compatível.",
  ],
  "lotacao-pastagem": [
    "A lotação indica quantos animais ainda cabem?",
    "Não. O cálculo mede a ocupação atual e não estima disponibilidade de pasto.",
  ],
  "plantio-hectare": [
    "Incluo os custos da colheita?",
    "Para isolar o plantio, use apenas despesas de implantação da lavoura.",
  ],
  "produtividade-graos": [
    "Uso a área plantada ou colhida?",
    "A conta usa a área efetivamente colhida. Use o mesmo critério ao comparar safras.",
  ],
  "arrendamento-rural": [
    "A cotação fica travada?",
    "O cenário usa o mesmo preço por saca em todas as safras. Teste preços diferentes separadamente.",
  ],
  "hectares-alqueires": [
    "Qual alqueire selecionar?",
    "Informe os metros quadrados correspondentes ao alqueire indicado no documento da área.",
  ],
  "custo-silagem": [
    "O custo é por tonelada de matéria seca?",
    "Não. É por tonelada de material aproveitável após as perdas indicadas.",
  ],
  "equilibrio-rural": [
    "Por que o volume mínimo é inteiro?",
    "A conta pressupõe unidades indivisíveis de venda e arredonda para cima.",
  ],
  "agua-animais": [
    "O resultado inclui limpeza das instalações?",
    "Não. O volume representa somente o consumo diário informado para cada animal.",
  ],
  "lucro-hectare": [
    "Como comparar duas áreas?",
    "Use a mesma safra e inclua as mesmas categorias de custos nas duas contas.",
  ],
  "maquinas-agricolas": [
    "Onde entra o combustível?",
    "Inclua o gasto por hora no custo de operação, sem somá-lo novamente ao total.",
  ],
  "diesel-rural": [
    "Posso somar máquinas diferentes?",
    "Use a média ponderada pelas horas trabalhadas ou calcule cada máquina separadamente.",
  ],
  "transporte-producao": [
    "A última viagem parcial custa menos?",
    "A simulação cobra o mesmo trajeto e extras em todas as viagens.",
  ],
};
