// Exemplos ilustrativos e dúvidas específicas das ferramentas prioritárias.
export const priorityFaq: Record<string, [string, string][]> = {
  "produtividade-graos": [
    [
      "Como calcular sacas por hectare a partir dos quilos colhidos?",
      "Imagine uma colheita líquida de 43.200 kg em 12 hectares. Divida 43.200 por 12 para obter 3.600 kg/ha. Com sacas de 60 kg, o rendimento é de 60 sc/ha. Se o romaneio estiver em toneladas, multiplique por mil antes de preencher o peso.",
    ],
    [
      "Como comparar talhões de tamanhos diferentes?",
      "Some o peso líquido dos lotes e divida pela área total. Em 4 ha com 50 sc/ha e 8 ha com 65 sc/ha, são 720 sacas em 12 ha. A média ponderada é 60 sc/ha. A média simples de 57,5 daria o mesmo peso aos dois talhões.",
    ],
  ],
  "producao-leiteira": [
    [
      "Qual é o preço mínimo para cobrir os gastos?",
      "No exemplo de 3.600 litros e R$ 5.400 em gastos, o preço de equilíbrio é R$ 1,50 por litro. A R$ 2,00 por litro, a receita é R$ 7.200 e o saldo informado é R$ 1.800, antes de custos que tenham ficado fora da conta.",
    ],
    [
      "Quais custos incluir na produção de leite?",
      "Some alimentação, sanidade, energia, mão de obra e outros gastos atribuíveis ao período. Inclua parcelas de custos fixos quando quiser estimar o custo completo e registre as hipóteses de rateio.",
    ],
  ],
  "custo-de-racao": [
    [
      "Como preencher a calculadora de ração?",
      "Informe número de animais, consumo diário em kg por cabeça e duração em dias. Escolha preço por kg ou preço por saca com o peso da embalagem. Digite o ganho de peso médio de cada animal no mesmo período.",
    ],
    [
      "Como interpretar o custo por kg de ganho?",
      "Se o lote gastou R$ 1.200 em ração e ganhou 150 kg no total, o gasto alimentar foi de R$ 8 por kg ganho. Ele exclui as despesas de compra, sanidade e manejo.",
    ],
  ],
  "conversor-de-unidades": [
    [
      "Como converter sacas em quilos e comparar o preço?",
      "Multiplique a quantidade pelo peso de cada saca. Se 10 sacas de 50 kg custam R$ 900 no total, são 500 kg a R$ 1,80 por kg. Compare preços usando o peso da embalagem de cada fornecedor.",
    ],
  ],
  consorcio: [
    [
      "Como estimar a parcela de uma carta de R$ 60 mil?",
      "Com prazo de 60 meses e taxa de administração total de 15%, a carta mais a taxa somam R$ 69.000. Divida pelo prazo para estimar R$ 1.150 por mês antes de fundo de reserva, seguro e reajustes.",
    ],
    [
      "Como informar a taxa de administração?",
      "Use o percentual total previsto para o contrato, não o percentual mensal. Uma taxa de 15% sobre carta de R$ 50.000 representa R$ 7.500 antes dos demais encargos.",
    ],
    [
      "A parcela pode mudar depois da contratação?",
      "Sim. O crédito e a prestação podem sofrer reajustes conforme o contrato. A simulação mantém o valor da carta constante e não prevê a data de contemplação.",
    ],
  ],
  "plantio-hectare": [
    [
      "Como ratear um serviço de máquina entre talhões?",
      "Se um serviço de R$ 1.200 atende dois talhões por seis e duas horas, respectivamente, um rateio pelo tempo atribui R$ 900 ao primeiro e R$ 300 ao segundo.",
    ],
    [
      "O custo por hectare informa o lucro da safra?",
      "O cálculo mede a implantação da lavoura. Para estimar resultado da safra, reúna também os custos posteriores, perdas e receitas e use a calculadora de lucro por hectare.",
    ],
  ],
  "lucro-bovinos": [
    [
      "O resultado inclui a compra dos animais?",
      "Sim. A compra por cabeça é multiplicada pela quantidade informada e somada ao custeio do lote. Evite incluir a compra novamente no campo de custeio.",
    ],
    [
      "Como simular uma queda do preço de venda?",
      "Com 20 bovinos, uma queda de R$ 100 por cabeça reduz a receita em R$ 2.000. Salve o cenário inicial e recalcule com o novo preço, mantendo os demais dados.",
    ],
  ],
  "custo-arroba": [
    [
      "Como calcular 450 kg de peso vivo em arrobas de carcaça?",
      "Com rendimento hipotético de 52%, a carcaça equivale a 234 kg ou 15,6 arrobas de 15 kg. Se o custo acumulado é R$ 3.120, o custo por arroba é R$ 200.",
    ],
    [
      "Custo por arroba e cotação da arroba são iguais?",
      "O custo resulta dos gastos do lote divididos pelas arrobas de carcaça estimadas. A cotação é o preço negociado na venda. Compare ambos usando a mesma base de peso.",
    ],
  ],
  "criacao-e-engorda": [
    [
      "Como estimar o peso final de um bovino?",
      "Informe peso inicial, dias de criação e ganho médio diário por cabeça. Um animal de 300 kg ganhando 0,8 kg/dia durante 90 dias chega a 372 kg na hipótese de ganho constante.",
    ],
    [
      "Como estimar o saldo de uma engorda?",
      "Informe a compra do lote, alimentação, manejo, sanidade e frete, além do preço de venda por animal ou por kg de peso vivo. O saldo é a receita estimada menos esses gastos. Confira se o preço de venda usa a mesma base de peso.",
    ],
  ],
  "tesouro-direto": [
    [
      "Quanto rendem R$ 10 mil no Tesouro Prefixado em dois anos?",
      "Em um cenário ilustrativo de 10% ao ano, R$ 10.000 chegam a R$ 12.100 brutos em dois anos. Sem custos e com IR de 15% sobre o ganho de R$ 2.100, o saldo líquido estimado é de R$ 11.785.",
    ],
    [
      "Quais taxas devo informar no simulador?",
      "Informe a taxa prefixada anual da hipótese e os custos totais para o período. O cálculo não consulta preços de títulos nem projeta a cotação de venda antecipada.",
    ],
    [
      "Por que o saldo líquido difere do saldo bruto?",
      "A ferramenta calcula o rendimento antes dos descontos, aplica o imposto conforme o prazo e subtrai os custos informados. Confira as condições vigentes do título para uma operação real.",
    ],
  ],
  "reajuste-salarial": [
    [
      "Como calcular a diferença em reais do aumento?",
      "Multiplique o salário bruto anterior pelo percentual de reajuste dividido por cem. Um aumento de 5% sobre R$ 2.400 representa R$ 120, levando o bruto a R$ 2.520.",
    ],
    [
      "Reajuste de 5% com inflação de 5% é ganho real?",
      "Nesse cenário o ganho real é zero, porque salário e preços aumentaram na mesma proporção. O cálculo compara a inflação acumulada e o reajuste no mesmo período.",
    ],
  ],
};
