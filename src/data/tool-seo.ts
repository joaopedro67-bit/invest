import { expansion } from "./expansion.ts";
// Metadados editoriais de cada ferramenta, separados dos títulos de navegação.
export const toolSeo: Record<string, { title: string; description: string }> = {
  ...Object.fromEntries(
    expansion.map(({ tool }) => [
      tool.slug,
      { title: tool.title, description: tool.description },
    ]),
  ),
  "custo-anual-carro": {
    title: "Quanto custa manter um carro? Seguro, IPVA e custo por km",
    description:
      "Some combustível, seguro, IPVA informado e revisão. Estime o gasto anual do carro e quanto cada quilômetro custa sem incluir depreciação.",
  },
  "custos-compra-imovel": {
    title: "Compra de imóvel: quanto falta pagar na assinatura?",
    description:
      "Some entrada, ITBI e cartório com os valores que você apurou. Desconte o sinal já pago e veja quanto reservar para fechar a compra do imóvel.",
  },
  "hora-freelancer": {
    title: "Quanto cobrar por hora como freelancer? Calcule sua tarifa",
    description:
      "Calcule o valor da hora freelancer com retirada mensal, despesas e horas faturáveis. Veja como o tempo sem cobrança afeta seu orçamento.",
  },
  "taxa-marketplace": {
    title: "Taxas de marketplace: calcule quanto sobra por venda",
    description:
      "Desconte comissão, tarifa fixa e frete do vendedor. Veja o repasse líquido de uma venda e o total de taxas com os valores do seu contrato.",
  },
  "vazamento-agua": {
    title: "Vazamento de água: calcule litros perdidos e custo mensal",
    description:
      "Meça o vazamento em litros por hora e estime o desperdício em reais por dia ou mês com a tarifa por mil litros da sua conta.",
  },
  "latas-tinta": {
    title: "Quantas latas de tinta comprar para duas demãos?",
    description:
      "Calcule latas de tinta e custo da pintura com área líquida das paredes, número de demãos e rendimento por lata. Veja como descontar portas e janelas.",
  },
  "feno-materia-seca": {
    title: "Custo do feno por kg de matéria seca | Calculadora",
    description:
      "Compare o custo real de dois fardos de feno com pesos e umidades diferentes. Calcule os quilos de matéria seca e o preço por kg seco.",
  },
  "secagem-graos": {
    title: "Secagem de grãos: calcule peso final e perda de água",
    description:
      "Informe o peso e as umidades inicial e final para estimar quantos quilos restam após a secagem dos grãos, mantendo a matéria seca.",
  },
  "tempo-irrigacao": {
    title: "Tempo de irrigação por vazão, lâmina e área em hectares",
    description:
      "Converta hectares e milímetros em litros e calcule o tempo de irrigação em minutos e horas pela vazão total do setor.",
  },
  "capacidade-silo": {
    title: "Capacidade de silo cilíndrico em toneladas e m³",
    description:
      "Estime o volume e o peso de grãos em silo cilíndrico com diâmetro, altura preenchida e densidade. Converta o resultado de kg para toneladas.",
  },
  "agua-animais": {
    title: "Consumo de água dos animais por dia",
    description:
      "Informe o consumo observado por cabeça e estime quantos litros de água o rebanho usa por dia e no período escolhido.",
  },
  "ciclo-caixa": {
    title: "Ciclo de caixa e antecipação de recebíveis por parcela",
    description:
      "Compare prazos de estoque, recebimento e pagamento. Simule o desconto de cada parcela do cartão para estimar o caixa disponível hoje.",
  },
  "bruto-para-liquido-alvo": {
    title: "Salário bruto para receber o líquido desejado: simulador",
    description:
      "Informe o líquido que deseja e a retenção estimada. Veja o bruto necessário e quanto fica retido, sem usar uma tabela automática de folha.",
  },
  "preco-embalagens": {
    title: "Qual embalagem compensa? Compare o preço por kg",
    description:
      "Digite preço e peso em gramas de duas embalagens. Compare o custo por quilo e veja se o pacote maior realmente economiza dinheiro.",
  },
  "comissao-vendas": {
    title: "Comissão de vendas e taxa de maquininha: quanto cobrar?",
    description:
      "Calcule a comissão de uma venda e descubra o preço para receber um valor líquido após desconto percentual e tarifa fixa da maquininha.",
  },
  "area-por-orcamento": {
    title: "Quantos m² posso construir com meu orçamento?",
    description:
      "Estime a área que cabe no orçamento. Calcule o volume de concreto para laje ou contrapiso e os blocos de uma parede descontando portas e janelas.",
  },
  "caixas-piso": {
    title: "Calculadora de caixas de piso para dois cômodos",
    description:
      "Calcule quantas caixas de piso comprar para dois cômodos, incluindo reserva para cortes. Compare custo da compra conjunta com caixas separadas.",
  },
  "arrendamento-rural": {
    title: "Calculadora de arrendamento rural por safra",
    description:
      "Converta o arrendamento em sacas por hectare para reais por safra. Informe a área, o preço da saca e o número de safras e veja o custo total.",
  },
  aposentadoria: {
    title: "Simulador de aposentadoria complementar",
    description:
      "Estime o capital para uma renda complementar na aposentadoria usando hipóteses de retorno real.",
  },
  "cdb-lci-lca": {
    title: "Simulador de CDB, LCI e LCA com rendimento líquido",
    description:
      "Simule quanto R$ 10 mil ou outro valor podem render em CDB, LCI ou LCA. Informe a taxa e o prazo para estimar o saldo líquido no vencimento.",
  },
  "comparador-renda-fixa": {
    title: "Comparador de renda fixa líquida",
    description:
      "Compare duas aplicações de renda fixa com o mesmo aporte e prazo. Informe as taxas anuais e veja a diferença entre os saldos após impostos.",
  },
  "consumo-combustivel": {
    title: "Calculadora de consumo de combustível",
    description:
      "Calcule quanto custa cada quilômetro rodado e o gasto total com gasolina, etanol ou diesel usando distância, km por litro e preço na bomba.",
  },
  "custo-arroba": {
    title: "Calculadora de custo da arroba do boi",
    description:
      "Calcule as arrobas de carcaça e o custo em R$/@ com peso vivo e rendimento. Veja o efeito de passar de 54% para 50% no mesmo lote.",
  },
  "aluguel-ou-compra": {
    title: "Simulador de aluguel ou compra de imóvel",
    description:
      "Calcule o novo aluguel pelo IPCA ou IGP-M acumulado informado e compare o desembolso de alugar ou comprar no mesmo prazo.",
  },
  assinaturas: {
    title: "Calculadora de gastos com assinaturas",
    description:
      "Some assinaturas mensais e anuais. Veja o gasto total em um ano e quanto economizaria ao reduzir despesas recorrentes.",
  },
  consorcio: {
    title: "Simulador de Consórcio: parcela e custo da carta",
    description:
      "Calcule a parcela média de uma carta de carro ou imóvel com administração, reserva e seguro. Compare prazos antes dos reajustes.",
  },
  "custo-silagem": {
    title: "Calculadora de custo da silagem por tonelada",
    description:
      "Calcule o custo por tonelada de silagem aproveitável. Compare o efeito de diferentes perdas sobre a quantidade disponível e o custo por tonelada.",
  },
  "custo-producao-unitario": {
    title: "Calculadora de custo de produção unitário",
    description:
      "Some custos fixos e variáveis do lote e divida só pelas unidades aproveitáveis. Veja como os refugos alteram o custo de cada peça vendável.",
  },
  "custo-construcao": {
    title: "Calculadora de custo de construção por m²",
    description:
      "Estime o orçamento da construção usando área, custo por metro quadrado e despesas adicionais da obra.",
  },
  "descontos-progressivos": {
    title: "Calculadora de descontos sucessivos",
    description:
      "Calcule o preço final após descontos progressivos e veja a redução efetiva em relação ao valor original.",
  },
  "decimo-terceiro": {
    title: "Calculadora de décimo terceiro salário",
    description:
      "Estime o décimo terceiro proporcional aos meses trabalhados e considere adiantamentos e descontos informados.",
  },
  "depreciacao-linear": {
    title: "Calculadora de depreciação linear",
    description:
      "Estime a depreciação de um bem pela vida útil, valor de aquisição e valor residual em uma simulação gerencial.",
  },
  "divisao-despesas": {
    title: "Calculadora para dividir despesas",
    description:
      "Divida uma despesa entre várias pessoas e descubra a parcela de cada uma, com ajuste dos centavos restantes.",
  },
  "custo-viagem": {
    title: "Calculadora de custo de viagem",
    description:
      "Some combustível, pedágios e gastos compartilhados para estimar o custo total da viagem e por pessoa. Use sua distância de ida e volta e o pedágio informado.",
  },
  "diesel-rural": {
    title: "Calculadora de diesel por hectare",
    description:
      "Use horas de operação, litros por hora, área trabalhada e preço do diesel para estimar o gasto do trator em R$/ha.",
  },
  "descontos-porcentagens": {
    title: "Calculadora de porcentagem e desconto",
    description:
      "Descubra quanto vale uma porcentagem e calcule o preço com desconto ou acréscimo gratuitamente.",
  },
  "duracao-estoque-racao": {
    title: "Calculadora de duração do estoque de ração",
    description:
      "Calcule quantos dias a ração vai durar e quanto falta até a entrega. Inclua sacas abertas, peso por saca e consumo diário por animal.",
  },
  "emprestimo-pessoal": {
    title: "Simulador de empréstimo pessoal",
    description:
      "Simule a prestação e o total pago. Confira o CET anual estimado usando o crédito líquido recebido, o valor das parcelas e o intervalo em dias.",
  },
  "energia-eletrica": {
    title: "Calculadora de consumo de energia elétrica",
    description:
      "Converta watts e horas de uso em kWh por mês. Informe a tarifa da sua conta para estimar quanto um ou mais aparelhos custam em reais.",
  },
  "equilibrio-rural": {
    title: "Calculadora de ponto de equilíbrio rural",
    description:
      "Calcule quantas sacas por hectare cobrem os custos fixos usando preço de venda e custo variável por saca. Veja como o frete altera o resultado.",
  },
  "energia-solar": {
    title: "Simulador de energia solar e retorno",
    description:
      "Estime a economia na conta de luz e o prazo simples de recuperação do investimento em energia solar.",
  },
  ferias: {
    title: "Calculadora de férias e adicional de 1/3",
    description:
      "Calcule as férias proporcionais aos dias de descanso e o terço constitucional. Veja o total bruto antes dos descontos, sem venda de dias.",
  },
  "financiamento-veiculos": {
    title: "Simulador de financiamento de veículos",
    description:
      "Compare prestação e juros do veículo. Para o IPVA RS 2027, informe base tributável, alíquota e desconto para estimar a despesa sem usar a placa.",
  },
  "financiamento-imobiliario": {
    title: "Simulador de financiamento imobiliário",
    description:
      "Estime os pagamentos de um financiamento imobiliário usando preço, entrada, taxa e prazo da simulação.",
  },
  "funcionario-clt": {
    title: "Calculadora de custo de funcionário CLT",
    description:
      "Estime o custo anual e a média mensal por funcionário com salário, 13º, adicional de férias, FGTS, benefícios e encargos informados.",
  },
  fgts: {
    title: "Calculadora de depósito do FGTS",
    description:
      "Estime os depósitos do FGTS a partir das bases salariais e do período informado.",
  },
  "hectares-alqueires": {
    title: "Conversor de hectares, alqueires e m²",
    description:
      "Converta medidas de área rural entre hectares, alqueires e metros quadrados usando a definição de alqueire escolhida.",
  },
  "gasolina-etanol": {
    title: "Gasolina ou etanol? Calculadora de custo por km",
    description:
      "Compare preços e consumo do veículo para estimar qual combustível custa menos por quilômetro.",
  },
  "horas-extras": {
    title: "Calculadora de horas extras de 50% e 100%",
    description:
      "Informe salário, divisor mensal, horas e adicional para calcular a hora normal, a hora extra e o total bruto. Veja como somar dois adicionais.",
  },
  importacao: {
    title: "Calculadora de impostos de importação",
    description:
      "Estime o total em reais de uma compra internacional com frete e seguro. Compare Remessa Conforme e fora do programa com o mesmo câmbio e ICMS.",
  },
  "independencia-financeira": {
    title: "Simulador de independência financeira",
    description:
      "Estime o patrimônio necessário para uma retirada mensal hipotética usando as premissas da simulação.",
  },
  "juros-cartao": {
    title: "Calculadora de juros do cartão de crédito",
    description:
      "Estime encargos sobre o saldo do cartão com a taxa e as condições informadas. Confira o custo antes de comparar alternativas.",
  },
  irpf: {
    title: "Simulador de IRPF anual",
    description:
      "Estime o imposto de renda anual no cenário informado e consulte as premissas do cálculo.",
  },
  "lotacao-pastagem": {
    title: "Calculadora de lotação de pastagem em UA/ha",
    description:
      "Calcule cabeças por hectare e unidades animais por hectare usando área, número de animais e peso médio.",
  },
  "lucro-hectare": {
    title: "Calculadora de lucro por hectare",
    description:
      "Veja custo, receita e lucro por hectare com os totais da safra. Confira um exemplo de quantas sacas por hectare cobrem os gastos.",
  },
  "lucro-bovinos": {
    title: "Calculadora de lucro de bovinos por cabeça e lote",
    description:
      "Informe o tamanho do lote, a compra e a venda por cabeça e o custeio. Veja se há lucro ou prejuízo e o preço mínimo de venda por boi para cobrir os custos.",
  },
  "maquinas-agricolas": {
    title: "Calculadora de custo de máquinas agrícolas",
    description:
      "Estime o custo por hora do trator e o total do serviço com depreciação, operação e manutenção. Compare máquinas com vidas úteis diferentes.",
  },
  "margem-lucro": {
    title: "Calculadora de margem de lucro",
    description:
      "Calcule a margem sobre a receita líquida após custos e despesas. Entenda por que adicionar 25% ao custo não dá 25% de margem.",
  },
  mei: {
    title: "Calculadora de DAS do MEI",
    description:
      "Simule o DAS de 2026 por atividade e meses ativos. Confira a parcela previdenciária do MEI comum em 2027 e saiba onde consultar a guia completa.",
  },
  "mudanca-cidade": {
    title: "Calculadora de custo de mudança de cidade",
    description:
      "Some frete, instalação, estadia temporária e imprevistos. Estime quanto separar para mudar de cidade e planeje quanto guardar por mês.",
  },
  "plantio-hectare": {
    title: "Calculadora de custo de plantio por hectare",
    description:
      "Calcule o custo de plantio total e em R$/ha com sementes, adubo, máquinas e mão de obra. Compare áreas e leve o resultado para o orçamento da safra.",
  },
  "producao-leiteira": {
    title: "Calculadora de produção leiteira e custo por litro",
    description:
      "Estime o volume mensal de leite, o custo por litro e a margem do rebanho. Compare como mudanças no preço do leite e nas despesas afetam o resultado.",
  },
  "produtividade-graos": {
    title: "Sacas por hectare: calcule a produtividade em sc/ha",
    description:
      "Converta a colheita de soja, milho ou trigo em kg/ha e sacas por hectare. Ajuste o peso da saca e confira um exemplo com 12 hectares.",
  },
  poupanca: {
    title: "Simulador de rendimento da poupança",
    description:
      "Estime o saldo da poupança com valor depositado, Selic, TR e prazo em meses, considerando aniversários completos.",
  },
  "preco-venda": {
    title: "Calculadora de preço de venda com margem",
    description:
      "Descubra quanto cobrar para obter 30% de margem ou outro percentual. Inclua o custo unitário, as taxas e os tributos que incidem sobre a venda.",
  },
  "reajuste-salarial": {
    title: "Calculadora de reajuste salarial",
    description:
      "Calcule o novo salário bruto, o aumento em reais e o ganho real frente à inflação. Simule seu reajuste percentual gratuitamente.",
  },
  rescisao: {
    title: "Calculadora de rescisão trabalhista",
    description:
      "Estime as verbas rescisórias usando o salário e as informações do vínculo, com as limitações explicadas na ferramenta.",
  },
  "retorno-empresarial": {
    title: "Calculadora de retorno do investimento (ROI)",
    description:
      "Calcule o retorno estimado do capital investido a partir do lucro do período e do investimento realizado.",
  },
  "sac-price": {
    title: "Simulador SAC e Price: compare parcelas",
    description:
      "Compare SAC e Price com a mesma entrada, taxa mensal e prazo. Veja a diferença na primeira prestação e nos juros pagos ao longo do financiamento.",
  },
  "seguro-desemprego": {
    title: "Calculadora de seguro-desemprego",
    description:
      "Estime o valor da parcela do seguro-desemprego com os salários informados e a tabela indicada na metodologia.",
  },
  "tesouro-direto": {
    title: "Tesouro Direto Prefixado: simulador de rendimento líquido",
    description:
      "Simule R$ 10 mil ou outro valor no Tesouro Prefixado sem cupons. Compare o rendimento bruto com o saldo após IR e custos até o vencimento.",
  },
  "salario-liquido": {
    title: "Calculadora de salário líquido (INSS e IRRF)",
    description:
      "Quanto cai na conta? Informe o salário bruto, os dependentes e outros descontos para estimar o salário líquido mensal e conferir cada dedução.",
  },
  "transporte-producao": {
    title: "Calculadora de custo de transporte da produção",
    description:
      "Calcule quantas viagens a safra exige, o valor total do frete e o custo por tonelada com capacidade do caminhão, distância e extras.",
  },
  "corte-de-gastos": {
    title: "Calculadora de economia com corte de gastos",
    description:
      "Veja quanto economizaria reduzindo uma despesa mensal e compare a projeção de economia ao longo de um ano.",
  },
  "custo-de-racao": {
    title: "Calculadora de custo de ração por animal e lote",
    description:
      "Informe o consumo diário, o número de animais, os dias e o preço por kg ou saca. Veja quanto o lote consome e quanto custa a ração por animal e no total.",
  },
  "juros-compostos": {
    title: "Calculadora de juros compostos com aportes",
    description:
      "Simule juros compostos com valor inicial, aportes mensais e taxa de retorno. Veja capital investido, juros e saldo estimado.",
  },
  "meta-financeira": {
    title: "Calculadora de meta financeira mensal",
    description:
      "Informe sua meta, o saldo já guardado e o prazo. Calcule o aporte mensal ou descubra quantos meses faltam com um valor fixo, sem juros.",
  },
  "orcamento-mensal": {
    title: "Calculadora de orçamento mensal pessoal",
    description:
      "Some despesas fixas e variáveis, compare com a renda e veja quanto sobra após a meta de economia mensal.",
  },
  "parcela-ou-a-vista": {
    title: "Calculadora de compra à vista ou parcelada",
    description:
      "Compare o preço à vista com a soma das parcelas e veja a diferença em reais. Confira se parcelar sem juros custa mais do que pagar agora.",
  },
  "conversor-de-unidades": {
    title: "Conversor agrícola: sacas para kg, arrobas e dúzias",
    description:
      "Converta sacas em quilos com o peso da embalagem. Compare custo por kg, saca ou arroba e converta dúzias e caixas na mesma ferramenta.",
  },
  "inflacao-e-poder-de-compra": {
    title: "Calculadora de inflação e poder de compra",
    description:
      "Estime a perda de poder de compra e o rendimento necessário para acompanhar a inflação em um período.",
  },
  "reserva-de-emergencia": {
    title: "Calculadora de reserva de emergência",
    description:
      "Escolha quantos meses de despesas essenciais quer cobrir. Desconte o saldo reservado e calcule quanto guardar por mês para chegar à meta.",
  },
  "perdas-na-criacao": {
    title: "Simulador de perdas e mortalidade animal",
    description:
      "Estime unidades restantes e impacto das perdas no custo unitário e no saldo de um lote.",
  },
  "quitacao-de-dividas": {
    title: "Calculadora de quitação de dívidas e amortização",
    description:
      "Simule uma amortização extra mensal e compare juros e prazo com a parcela atual. Veja como o pagamento adicional reduz o saldo devedor.",
  },
  "criacao-e-engorda": {
    title: "Simulador de criação e engorda de animais",
    description:
      "Estime peso final, consumo de ração, custos e saldo de bovinos e outros animais usando as premissas do seu lote. Simule gratuitamente.",
  },
};
