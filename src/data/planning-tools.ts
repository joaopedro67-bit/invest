type Option = readonly [value: string, label: string];
type Field = {
  id: string;
  label: string;
  value: string;
  options?: readonly Option[];
  kind?: "text" | "integer" | "decimal";
  min?: number;
  max?: number;
  when?: string;
  help?: string;
};

const select = (
  id: string,
  label: string,
  options: readonly Option[],
  when?: string,
): Field => ({ id, label, value: options[0][0], options, when });
const quantity = (
  id: string,
  label: string,
  value: string,
  settings: Partial<Field> = {},
): Field => ({ id, label, value, min: 0, max: 1_000_000_000, ...settings });
const price = (id: string, label: string): Field =>
  quantity(id, label, "0", {
    help: "Informe o valor em reais. Zero é apenas um ponto de partida.",
  });
const count = quantity("count", "Quantidade inicial do lote", "1", {
  kind: "integer",
  min: 1,
  max: 1_000_000,
});
const duration = quantity("duration", "Prazo", "100", {
  min: 0.001,
  max: 36_000,
});
const ruralDuration = select("durationUnit", "Unidade do prazo", [
  ["day", "Dias"],
  ["month", "Meses de 30 dias"],
]);
const bag = quantity("bagKg", "Peso por saco (kg)", "50", {
  min: 0.001,
  max: 10_000,
  help: "Exemplos de embalagens: 25 kg, 30 kg, 50 kg ou 60 kg. Digite o peso indicado no seu saco.",
});

export const animalProfiles = {
  cattle: {
    title: "Gado bovino · engorda de boi ou vaca",
    duration: "100",
    initialWeight: "360",
    gain: "1,4",
    eggs: "0",
    feed: "8,92",
    note: "Exemplo de confinamento de novilhos cruzados, com 8,92 kg de matéria seca por dia na entrada. O consumo tende a mudar com o peso. Se o insumo for vendido úmido ou na matéria natural, informe o consumo nessa mesma base antes de estimar sacos e custos.",
    source:
      "Senar — Manejo e alimentação de bovinos de corte em confinamento, p. 25",
    url: "https://www.cnabrasil.org.br/assets/arquivos/232-BOVINOCULTURA_NOVO.pdf#page=27",
  },
  broiler: {
    title: "Galinha de corte · frango",
    duration: "42",
    initialWeight: "0,042",
    gain: "0,077048",
    eggs: "0",
    feed: "0,121429",
    note: "Cobb500, lote misto até 42 dias. As médias usam 5,10 kg de ração acumulada e a diferença entre 3,278 kg aos 42 dias e 0,042 kg na eclosão.",
    source: "Cobb — Cobb500 Broiler Performance & Nutrition Supplement",
    url: "https://www.cobbgenetics.com/assets/Cobb-Files/2022-Cobb500-Broiler-Performance-Nutrition-Supplement.pdf#page=4",
  },
  layer: {
    title: "Galinha de postura · ovos",
    duration: "30",
    initialWeight: "0",
    gain: "0",
    eggs: "0,95",
    feed: "0,110",
    note: "Cenário de 30 dias com 95% de postura diária e 110 g de ração por ave por dia, valores dentro das faixas dos padrões Hy-Line Brown. A postura varia com a idade e o período de produção.",
    source: "Hy-Line Brown — Padrões de desempenho em sistemas convencionais",
    url: "https://www.hyline.com/filesimages/Hy-Line-Products/Hy-Line-Product-PDFs/Brown/BRN%20PERF%20ENG.pdf",
  },
  pig: {
    title: "Porco · terminação de suíno",
    duration: "28",
    initialWeight: "84,15",
    gain: "0,87",
    eggs: "0",
    feed: "2,79",
    note: "Peso de entrada, ganho diário e consumo médio foram extraídos do grupo controle de um ensaio de 28 dias. As médias são específicas dos suínos e das condições avaliadas.",
    source:
      "Leal e colaboradores — Desempenho de suínos em terminação, Tabela 2",
    url: "https://doi.org/10.1590/S1519-99402015000300010",
  },
  custom: {
    title: "Outro animal · personalizado",
    duration: "30",
    initialWeight: "",
    gain: "",
    eggs: "",
    feed: "",
    note: "Use médias do seu lote ou de uma fonte adequada à espécie e à fase de produção.",
  },
};

