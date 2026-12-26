import { expansion } from "../data/expansion.ts";
export type Field = {
  label: string;
  example: number;
  min: number;
  max: number;
  integer: boolean;
  options?: string[];
  series?: number;
};
export type Values = Record<string, number>;
export type Tool = {
  slug: string;
  title: string;
  category: string;
  description: string;
  method: string;
  fields: Field[];
  calculate: (...args: number[]) => Values;
};
const field = (
  label: string,
  example: number,
  min = 0,
  max = 1e9,
  integer = false,
  series?: number,
): Field => ({ label, example, min, max, integer, series });
const money = (label: string, x: number, min = 0) =>
  field(label + " (R$)", x, min);
const positive = (label: string, x: number) => field(label, x, 0.000001);
const count = (label: string, x: number, max = 10000000, min = 1) =>
  field(label, x, min, max, true);
const option = (label: string, ...options: string[]): Field => ({
  ...count(label, 0, options.length - 1, 0),
  options,
});
const pct = (label: string, x: number, max = 100, series?: number) =>
  field(label + " (%)", x, 0, max, false, series);
const tools: Tool[] = [];
export function parsePortalInput(raw: string, field: Field) {
  const value = raw.trim();
  if (
    !/^-?(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,6})?$/.test(value) ||
    (field.label.endsWith("(R$)") && /,\d{3}/.test(value))
  )
    return NaN;
  return Number(value.replaceAll(".", "").replace(",", "."));
}
function add(
  category: string,
  slug: string,
  title: string,
  description: string,
  fields: Field[],
  method: string,
  calculate: Tool["calculate"],
) {
  tools.push({ category, slug, title, description, fields, method, calculate });
}
export function evaluate(tool: Tool, input: number[]) {
  if (
    input.length !== tool.fields.length ||
    tool.fields.some(
      ({ min, max, integer }, i) =>
        !Number.isFinite(input[i]) ||
        input[i] < min ||
        input[i] > max ||
        (integer && !Number.isInteger(input[i])),
    )
  )
    throw Error("Revise os campos e os limites indicados.");
  const result = tool.calculate(...input);
  if (
    Object.values(result).some((x) => !Number.isFinite(x) || Math.abs(x) > 1e13)
  )
    throw Error("Resultado fora do limite. Reduza os valores ou o prazo.");
  return result;
}
const round = (x: number) => Math.round((x + 1e-9) * 100) / 100;
export function payroll(gross: number, dependents: number) {
  let base = 0,
    inss = 0;
  for (const [limit, rate] of [
    [1621, 0.075],
    [2902.84, 0.09],
    [4354.27, 0.12],
    [8475.55, 0.14],
  ]) {
    inss += Math.max(0, Math.min(limit, gross) - base) * rate;
    base = limit;
  }
  inss = round(inss);
  const taxable = Math.max(
    0,
    gross - Math.max(607.2, inss + 189.59 * dependents),
  );
  const tax =
    taxable <= 2428.8
      ? 0
      : taxable <= 2826.65
        ? taxable * 0.075 - 182.16
        : taxable <= 3751.05
          ? taxable * 0.15 - 394.16
          : taxable <= 4664.68
            ? taxable * 0.225 - 675.49
            : taxable * 0.275 - 908.73;
  const reduction =
    gross <= 5000 ? 312.89 : gross <= 7350 ? 978.62 - 0.133145 * gross : 0;
  const ir = round(Math.max(0, round(tax) - round(reduction)));
  return {
    Bruto: gross,
    INSS: inss,
    "Base do IR": taxable,
    IRRF: ir,
    Líquido: round(gross - inss - ir),
  };
}
export function fixed(
  capital: number,
  annual: number,
  days: number,
  free = false,
  fees = 0,
) {
  const gain = capital * Math.expm1((Math.log1p(annual / 100) * days) / 365);
  const tax = free
    ? 0
    : round(
        gain *
          (days <= 180
            ? 0.225
            : days <= 360
              ? 0.2
              : days <= 720
                ? 0.175
                : 0.15),
      );
  return {
    "Rendimento bruto": gain,
    "Imposto de renda": tax,
    Custos: fees,
    "Saldo líquido": capital + gain - tax - fees,
  };
}
export function loan(p: number, r: number, n: number, sac: boolean) {
  const i = r / 100;
  const payment = i ? (p * i) / -Math.expm1(-n * Math.log1p(i)) : p / n;
  const total = sac ? p + (p * i * (n + 1)) / 2 : payment * n;
  return {
    "Primeira parcela": sac ? p / n + p * i : payment,
    "Última parcela": sac ? (p / n) * (1 + i) : payment,
    Juros: total - p,
    Total: total,
  };
}
const inv = "Investimentos",
  job = "Trabalho e salário",
  fin = "Financiamentos",
  home = "Economia doméstica",
  car = "Veículos e transporte",
  ag = "Agropecuária";
const principal = money("Aplicação inicial", 10000, 0.01),
  annual = pct("Taxa efetiva bruta anual", 10, 1000, 4389),
  days = count("Prazo em dias corridos", 365, 36500, 30),
  months = count("Prazo em meses", 36, 1200);
const kind = option("Produto", "CDB", "LCI", "LCA");
const fixedMethod =
  "Capital × (1 + taxa anual) elevado a dias/365. IR sobre ganhos de CDB e Tesouro de 22,5% até 180 dias, 20% até 360, 17,5% até 720 e 15% depois. LCI e LCA isentas para pessoa física. Apenas prazos a partir de 30 dias, sem IOF. A taxa constante é uma aproximação, sem calendário de dias úteis ou resgate antecipado.";
