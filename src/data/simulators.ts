import { portalLinks } from "../lib/portal";
import { planningTools } from "./planning-tools";

export const simulators = {
  "quitacao-de-dividas": {
    title: "Calculadora de quitação de dívidas e amortização",
    description:
      "Simule a quitação da sua dívida e veja quanto pode economizar em juros e meses ao pagar um valor extra por mês.",
    fields: [
      {
        id: "debt",
        label: "Saldo atual da dívida (R$)",
        min: 1,
        example: "10.000,00",
      },
      { id: "rate", label: "Juros mensais (%)", min: 0, example: "1,5" },
      {
        id: "payment",
        label: "Parcela atual (R$)",
        min: 1,
        example: "500,00",
        mode: "payment",
      },
      {
        id: "term",
        label: "Prazo restante (meses)",
        min: 1,
        example: "24",
        mode: "term",
        whole: true,
      },
      {
        id: "extra",
        label: "Amortização extra mensal (R$, opcional)",
        min: 0,
        example: "0,00",
      },
    ],
    method:
      "Informe o saldo devedor e a taxa mensal. Escolha a parcela ou o prazo restante. Com prazo, calculamos uma prestação fixa pela tabela Price. A cada mês, aplicamos os juros ao saldo e descontamos a prestação e o extra no fim do mês. A última parcela é ajustada ao saldo. Não incluímos tarifas, seguros ou multas.",
  },
  "custo-de-racao": {
    title: "Calculadora de custo de ração e conversão alimentar",
    description:
      "Informe o preço da ração por quilo ou por saca. Calcule o consumo do lote, o custo por animal e quanto gasta por quilo de peso ganho.",
    fields: [
      {
        id: "animals",
        label: "Animais no lote",
        min: 1,
        whole: true,
        example: "50",
      },
      {
        id: "intake",
        label: "Consumo por animal (kg/dia)",
        min: 0.000001,
        example: "0,125",
      },
      {
        id: "days",
        label: "Período (dias)",
        min: 1,
        whole: true,
        example: "30",
      },
      {
        id: "kgPrice",
        label: "Preço por kg (R$)",
        min: 1,
        mode: "kg",
        example: "2,50",
      },
      {
        id: "bagPrice",
        label: "Preço por saca (R$)",
        min: 1,
        mode: "bag",
        example: "125,00",
      },
      {
        id: "weight",
        label: "Peso da saca (kg, opcional para preço por kg)",
        min: 0.000001,
        example: "50",
      },
      {
        id: "gain",
        label: "Ganho de peso por animal no período (kg)",
        min: 0.000001,
        example: "1,8",
      },
    ],
    method:
      "Informe as médias por animal. Multiplicamos o consumo diário pelo lote e pelos dias. Para converter em sacas, informe o peso da embalagem. O custo considera a fração consumida. A conversão alimentar divide a ração consumida pelo peso ganho pelo lote.",
  },
  "parcela-ou-a-vista": {
    title: "Calculadora de parcela ou à vista",
    description:
      "Compare o total das parcelas com o preço à vista e veja a diferença em reais e em percentual.",
    fields: [
      { id: "cash", label: "Preço à vista", min: 1 },
      { id: "payment", label: "Valor de cada parcela", min: 1 },
      { id: "count", label: "Número de parcelas", min: 1, whole: true },
    ],
    method:
      "Multiplicamos o valor da parcela pelo número de pagamentos. O percentual compara esse total com o preço à vista. Para simular um empréstimo, use o valor líquido recebido no campo do preço à vista. Os juros mensais implícitos pressupõem parcelas fixas e mensais, sem entrada, com a primeira em um mês. A taxa é uma estimativa a partir dos valores informados e não equivale ao custo efetivo total (CET) do contrato.",
  },
  "reserva-de-emergencia": {
    title: "Calculadora de reserva de emergência",
    description:
      "Estime a reserva necessária, quanto falta e quanto separar por mês.",
    fields: [
      { id: "expenses", label: "Despesas essenciais mensais", min: 1 },
      {
        id: "months",
        label: "Meses de despesas a cobrir",
        min: 1,
        whole: true,
      },
      { id: "saved", label: "Valor já reservado", min: 0, value: "0" },
      {
        id: "deadline",
        label: "Meses para juntar o que falta",
        min: 1,
        whole: true,
      },
    ],
    method:
      "Multiplicamos as despesas mensais pelos meses de cobertura. Subtraímos o saldo já reservado e dividimos o restante pelo prazo escolhido. O aporte é arredondado para cima ao centavo, sem considerar rendimento ou inflação.",
  },
  "corte-de-gastos": {
    title: "Simulador de corte de gastos",
    description:
      "Veja o que sobra no mês antes e depois de reduzir uma despesa recorrente.",
    fields: [
      { id: "income", label: "Renda líquida mensal", min: 0 },
      { id: "expenses", label: "Despesas mensais atuais", min: 0 },
      { id: "cut", label: "Redução mensal planejada", min: 0 },
    ],
    method:
      "Subtraímos as despesas da renda líquida. O corte reduz as despesas, e a projeção anual multiplica a redução por 12. A projeção presume que o corte se repete todos os meses.",
  },
  "orcamento-mensal": {
    title: "Simulador de orçamento mensal",
    description:
      "Some gastos fixos e variáveis e veja se a meta de economia cabe na sua renda.",
    fields: [
      { id: "income", label: "Renda líquida mensal", min: 1 },
      { id: "fixed", label: "Gastos fixos do mês", min: 0 },
      { id: "variable", label: "Gastos variáveis do mês", min: 0 },
      { id: "savings", label: "Meta de economia mensal", min: 0, value: "0" },
    ],
    method:
      "Use a renda que chega à sua conta após os descontos. Some aluguel e outras contas fixas em um campo e despesas variáveis, como mercado e transporte, no outro. O saldo é a renda menos esses dois grupos. Descontamos a meta de economia separadamente para mostrar quanto ainda sobra ou falta no mês.",
  },
} satisfies Record<
  string,
  {
    title: string;
    description: string;
    method: string;
    fields: {
      id: string;
      label: string;
      min: number;
      whole?: boolean;
      value?: string;
      example?: string;
      mode?: string;
    }[];
  }
>;

export type Simulator = keyof typeof simulators;

export const newTools = [
  ...portalLinks,
  ...Object.entries(simulators).map(([slug, tool]) => ({
    id: `ferramenta:${slug}`,
    title: tool.title,
    path: `ferramentas/${slug}/`,
    description: tool.description,
  })),
  ...Object.entries(planningTools).map(([slug, tool]) => ({
    id: `ferramenta:${slug}`,
    title: tool.title,
    path: `ferramentas/planejamento/${slug}/`,
    description: tool.description,
  })),
];