const animal = animalProfiles.cattle;
type PlanningTool = {
  title: string;
  description: string;
  method: string;
  fields: Field[];
  links?: Option[];
};

export const planningTools = {
  "criacao-e-engorda": {
    title: "Simulador de criação e engorda de animais",
    description:
      "Estime peso ou produção, consumo de ração, custos e saldo de um lote.",
    method:
      "Tratamos ganho, postura e consumo diário como médias constantes. O consumo em kg por dia ou mês é por animal. Sacos informados para o período são do lote inteiro. Use a mesma base de peso no consumo e na embalagem. O custo considera a fração consumida ou os sacos inteiros comprados, conforme sua escolha. A projeção presume venda de toda a produção, sem perdas. O saldo desconta apenas os custos informados para o lote. Inclua tributos, comissões e outras despesas aplicáveis nas estimativas antes de comparar cenários.",
    fields: [
      select(
        "profile",
        "Animal e modalidade",
        Object.entries(animalProfiles).map(([id, profile]) => [
          id,
          profile.title,
        ]),
      ),
      {
        id: "animalName",
        label: "Nome do animal personalizado",
        value: "",
        kind: "text",
        when: "custom",
      },
      select(
        "mode",
        "Produção do animal personalizado",
        [
          ["weight", "Peso final"],
          ["eggs", "Ovos"],
        ],
        "custom",
      ),
      count,
      duration,
      ruralDuration,
      quantity(
        "initialWeight",
        "Peso inicial por animal (kg)",
        animal.initialWeight,
        { when: "weight" },
      ),
      quantity("gain", "Ganho médio diário por animal (kg/dia)", animal.gain, {
        when: "weight",
      }),
      quantity("eggs", "Produção média (ovos por animal por dia)", "0", {
        when: "eggs",
      }),
      select("feedUnit", "Unidade de consumo", [
        ["day", "kg por animal por dia"],
        ["month", "kg por animal por mês"],
        ["bags", "Sacos para o lote inteiro no período"],
      ]),
      quantity("feed", "Consumo de ração ou insumo", animal.feed),
      bag,
      select("feedPriceUnit", "Unidade do preço da alimentação", [
        ["bag", "Por saco"],
        ["kg", "Por kg"],
      ]),
      price("feedPrice", "Preço da alimentação (R$)"),
      select("purchase", "Como cobrar a alimentação", [
        ["fraction", "Fração consumida"],
        ["whole", "Compra de sacos inteiros"],
      ]),
      select(
        "weightSale",
        "Unidade de venda",
        [
          ["kg", "Por kg de peso vivo"],
          ["animal", "Por animal"],
        ],
        "weight",
      ),
      select(
        "eggSale",
        "Unidade de venda",
        [
          ["egg", "Por ovo"],
          ["dozen", "Por dúzia"],
        ],
        "eggs",
      ),
      price("salePrice", "Preço de venda (R$)"),
      price("acquisition", "Compra de animais para o lote (R$, opcional)"),
      price("health", "Sanidade do lote (R$, opcional)"),
      price("management", "Manejo do lote (R$, opcional)"),
      price("transport", "Frete e estrutura do lote (R$, opcional)"),
    ],
    links: [
      [
        "https://www.embrapa.br/web/agencia-de-informacao-tecnologica/criacoes/suinos/producao/nutricao/arracoamento/alimentacao-a-vontade",
        "Embrapa — Variação de consumo de suínos por fase",
      ],
    ],
  },
  "conversor-de-unidades": {
    title: "Conversor de unidades e custo unitário",
    description:
      "Converta sacos, quilos, arrobas, ovos, dúzias e caixas, com o custo em cada unidade.",
    method:
      "Uma arroba equivale a 15 kg e uma dúzia tem 12 ovos. Digite o peso ou a capacidade real da embalagem. Na venda de bovinos por arroba de carcaça, informe o peso da carcaça ou estime-o com o rendimento antes de converter.",
    fields: [
      select("unit", "Unidade de origem", [
        ["kg", "Quilo"],
        ["saco", "Saco"],
        ["arroba", "Arroba"],
        ["ovo", "Ovo"],
        ["duzia", "Dúzia de ovos"],
        ["caixa", "Caixa de ovos"],
      ]),
      quantity("quantity", "Quantidade na unidade de origem", "1", {
        min: 0.000001,
      }),
      { ...bag, when: "mass" },
      quantity("boxEggs", "Capacidade da caixa (ovos)", "30", {
        kind: "integer",
        min: 1,
        max: 10_000,
        when: "eggs",
        help: "30 é um exemplo editável. Confira a capacidade da sua caixa.",
      }),
      quantity("price", "Preço total da quantidade informada (R$)", "0"),
    ],
    links: [
      [
        "https://cloud.cnpgc.embrapa.br/bpa-new/files/2023/03/Lista-de-Verificacao-BPA-2023.pdf#page=49",
        "Embrapa — Peso vivo, peso de carcaça e arroba",
      ],
    ],
  },
  "perdas-na-criacao": {
    title: "Simulador de perdas e mortalidade na criação",
    description:
      "Estime quantas unidades restam e compare o custo por unidade e o saldo com e sem perdas.",
    method:
      "O percentual vale para todo o período. Arredondamos a perda esperada ao inteiro mais próximo. A quantidade perdida sai da venda e o custo informado é mantido nos dois cenários. Se os gastos mudarem com a perda, recalcule com uma nova estimativa de custo.",
    fields: [
      { ...count, value: "100" },
      { ...duration, value: "30" },
      ruralDuration,
      quantity("lossRate", "Perda ou mortalidade no período (%)", "0", {
        max: 100,
        help: "O valor inicial de 0% é apenas o cenário sem perdas. Use uma estimativa para o seu lote.",
      }),
      quantity("cost", "Custo total do lote (R$)", "0"),
      quantity("price", "Preço de venda por unidade (R$)", "0"),
    ],
  },
  "inflacao-e-poder-de-compra": {
    title: "Simulador de inflação e poder de compra",
    description:
      "Veja quanto um valor compraria ao longo do tempo e o rendimento necessário para acompanhar os preços.",
    method:
      "Aplicamos a variação composta ao longo do prazo. Uma taxa anual usa 12 meses por ano. O valor necessário acompanha a variação acumulada dos preços. O poder de compra sem rendimento é o valor nominal dividido pelo fator acumulado. A taxa pode ser negativa para simular deflação.",
    fields: [
      quantity("value", "Valor atual (R$)", "1000", { min: 0.01 }),
      quantity("rate", "Taxa de inflação estimada (%)", "0", {
        min: -99.99,
        max: 1_000,
        help: "Informe a taxa do seu cenário. O valor inicial de 0% não representa o IPCA.",
      }),
      select("rateUnit", "Frequência da taxa", [
        ["year", "Anual"],
        ["month", "Mensal"],
      ]),
      quantity("duration", "Prazo", "12", { min: 0.01, max: 1_200 }),
      select("durationUnit", "Unidade do prazo", [
        ["month", "Meses"],
        ["year", "Anos"],
      ]),
    ],
    links: [
      [
        "https://www.ibge.gov.br/explica/inflacao.php",
        "IBGE — Inflação e poder de compra",
      ],
    ],
  },
} satisfies Record<string, PlanningTool>;

export type PlanningSlug = keyof typeof planningTools;