add(
  inv,
  "cdb-lci-lca",
  "CDB, LCI e LCA",
  "Estime o saldo líquido de uma aplicação bancária até o vencimento.",
  [kind, principal, annual, days],
  fixedMethod,
  (k, p, r, d) => fixed(p, r, d, k !== 0),
);
add(
  inv,
  "tesouro-direto",
  "Tesouro Direto",
  "Simule o Tesouro Prefixado sem cupons até o vencimento. Informe valor, taxa anual, prazo e custos para ver rendimento bruto, IR e saldo líquido.",
  [
    principal,
    pct("Taxa prefixada anual", 11, 1000),
    days,
    money("Custódia e outros custos totais", 20),
  ],
  fixedMethod +
    " Informe os custos totais do período, deduzidos após o imposto. Não estima marcação a mercado.",
  (p, r, d, f) => fixed(p, r, d, false, f),
);
add(
  inv,
  "comparador-renda-fixa",
  "Comparador de renda fixa",
  "Compare dois produtos bancários pelo ganho líquido no mesmo prazo.",
  [
    principal,
    days,
    { ...kind, label: "Produto A" },
    { ...annual, label: "Taxa anual A (%)" },
    { ...kind, label: "Produto B" },
    { ...annual, label: "Taxa anual B (%)", example: 9 },
  ],
  fixedMethod,
  (p, d, a, r, b, t) => {
    const x = fixed(p, r, d, a !== 0)["Saldo líquido"],
      y = fixed(p, t, d, b !== 0)["Saldo líquido"];
    return { "Saldo A": x, "Saldo B": y, "Diferença A menos B": x - y };
  },
);
add(
  inv,
  "poupanca",
  "Rendimento da poupança",
  "Calcule o saldo após aniversários completos de um depósito novo.",
  [
    principal,
    pct("Meta Selic anual", 10, 100, 432),
    pct("TR mensal", 0.1),
    months,
  ],
  "Depósitos novos de pessoa física. Acima de 8,5% de Selic, juros de 0,5% ao mês. Caso contrário, 70% da Selic anual convertidos em taxa mensal. Multiplicamos os fatores dos juros e da TR a cada aniversário, sem saques e com taxas constantes.",
  (p, s, t, n) => {
    const r = (s > 8.5 ? 1.005 : (1 + s * 0.007) ** (1 / 12)) * (1 + t / 100),
      v = p * r ** n;
    return { "Taxa mensal (%)": (r - 1) * 100, Rendimento: v - p, Saldo: v };
  },
);
const salary = money("Remuneração mensal", 3500, 0.01),
  deps = count("Dependentes para IR", 0, 100, 0),
  avos = count("Avos devidos (meses com pelo menos 15 dias)", 10, 12, 0);
const payrollMethod =
  "Um vínculo CLT, sem adicionais. INSS progressivo de 7,5% a 14% até o teto. Para IRRF usamos a maior dedução entre R$ 607,20 e INSS mais R$ 189,59 por dependente. Aplicamos a tabela mensal e a redução até R$ 7.350 de renda tributável bruta. Arredondamento estimado em centavos.";
add(
  job,
  "salario-liquido",
  "Salário líquido",
  "Calcule o salário líquido a partir do bruto e veja as estimativas de INSS, IRRF e outros descontos na folha.",
  [salary, deps, money("Outros descontos após impostos", 100)],
  payrollMethod,
  (s, d, o) => {
    const v = payroll(s, d);
    if (o > v.Líquido) throw Error("Outros descontos superam o líquido.");
    return { ...v, "Outros descontos": o, Líquido: v.Líquido - o };
  },
);
add(
  job,
  "ferias",
  "Férias",
  "Estime a remuneração bruta de férias e o adicional de um terço.",
  [salary, count("Dias de férias", 20, 30)],
  "Salário dividido por 30 vezes os dias de descanso, acrescido de um terço. Sem abono, médias ou descontos de folha.",
  (s, d) => ({
    Férias: (s * d) / 30,
    "Terço constitucional": (s * d) / 90,
    "Total bruto": (((s * d) / 30) * 4) / 3,
  }),
);
add(
  job,
  "decimo-terceiro",
  "Décimo terceiro salário",
  "Estime o 13º proporcional e o saldo após o adiantamento.",
  [salary, avos, deps, money("Adiantamento recebido", 1000)],
  "Remuneração × avos/12. Tributação separada do salário mensal. " +
    payrollMethod,
  (s, a, d, v) => {
    const x = payroll(round((s * a) / 12), d);
    return { ...x, "Saldo após adiantamento": x.Líquido - v };
  },
);
add(
  job,
  "rescisao",
  "Rescisão trabalhista",
  "Estime as verbas brutas de uma dispensa sem justa causa com aviso indenizado.",
  [
    salary,
    count("Dias de saldo salarial", 12, 30, 0),
    count("Dias de aviso indenizado", 30, 90, 30),
    avos,
    count("Avos de férias proporcionais", 4, 12, 0),
    count("Períodos completos de férias simples pendentes", 0, 10, 0),
    money("Base rescisória do FGTS atualizada", 8000),
  ],
  "Contrato CLT por prazo indeterminado. Informe os avos do 13º e das férias já com a projeção do aviso. Saldo e aviso em trinta avos, 13º em doze avos, férias com um terço. Multa de 40% separada. Sem férias em dobro, adiantamentos, tributos ou regras coletivas.",
  (s, d, n, a, f, v, b) => {
    const vacation = (s * (v + f / 12) * 4) / 3;
    return {
      "Saldo salarial": (s * d) / 30,
      Aviso: (s * n) / 30,
      "13º": (s * a) / 12,
      "Férias e adicional": vacation,
      "Verbas brutas": s * ((d + n) / 30 + a / 12) + vacation,
      "Multa FGTS separada": b * 0.4,
    };
  },
);
add(
  job,
  "fgts",
  "FGTS",
  "Some os depósitos do empregador sobre uma base mensal constante.",
  [
    salary,
    months,
    option("Contrato", "CLT comum", "Aprendiz"),
    money("13º e outras bases adicionais no período", 0),
  ],
  "Depósitos de 8% no regime comum ou 2% para aprendiz. Sem atualização monetária, saques ou multas. Não descontamos FGTS do salário.",
  (s, n, k, b) => {
    const r = k ? 0.02 : 0.08;
    return {
      "Depósito mensal": round(s * r),
      "Depósitos no período": round(s * r) * n + round(b * r),
    };
  },
);
const loanFields = [
  money("Preço do bem", 80000, 0.01),
  money("Entrada", 20000),
  pct("Juros efetivos ao mês", 1.2),
  months,
];
const loanMethod =
  "Preço menos entrada. SAC amortiza o principal em partes iguais e soma juros sobre o saldo. Price usa prestação P × i / (1 − (1+i)⁻ⁿ). Com juros zero, divide-se P por n. Parcelas no fim do mês, sem indexação, seguros ou tarifas.";
