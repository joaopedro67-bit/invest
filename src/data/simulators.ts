import { planningTools } from "./planning-tools";

export const simulators = {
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
    }[];
  }
>;

export type Simulator = keyof typeof simulators;

export const newTools = [
  {
    id: "ferramenta:mercado",
    title: "Bolsa e cotações",
    path: "mercado/",
    description:
      "Consulte cotações em reais e explore dados de referência de câmbio, criptoativos e ações.",
  },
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