function credit(p: number, e: number) {
  if (e >= p) throw Error("A entrada deve ser menor que o preço.");
  return p - e;
}
for (const [slug, title, sac] of [
  ["financiamento-veiculos", "Financiamento de veículos", false],
  ["financiamento-imobiliario", "Financiamento imobiliário", true],
] as const)
  add(
    fin,
    slug,
    title,
    "Calcule juros e prestações do " +
      title.toLowerCase() +
      " em " +
      (sac ? "SAC." : "Price."),
    [
      ...loanFields,
      option("Sistema", ...(sac ? ["SAC", "Price"] : ["Price", "SAC"])),
    ],
    loanMethod,
    (p, e, r, n, k) => {
      const v = loan(credit(p, e), r, n, k ? !sac : sac);
      return { ...v, "Total com entrada": v.Total + e };
    },
  );
add(
  fin,
  "sac-price",
  "SAC e Price",
  "Compare a primeira parcela e o total de juros pelos dois sistemas.",
  loanFields,
  loanMethod,
  (p, e, r, n) => {
    const a = loan(credit(p, e), r, n, true),
      b = loan(p - e, r, n, false);
    return {
      "Primeira SAC": a["Primeira parcela"],
      "Primeira Price": b["Primeira parcela"],
      "Juros SAC": a.Juros,
      "Juros Price": b.Juros,
      "Diferença de juros": b.Juros - a.Juros,
    };
  },
);
add(
  fin,
  "aluguel-ou-compra",
  "Aluguel ou compra de imóvel",
  "Compare patrimônio projetado ao alugar ou comprar à vista.",
  [
    money("Preço do imóvel", 300000, 0.01),
    money("Aluguel mensal", 1500),
    money("Custos mensais exclusivos do proprietário", 350),
    pct("Valorização anual", 3),
    pct("Rendimento líquido anual", 6),
    months,
  ],
  "Compra à vista. Quem aluga aplica o preço do imóvel. A diferença de gastos mensais é aplicada por quem gasta menos, no fim do mês. Sem reajuste do aluguel, custos de transação ou financiamento.",
  (p, a, c, v, r, n) => {
    const i = (1 + r / 100) ** (1 / 12) - 1,
      f = i ? Math.expm1(n * Math.log1p(i)) / i : n,
      x = p * (1 + v / 100) ** (n / 12) + Math.max(0, a - c) * f,
      y = p * (1 + i) ** n + Math.max(0, c - a) * f;
    return { Compra: x, Aluguel: y, "Compra menos aluguel": x - y };
  },
);
add(
  inv,
  "independencia-financeira",
  "Independência financeira",
  "Estime o capital necessário para cobrir despesas com uma retirada anual.",
  [
    money("Gasto mensal", 3000),
    field("Retirada anual hipotética (%)", 4, 0.01, 100),
    money("Patrimônio atual", 20000),
  ],
  "Despesa anual dividida pela fração de retirada. Valores de hoje, sem prever risco, duração do saldo ou retorno futuro. A taxa é uma hipótese escolhida por você.",
  (s, r, p) => ({
    "Capital alvo": (s * 1200) / r,
    "Falta acumular": Math.max(0, (s * 1200) / r - p),
  }),
);
add(
  "Energia",
  "energia-eletrica",
  "Energia elétrica",
  "Estime o custo de aparelhos pelo tempo de uso e tarifa local.",
  [
    positive("Potência por aparelho (W)", 100),
    count("Aparelhos", 2),
    field("Horas por dia", 5, 0, 24),
    count("Dias", 30, 366),
    field("Tarifa efetiva (R$/kWh)", 0.85),
  ],
  "Watts × quantidade × horas × dias ÷ 1.000. Multiplique os kWh pela tarifa da conta. Sem custos fixos.",
  (w, q, h, d, t) => ({
    "Consumo (kWh)": (w * q * h * d) / 1000,
    Custo: (w * q * h * d * t) / 1000,
  }),
);
const km = positive("Distância total (km)", 450),
  eff = positive("Rendimento (km/L)", 12),
  fuel = field("Combustível (R$/L)", 5.7);
add(
  car,
  "consumo-combustivel",
  "Consumo de combustível",
  "Calcule os litros para um trajeto e o gasto por quilômetro.",
  [km, eff, fuel],
  "Distância dividida pelo rendimento fornece litros. Multiplique pelo preço local por litro.",
  (d, e, p) => ({
    "Litros (L)": d / e,
    Total: (d / e) * p,
    "Custo por km": p / e,
  }),
);
add(
  car,
  "custo-viagem",
  "Custo de viagem",
  "Some combustível, pedágios e despesas do grupo e divida por viajante.",
  [
    km,
    eff,
    fuel,
    money("Pedágios", 45),
    money("Hospedagem e demais gastos do grupo", 600),
    count("Viajantes", 3),
  ],
  "Distância total ÷ km/L × preço por litro, mais gastos comuns, divididos igualmente. Inclua a volta na distância.",
  (d, e, p, t, h, n) => {
    const v = (d / e) * p + t + h;
    return { Combustível: (d / e) * p, Total: v, "Por viajante": v / n };
  },
);
add(
  home,
  "assinaturas",
  "Gastos com assinaturas",
  "Veja quanto serviços recorrentes pesam no mês e no ano.",
  [
    money("Soma das mensalidades", 80),
    money("Soma dos planos anuais", 240),
    money("Mensalidades a cancelar", 20),
  ],
  "Some doze mensalidades e os planos anuais. Cancelamentos simulados para os próximos doze meses, sem multas.",
  (m, a, c) => {
    if (c > m) throw Error("Revise as mensalidades a cancelar.");
    return {
      "Média mensal": m + a / 12,
      "Total anual": m * 12 + a,
      "Economia anual": c * 12,
      "Novo total anual": (m - c) * 12 + a,
    };
  },
);
add(
  job,
  "reajuste-salarial",
  "Reajuste salarial",
  "Calcule o novo salário bruto após um reajuste percentual. Veja o aumento em reais e compare com a inflação acumulada no mesmo período.",
  [
    salary,
    pct("Reajuste", 6, 1000),
    field("Inflação acumulada no período (%)", 4, -99, 1000),
  ],
  "Salário × (1 + reajuste). Variação real = razão dos fatores de reajuste e inflação menos um. Antes dos descontos.",
  (s, r, i) => ({
    Aumento: (s * r) / 100,
    "Novo salário": s * (1 + r / 100),
    "Variação real (%)": (100 * (r - i)) / (100 + i),
  }),
);
add(
  "Finanças pessoais",
  "descontos-porcentagens",
  "Descontos e porcentagens",
  "Descubra o valor de uma porcentagem e os preços com desconto ou acréscimo.",
  [money("Preço original", 200), pct("Percentual", 15)],
  "Multiplique o preço pela porcentagem dividida por cem. Some ou subtraia essa parcela do preço inicial.",
  (p, r) => ({
    "Parcela percentual": (p * r) / 100,
    "Com desconto": p * (1 - r / 100),
    "Com acréscimo": p * (1 + r / 100),
  }),
);
export const portal = tools;

const area = positive("Área (ha)", 25),
  animals = count("Animais", 40),
  period = count("Dias", 30, 36500),
  cost = money("Custo total no período", 3000),
  weight = positive("Peso da saca (kg)", 60);
add(
  ag,
  "lucro-bovinos",
  "Lucro na criação de bovinos",
  "Informe a compra e a venda por cabeça e o custo total do lote. Veja quanto sobrou por boi depois dos gastos da criação.",
  [
    animals,
    money("Compra por cabeça", 2000),
    money("Venda por cabeça", 3100),
    money("Custeio total do lote, incluindo perdas", 28000),
  ],
  "Receita do lote menos compras e custeio. Considere o mesmo número de animais na compra e na venda e inclua os custos indiretos. No cenário de pressão, a compra fica fixa, a venda cai 5% e o custeio aumenta 10%. É uma hipótese, não uma previsão.",
  (n, c, v, t) => ({
    Receita: n * v,
    Custo: n * c + t,
    Resultado: n * (v - c) - t,
    "Por cabeça": v - c - t / n,
    "Preço de equilíbrio por cabeça": c + t / n,
    "Resultado se a venda cair 5% e o custeio subir 10%":
      n * (v * 0.95 - c) - t * 1.1,
  }),
);
add(
  ag,
  "custo-arroba",
  "Custo por arroba",
  "Converta o peso vivo do lote em arrobas de carcaça e estime o custo unitário.",
  [
    positive("Peso vivo total (kg)", 18000),
    field("Rendimento de carcaça (%)", 52, 0.01, 100),
    cost,
  ],
  "Peso vivo × rendimento de carcaça ÷ 15 kg por arroba. Divida o custo acumulado até a venda pelas arrobas obtidas.",
  (w, r, c) => ({
    "Carcaça (kg)": (w * r) / 100,
    "Arrobas (@)": (w * r) / 1500,
    "Custo por arroba": (c * 1500) / (w * r),
  }),
);
add(
  ag,
  "producao-leiteira",
  "Produção leiteira",
  "Calcule os litros de leite no período, a receita das vendas e o custo por litro. Informe o número de vacas, a produção diária e os gastos do lote.",
  [
    count("Vacas em lactação", 25),
    positive("Litros por vaca ao dia", 14),
    period,
    field("Preço por litro (R$)", 2.3),
    cost,
  ],
  "Vacas × litros diários × dias. Considere apenas o leite comercializado e inclua alimentação e manejo no custo. A simulação adicional mantém o volume e combina preço 5% menor com custo 10% maior para testar a margem.",
  (n, l, d, p, c) => ({
    "Volume (L)": n * l * d,
    Receita: n * l * d * p,
    "Custo por litro": c / (n * l * d),
    Resultado: n * l * d * p - c,
    "Margem por litro": p - c / (n * l * d),
    "Resultado por vaca no período": l * d * p - c / n,
    "Resultado com preço 5% menor e custo 10% maior":
      n * l * d * p * 0.95 - c * 1.1,
  }),
);
add(
  ag,
  "lotacao-pastagem",
  "Lotação de pastagem",
  "Meça a densidade do rebanho em cabeças e unidades animais por hectare.",
  [
    area,
    animals,
    positive("Peso médio (kg)", 360),
    positive("Peso de referência por UA (kg)", 450),
  ],
  "Peso total ÷ peso de referência ÷ área útil. Mede a ocupação observada, sem determinar capacidade de suporte ou oferta de forragem.",
  (a, n, w, u) => ({
    "Cabeças por ha (cab/ha)": n / a,
    "Unidades animais (UA)": (n * w) / u,
    "Lotação (UA/ha)": (n * w) / u / a,
  }),
);
add(
  ag,
  "plantio-hectare",
  "Custo de plantio por hectare",
  "Some os gastos com sementes, adubo, máquinas e mão de obra. Veja o custo total do talhão e quanto o plantio custa por hectare.",
  [
    area,
    money("Sementes no talhão", 5000),
    money("Adubos e insumos", 15000),
    money("Máquinas e mão de obra", 3000),
  ],
  "Some gastos de todo o talhão, sem repetir serviços já contratados, e divida pelos hectares plantados.",
  (a, s, i, m) => ({ Total: s + i + m, "Por hectare": (s + i + m) / a }),
);
add(
  ag,
  "produtividade-graos",
  "Produtividade de soja, milho e trigo",
  "Calcule sacas por hectare de soja, milho ou trigo com o peso líquido da colheita, a área colhida e o peso de cada saca.",
  [
    option("Cultura", "Soja", "Milho", "Trigo"),
    area,
    positive("Colheita após descontos (kg)", 75000),
    weight,
  ],
  "Divida o peso líquido pela área colhida e pelo peso contratado por saca. A cultura identifica o lote, sem impor produtividade padrão.",
  (k, a, q, w) => ({
    [["Soja", "Milho", "Trigo"][k] + " (kg/ha)"]: q / a,
    "Sacas (sc)": q / w,
    "Produtividade (sc/ha)": q / w / a,
    "Colheita em toneladas (t)": q / 1000,
    "Rendimento por acre (lb/ac)": ((q / a) * 0.40468564224) / 0.45359237,
  }),
);
add(
  ag,
  "arrendamento-rural",
  "Arrendamento rural",
  "Estime o custo equivalente por hectare e pela área arrendada.",
  [
    area,
    field("Sacas equivalentes por ha na safra", 10),
    money("Cotação por saca", 110),
    count("Safras", 2),
  ],
  "Área × sacas equivalentes por hectare × preço × safras. Apenas equivalência econômica, sem reajustes ou análise contratual.",
  (a, s, p, n) => ({
    "Por hectare e safra": s * p,
    "Por safra": a * s * p,
    Total: a * s * p * n,
  }),
);
add(
  "Conversores",
  "hectares-alqueires",
  "Hectares, alqueires e metros quadrados",
  "Converta áreas usando a medida de alqueire da sua região.",
  [
    positive("Área informada", 2),
    option("Unidade original", "Hectare", "Alqueire", "Metro quadrado"),
    positive("Metros quadrados por alqueire local", 24200),
  ],
  "Hectare equivale a 10.000 m². Informe a equivalência local antes de converter, pois o alqueire varia por região.",
  (a, k, r) => {
    const v = a * [10000, r, 1][k];
    return {
      "Área (m²)": v,
      "Hectares (ha)": v / 10000,
      "Alqueires (alq)": v / r,
    };
  },
);
add(
  ag,
  "custo-silagem",
  "Custo de silagem",
  "Calcule o custo da tonelada útil após perdas de armazenamento.",
  [positive("Massa verde (t)", 120), field("Perdas (%)", 10, 0, 99.99), cost],
  "Toneladas verdes × fração aproveitada. Custo total dividido pelo volume útil, sem ajuste para matéria seca.",
  (q, r, c) => ({
    "Massa útil (t)": q * (1 - r / 100),
    "Por tonelada útil": c / q / (1 - r / 100),
  }),
);
add(
  ag,
  "equilibrio-rural",
  "Ponto de equilíbrio rural",
  "Determine o volume mínimo para cobrir custos fixos e variáveis.",
  [
    money("Custos fixos", 8000),
    money("Preço de venda unitário", 90, 0.01),
    money("Custo variável unitário", 60),
  ],
  "Custos fixos divididos pela contribuição unitária. Para venda em unidades inteiras arredondamos o volume para cima.",
  (c, p, v) => {
    if (p <= v)
      throw Error(
        "Sem margem positiva, aumentar as vendas não cobre custos fixos.",
      );
    return {
      "Margem por unidade": p - v,
      "Volume mínimo (unidades)": Math.ceil(c / (p - v)),
      "Receita de equilíbrio": (c * p) / (p - v),
    };
  },
);
add(
  ag,
  "agua-animais",
  "Consumo de água dos animais",
  "Planeje o volume do lote com a média diária observada na propriedade.",
  [animals, positive("Litros por cabeça ao dia", 40), period],
  "Cabeças × consumo diário × dias. Use medições locais e considere sazonalidade. Não define a necessidade biológica de cada espécie.",
  (n, l, d) => ({
    "Diário (L)": n * l,
    "Período (L)": n * l * d,
    "Volume (m³)": (n * l * d) / 1000,
  }),
);
add(
  ag,
  "lucro-hectare",
  "Lucro por hectare",
  "Compare receita e custos totais da safra por unidade de área.",
  [area, money("Receita total da safra", 95000), cost],
  "Subtraia todos os custos da receita e divida pela área. Inclua arrendamento e depreciação quando aplicáveis. O cenário alternativo reduz a receita total em 5% e aumenta o custo total em 10%, mantendo a área.",
  (a, r, c) => ({
    "Receita por hectare": r / a,
    "Resultado total": r - c,
    "Lucro por hectare": (r - c) / a,
    "Custo por hectare": c / a,
    "Resultado por hectare com receita 5% menor e custos 10% maiores":
      (r * 0.95 - c * 1.1) / a,
  }),
);
add(
  ag,
  "maquinas-agricolas",
  "Custo de máquinas agrícolas",
  "Some depreciação, manutenção e operação por hora de máquina.",
  [
    money("Preço de aquisição", 250000),
    money("Valor residual", 50000),
    positive("Vida útil (horas)", 8000),
    money("Operação e manutenção por hora", 140),
    positive("Horas trabalhadas", 25),
  ],
  "Depreciação linear por hora = diferença entre aquisição e residual dividida pela vida útil. Some o gasto operacional por hora.",
  (p, v, l, c, h) => {
    if (v > p) throw Error("Valor residual acima da aquisição.");
    const t = (p - v) / l;
    return {
      "Depreciação horária": t,
      "Custo por hora": t + c,
      "Custo do serviço": (t + c) * h,
    };
  },
);
add(
  ag,
  "diesel-rural",
  "Consumo de diesel na propriedade",
  "Projete litros e gasto com diesel por área trabalhada.",
  [
    area,
    positive("Horas de operação", 12),
    positive("Consumo médio (L/h)", 15),
    field("Diesel (R$/L)", 6),
  ],
  "Multiplique horas pelo consumo horário e pelo preço local. Divida pela área coberta nessa operação.",
  (a, h, l, p) => ({
    "Consumo (L)": h * l,
    "Por hectare (L/ha)": (h * l) / a,
    "Custo total": h * l * p,
    "Custo por hectare": (h * l * p) / a,
  }),
);
add(
  ag,
  "transporte-producao",
  "Transporte da produção",
  "Estime viagens, frete total e custo por tonelada transportada.",
  [
    positive("Produção (t)", 85),
    positive("Capacidade por viagem (t)", 20),
    km,
    money("Frete por km", 6),
    money("Extras por viagem", 80),
  ],
  "Arredonde para cima a produção dividida pela capacidade. Use a distância cobrada por viagem e some os extras por trajeto.",
  (q, c, d, r, e) => {
    const n = Math.ceil(q / c),
      t = n * (d * r + e);
    return { "Viagens (unidades)": n, "Frete total": t, "Por tonelada": t / q };
  },
);
const startNew = tools.length;
const biz = "Empreendedorismo";
add(
  inv,
  "aposentadoria",
  "Aposentadoria complementar",
  "Calcule o aporte para financiar uma renda por prazo determinado.",
  [
    money("Reserva atual", 10000),
    money("Renda mensal complementar", 2000),
    count("Anos até se aposentar", 25, 100),
    count("Anos de retiradas", 20, 100),
    pct("Retorno real anual líquido", 3),
  ],
  "Descontamos as retiradas mensais no fim de cada mês e acumulamos os aportes até a aposentadoria pela taxa mensal equivalente. Valores de hoje, saldo final zero. Não calcula benefício do INSS.",
  (p, v, a, b, r) => {
    const i = Math.log1p(r / 100) / 12,
      target = i ? (v * -Math.expm1(-12 * b * i)) / Math.expm1(i) : v * b * 12,
      gap = Math.max(0, target - p * Math.exp(12 * a * i));
    return {
      "Capital na aposentadoria": target,
      "Aporte mensal": i
        ? (gap * Math.expm1(i)) / Math.expm1(12 * a * i)
        : gap / (12 * a),
    };
  },
);
add(
  job,
  "horas-extras",
  "Horas extras",
  "Calcule o valor da hora extra e o total bruto com salário, divisor e adicional de 50% ou 100%. Veja como informar horas e minutos.",
  [
    money("Salário base", 2200),
    positive("Divisor mensal em horas", 220),
    positive("Horas extras", 10),
    field("Adicional (%)", 50, 50, 1000),
  ],
  "Divida a base pelo divisor contratual e multiplique por 1 mais o adicional em fração. Mínimo de 50% para hora extra comum. Sem DSR, adicional noturno, reflexos ou descontos.",
  (s, d, h, a) => ({
    "Hora normal": s / d,
    "Hora extra": (s / d) * (1 + a / 100),
    "Total adicional bruto": (s / d) * (1 + a / 100) * h,
  }),
);
add(
  job,
  "seguro-desemprego",
  "Seguro-desemprego",
  "Estime a parcela do trabalhador formal pela média dos três últimos salários.",
  [money("Média salarial", 2800, 0.01), count("Parcelas concedidas", 4, 5, 3)],
  "Tabela MTE desde 11/01/2026. Até R$ 2.222,17 usamos 80%. Depois somamos metade do excedente a R$ 1.777,74 até R$ 3.703,99. Piso de R$ 1.621 e teto tabelado de R$ 2.518,65. Estimativa em centavos antes de eventual arredondamento administrativo.",
  (s, n) => {
    const v = round(
      Math.max(
        1621,
        s <= 2222.17
          ? s * 0.8
          : s <= 3703.99
            ? 1777.74 + (s - 2222.17) / 2
            : 2518.65,
      ),
    );
    return { "Parcela tabelada": v, "Total estimado": v * n };
  },
);
add(
  "Impostos",
  "irpf",
  "IRPF anual",
  "Estime o ajuste anual simplificado de 2026, exercício 2027.",
  [
    money("Rendimentos tributáveis sujeitos ao ajuste anual", 80000),
    money("Imposto já recolhido sobre esses rendimentos", 3000),
  ],
  "Desconto de 20% limitado a R$ 17.640. Aplique a tabela anual da Receita à base e reduza o imposto em até R$ 2.694,15 até R$ 60 mil ou conforme a faixa decrescente até R$ 88.200. Sem tributação mínima de altas rendas, incentivos ou deduções legais.",
  (r, p) => {
    const b = round(r - Math.min(r * 0.2, 17640)),
      t =
        b <= 29145.6
          ? 0
          : b <= 33919.8
            ? b * 0.075 - 2185.92
            : b <= 45012.6
              ? b * 0.15 - 4729.91
              : b <= 55976.16
                ? b * 0.225 - 8105.85
                : b * 0.275 - 10904.66,
      d = r <= 60000 ? 2694.15 : r < 88200 ? 8429.73 - 0.095575 * r : 0,
      v = round(Math.max(0, round(t) - round(Math.max(0, d))));
    return {
      "Base anual": b,
      "Imposto devido": v,
      "A pagar": Math.max(0, v - p),
      "A restituir": Math.max(0, p - v),
    };
  },
);
add(
  "Impostos",
  "mei",
  "MEI · DAS mensal",
  "Confira o custo do DAS do MEI comum em 2026.",
  [
    option(
      "Atividade",
      "Comércio ou indústria",
      "Serviços",
      "Comércio e serviços",
    ),
    count("Meses ativos em 2026", 12, 12),
  ],
  "Contribuição de 5% do mínimo de R$ 1.621, mais R$ 1 de ICMS e/ou R$ 5 de ISS conforme atividade. Sem multas, juros ou MEI caminhoneiro.",
  (a, n) => {
    const v = 81.05 + [1, 5, 6][a];
    return { "DAS mensal": v, "Total no período": v * n };
  },
);
add(
  fin,
  "consorcio",
  "Consórcio",
  "Simule a parcela média e o custo total do consórcio com taxa de administração, fundo de reserva e seguro. A estimativa não inclui reajustes.",
  [
    money("Carta de crédito", 50000, 0.01),
    count("Meses", 60, 600),
    pct("Administração total", 15),
    pct("Fundo de reserva total", 2),
    money("Seguro mensal", 0),
  ],
  "Somamos administração e fundo sobre a carta e distribuímos em parcelas uniformes com seguro. Sem reajustes, lances ou devoluções.",
  (v, n, a, f, s) => {
    const total = v * (1 + (a + f) / 100) + s * n;
    return {
      "Parcela média": total / n,
      Total: total,
      "Acima da carta": total - v,
    };
  },
);
add(
  fin,
  "emprestimo-pessoal",
  "Empréstimo pessoal",
  "Estime prestações fixas com despesas financiadas.",
  [
    money("Crédito recebido", 5000, 0.01),
    pct("Juros efetivos mensais", 3),
    count("Parcelas", 24, 600),
    money("Tarifas e IOF financiados", 100),
  ],
  "Price sobre crédito mais despesas, primeira prestação após um mês. O custo em reais é o total menos o valor recebido. Não calcula o CET.",
  (v, i, n, f) => {
    const l = loan(v + f, i, n, false);
    return { ...l, "Custo além do crédito": l.Total - v };
  },
);
add(
  fin,
  "juros-cartao",
  "Juros do cartão",
  "Projete o rotativo de uma fatura até o próximo vencimento.",
  [
    money("Fatura de compras", 1500, 0.01),
    money("Pagamento no vencimento", 500),
    pct("Taxa mensal rotativa", 12),
  ],
  "Um ciclo mensal sobre o saldo de compras após pagamento válido. Exclui IOF, atraso, encargos anteriores e novas compras. Taxa limitada a 100% neste modelo.",
  (v, p, r) => {
    if (p > v) throw Error("Pagamento maior que a fatura.");
    return {
      Saldo: v - p,
      Juros: ((v - p) * r) / 100,
      "Próxima fatura": (v - p) * (1 + r / 100),
    };
  },
);
add(
  car,
  "gasolina-etanol",
  "Gasolina ou etanol",
  "Compare o custo por quilômetro com o rendimento do seu veículo.",
  [
    money("Gasolina por litro", 6, 0.01),
    positive("Gasolina (km/L)", 12),
    money("Etanol por litro", 4, 0.01),
    positive("Etanol (km/L)", 8),
    positive("Trajeto (km)", 100),
  ],
  "Preço por litro dividido pelos quilômetros por litro. O preço de equilíbrio do etanol iguala o custo por km dos dois combustíveis.",
  (g, x, e, y, d) => ({
    "Gasolina por km": g / x,
    "Etanol por km": e / y,
    "Trajeto com gasolina": (d * g) / x,
    "Trajeto com etanol": (d * e) / y,
    "Etanol no equilíbrio por litro": (g * y) / x,
  }),
);
add(
  "Energia",
  "energia-solar",
  "Energia solar",
  "Estime economia e prazo simples de retorno de painéis solares.",
  [
    money("Instalação", 18000, 0.01),
    money("Conta mensal atual", 450),
    money("Conta residual estimada", 100),
    money("Manutenção anual", 200),
  ],
  "Economia anual igual a doze diferenças mensais menos manutenção. Dividimos o investimento pela economia positiva. Sem financiamento, degradação ou reajustes.",
  (v, a, b, m): Values => {
    const s = 12 * (a - b) - m;
    return s > 0
      ? { "Economia anual": s, "Retorno (anos)": v / s }
      : { "Saldo anual sem retorno positivo": s };
  },
);
add(
  "Construção civil",
  "custo-construcao",
  "Custo de construção",
  "Informe a área, o custo por m² e as despesas extras para estimar o orçamento da construção com uma reserva para imprevistos.",
  [
    positive("Área (m²)", 80),
    money("Custo por m²", 2000, 0.01),
    money("Extras fora do custo unitário", 15000),
    pct("Contingência", 10),
  ],
  "Área vezes custo local por metro quadrado mais extras. A reserva incide sobre o subtotal completo.",
  (a, c, e, r) => {
    const s = a * c + e;
    return {
      Subtotal: s,
      Reserva: (s * r) / 100,
      Total: s * (1 + r / 100),
      "Total por m²": (s * (1 + r / 100)) / a,
    };
  },
);
add(
  biz,
  "margem-lucro",
  "Margem de lucro",
  "Meça quanto da receita permanece após custos e despesas.",
  [
    money("Receita líquida", 12000, 0.01),
    money("Custos", 7000),
    money("Demais despesas e tributos", 2000),
  ],
  "Resultado do período dividido pela receita líquida, em percentual. Use valores do mesmo período sem repetir deduções.",
  (v, c, d) => ({
    Resultado: v - c - d,
    "Margem (%)": (100 * (v - c - d)) / v,
  }),
);
add(
  biz,
  "preco-venda",
  "Preço de venda",
  "Descubra por quanto vender um produto para cobrir custos, taxas e tributos e atingir a margem desejada sobre a venda.",
  [
    money("Custo unitário com rateio", 60, 0.01),
    pct("Taxas e tributos sobre a venda", 10),
    pct("Margem desejada sobre a venda", 30),
  ],
  "Dividimos o custo pela fração do preço que sobra após taxas e margem. Inclua embalagem e custos fixos rateados.",
  (c, t, m) => {
    if (t + m >= 100) throw Error("Taxas e margem devem somar menos de 100%.");
    const v = (c * 100) / (100 - t - m);
    return {
      "Preço unitário": v,
      "Taxas por venda": (v * t) / 100,
      "Lucro unitário": (v * m) / 100,
    };
  },
);
add(
  biz,
  "funcionario-clt",
  "Custo de funcionário CLT",
  "Estime o orçamento anual de um empregado comum em regime CLT.",
  [
    money("Salário bruto mensal", 3000, 0.01),
    money("Benefícios anuais líquidos para a empresa", 5000),
    pct("Outros encargos patronais efetivos", 20),
  ],
  "Doze salários já incluem o mês de férias. Acrescentamos 13º e um terço de férias, FGTS de 8% e encargos informados sobre a remuneração anual. Ano integral, sem rescisão, aprendiz ou afastamento.",
  (v, b, r) => {
    const s = v * (13 + 1 / 3),
      t = s * (1.08 + r / 100) + b;
    return {
      "Remuneração anual": s,
      "FGTS anual": s * 0.08,
      "Custo anual": t,
      "Média mensal": t / 12,
    };
  },
);
add(
  "Impostos",
  "importacao",
  "Importação de encomendas",
  "Estime o custo de uma remessa internacional para pessoa física no RTS.",
  [
    positive("Mercadorias (US$)", 40),
    field("Frete e seguro (US$)", 10),
    positive("Câmbio aduaneiro (R$/US$)", 5),
    field("ICMS do destino (%)", 17, 17, 20),
    option("Regime", "Remessa Conforme", "Fora do programa"),
  ],
  "RTS até US$ 3 mil. No programa desde 12/05/2026, II zero até US$ 50 e 60% menos US$ 30 acima. Fora dele, 60%. ICMS por dentro sobre valor aduaneiro mais II. Sem serviços postais, IOF ou exceções.",
  (p, f, x, r, o) => {
    const u = round(p + f);
    if (u > 3000) throw Error("O valor aduaneiro supera US$ 3.000.");
    const v = u * x,
      i = Math.max(0, u * 0.6 - (o ? 0 : 30)) * x,
      t = (v + i) / (1 - r / 100);
    return {
      "Valor aduaneiro": v,
      "Imposto de importação": i,
      ICMS: t - v - i,
      Total: t,
    };
  },
);
add(
  home,
  "mudanca-cidade",
  "Mudança de cidade",
  "Some os desembolsos únicos da mudança.",
  [
    money("Frete", 1000, 0.01),
    money("Instalação", 100),
    money("Moradia temporária", 100),
    money("Reserva para imprevistos", 100),
  ],
  "Some os desembolsos únicos da mudança. Separe cauções recuperáveis dos gastos definitivos.",
  (...v) => ({ Desembolso: v.reduce((a, b) => a + b, 0) }),
);
add(
  biz,
  "retorno-empresarial",
  "Retorno do investimento empresarial",
  "Divida o lucro do período pelo capital aplicado.",
  [
    money("Capital investido", 1000, 0.01),
    money("Receita no período", 100),
    money("Despesas no período", 100),
  ],
  "Divida o lucro do período pelo capital aplicado. Compare projetos com o mesmo horizonte.",
  (c, r, d) => ({ Lucro: r - d, "Retorno (%)": (100 * (r - d)) / c }),
);
add(
  biz,
  "depreciacao-linear",
  "Depreciação linear",
  "Distribua a diferença entre aquisição e valor residual pela vida útil.",
  [
    money("Custo de aquisição", 1000, 0.01),
    money("Valor residual", 100),
    count("Vida útil em anos", 4),
  ],
  "Distribua a diferença entre aquisição e valor residual pela vida útil. Estimativa gerencial antes de efeitos fiscais.",
  (c, r, n) => {
    if (r > c) throw Error("O residual supera o custo.");
    return {
      "Depreciação anual": (c - r) / n,
      "Depreciação mensal": (c - r) / n / 12,
    };
  },
);
add(
  home,
  "divisao-despesas",
  "Divisão de despesas",
  "Divisão igual em centavos.",
  [money("Despesa do grupo", 1000, 0.01), count("Participantes", 4)],
  "Divisão igual em centavos. Distribua os centavos restantes entre participantes distintos.",
  (v, n) => {
    const cents = Math.round(v * 100);
    return {
      "Cota básica": Math.floor(cents / n) / 100,
      "Pessoas que acrescentam um centavo (pessoas)": cents % n,
    };
  },
);
add(
  biz,
  "custo-producao-unitario",
  "Custo de produção por unidade",
  "Rateie os gastos do lote sobre as unidades que podem ser vendidas, descontando refugos.",
  [
    money("Custo fixo do lote", 1000, 0.01),
    money("Custo variável do lote", 100),
    count("Unidades aproveitáveis", 4),
  ],
  "Rateie os gastos do lote sobre as unidades que podem ser vendidas, descontando refugos.",
  (f, v, n) => ({ "Custo do lote": f + v, "Custo unitário": (f + v) / n }),
);
add(
  home,
  "descontos-progressivos",
  "Descontos sucessivos",
  "Cada desconto incide sobre o saldo da etapa anterior.",
  [
    money("Preço original", 1000, 0.01),
    pct("Primeiro desconto", 10),
    pct("Segundo desconto", 10),
  ],
  "Cada desconto incide sobre o saldo da etapa anterior.",
  (p, a, b) => ({
    "Preço final": p * (1 - a / 100) * (1 - b / 100),
    "Desconto efetivo (%)": a + b - (a * b) / 100,
  }),
);
add(
  ag,
  "duracao-estoque-racao",
  "Quanto tempo dura a ração?",
  "Descubra quantos dias o estoque alimenta o lote e quantas sacas comprar até a próxima entrega.",
  [
    field("Sacas disponíveis, inclusive frações", 7.5),
    positive("Peso de cada saca (kg)", 50),
    count("Animais", 10),
    positive("Consumo por animal (kg/dia)", 2),
    count("Dias até a entrega", 20),
  ],
  "Multiplique as sacas pelo peso e divida pelo consumo diário do lote. Para cobrir o prazo, desconte o estoque da demanda e arredonde a compra para sacas inteiras. Use o consumo observado e desconte perdas antes de informar o estoque.",
  (bags, kg, animals, intake, days) => {
    const daily = animals * intake;
    const stock = bags * kg;
    const missing = Math.max(0, daily * days - stock);
    return {
      "Estoque (kg)": stock,
      "Autonomia (dias)": stock / daily,
      "Falta até a entrega (kg)": missing,
      "Compra adicional (sacas)": Math.ceil(missing / kg - 1e-12) || 0,
    };
  },
);
add(
  "Construção civil",
  "area-por-orcamento",
  "Quantos m² posso construir?",
  "Calcule a área que cabe no orçamento da obra depois de separar despesas fixas e uma reserva para imprevistos.",
  [
    money("Orçamento disponível", 150000),
    money("Custo local por m²", 1891.63, 0.01),
    money("Despesas fora do preço por m²", 10000),
    pct("Contingência", 10),
  ],
  "Divida o orçamento por um mais a taxa de contingência em forma decimal. Desconte despesas extras e divida o restante pelo custo unitário. A reserva cobre também os extras. A área é uma estimativa antes das restrições do terreno e do projeto.",
  (budget, price, extras, rate) => {
    const subtotal = budget / (1 + rate / 100);
    return {
      "Área estimada (m²)": Math.max(0, subtotal - extras) / price,
      "Reserva prevista": budget - subtotal,
      "Falta para cobrir os extras com reserva": Math.max(
        0,
        extras * (1 + rate / 100) - budget,
      ),
    };
  },
);
tools.push(...expansion.map((x) => x.tool));
export const recentSlugs = new Set(tools.slice(startNew).map((t) => t.slug));
export const portalLinks = portal.map(
  ({ title, description, slug, category }) => ({
    title,
    description,
    category,
    path: "ferramentas/calculo/" + slug + "/",
    id: "ferramenta:" + slug,
  }),
);
export function display(label: string, value: number) {
  const unit = label.match(/\(([^)]+)\)$/)?.[1];
  if (value === 1 && unit === "sacas") return "1 saca";
  if (value === 1 && unit === "dias") return "1 dia";
  return unit
    ? value.toLocaleString("pt-BR", { maximumFractionDigits: 6 }) + " " + unit
    : value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits:
          Math.abs(value) > 0 && Math.abs(value) < 0.01 ? 6 : 2,
      });
}
