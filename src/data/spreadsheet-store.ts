export const products = [
  {
    slug: "producao-leiteira",
    name: "Gestão de produção leiteira",
    price: 9.9,
    intro:
      "Acompanhe a receita do leite e identifique quanto custa cada litro vendido.",
    benefits: [
      "Registre alimentação, sanidade, mão de obra e energia no mesmo período.",
      "Compare volume produzido com volume vendido e calcule litros por vaca-dia.",
      "Confira o resultado, o custo médio por litro e a evolução mês a mês.",
    ],
    tools: ["producao-leiteira", "equilibrio-rural"],
  },
  {
    slug: "custos-por-hectare",
    name: "Gestão agrícola e custos por hectare",
    price: 9.9,
    intro:
      "Organize os custos da safra e compare o gasto por hectare com a produtividade.",
    benefits: [
      "Separe sementes, adubos, equipamentos, mão de obra e outros gastos.",
      "Informe as áreas do ciclo e o volume colhido para calcular produtividade.",
      "Acompanhe receita, resultado e custo por quilograma no painel mensal.",
    ],
    tools: ["plantio-hectare", "produtividade-graos", "lucro-hectare"],
  },
  {
    slug: "alimentacao-animal",
    name: "Controle de custos com alimentação animal",
    price: 7.9,
    intro:
      "Saiba quanto custa alimentar o lote e compare o custo por animal e por quilo de ganho.",
    benefits: [
      "Registre concentrado, volumoso, suplementos, frete e manejo.",
      "Acompanhe perdas, quantidade aproveitada e conversão alimentar.",
      "Compare o custo por animal-dia e por quilo de ganho entre períodos.",
    ],
    tools: [
      "custo-de-racao",
      "duracao-estoque-racao",
      "custo-silagem",
      "criacao-e-engorda",
    ],
  },
  {
    slug: "financeiro-pessoal",
    name: "Controle financeiro pessoal",
    price: 5,
    intro: "Planeje o mês com um limite de despesas e uma meta de economia.",
    benefits: [
      "Registre renda principal, renda extra, despesas e dívidas por categoria.",
      "Compare o saldo do mês com a meta que você definiu.",
      "Veja a taxa de economia e a folga no orçamento ao longo do ano.",
    ],
    tools: [
      "orcamento-mensal",
      "meta-financeira",
      "reserva-de-emergencia",
      "corte-de-gastos",
      "quitacao-de-dividas",
      "juros-compostos",
    ],
  },
  {
    slug: "financeiro-empresarial",
    name: "Controle financeiro empresarial",
    price: 9.9,
    intro: "Controle entradas, saídas e saldo acumulado de caixa da empresa.",
    benefits: [
      "Separe os movimentos operacionais de investimentos e financiamentos.",
      "Acompanhe geração de caixa, fluxo líquido e saldo final mês a mês.",
      "Defina um caixa mínimo e identifique períodos em que o saldo fica abaixo dele.",
    ],
    tools: ["preco-venda", "custo-producao-unitario", "margem-lucro"],
  },
] as const;

export const bundle = {
  slug: "pacote-completo",
  name: "Pacote das cinco planilhas",
  price: 24.9,
  intro:
    "As cinco planilhas Excel para agro, finanças pessoais e gestão empresarial.",
  benefits: [
    "Inclui os cinco arquivos XLSX individuais.",
    "Use os painéis e lançamentos de cada área em arquivos separados.",
  ],
  tools: [],
} as const;
export const storeItems = [...products, bundle];
export type StoreItem = {
  slug: string;
  name: string;
  price: number;
  intro: string;
  benefits: readonly string[];
  tools: readonly string[];
  previews?: readonly string[];
  download?: string;
};
type BrazilianSlug = (typeof storeItems)[number]["slug"];
export const bundleSavings =
  (products.reduce(
    (total, product) => total + Math.round(product.price * 100),
    0,
  ) -
    Math.round(bundle.price * 100)) /
  100;

// Preencha cada chave com o link real de pagamento único da Kiwify.
const checkoutUrls: Record<BrazilianSlug, string> = {
  "financeiro-pessoal": "https://pay.kiwify.com.br/I9kDRmM",
  "producao-leiteira": "https://pay.kiwify.com.br/u9T0ILU",
  "custos-por-hectare": "https://pay.kiwify.com.br/X4h966V",
  "alimentacao-animal": "https://pay.kiwify.com.br/mTMMUje",
  "financeiro-empresarial": "https://pay.kiwify.com.br/l6ji7xh",
  "pacote-completo": "https://pay.kiwify.com.br/tnVRVis",
};
// Configure USD checkouts and affiliate offers only after the URLs are issued by the provider.
export const usCommerce: {
  checkouts: Readonly<Record<string, string>>;
  affiliateOffers: readonly { label: string; url: string }[];
  courses: readonly { title: string; url: string }[];
} = {
  checkouts: {
    "producao-leiteira": "https://pay.kiwify.com/pei8zFJ",
    "custos-por-hectare": "https://pay.kiwify.com/EaFQITq",
    "alimentacao-animal": "https://pay.kiwify.com/D3dbAav",
    "financeiro-pessoal": "https://pay.kiwify.com/6KhK3s1",
    "financeiro-empresarial": "https://pay.kiwify.com.br/kx1Al0m",
    "farm-bundle": "https://pay.kiwify.com.br/JEgihaG",
    "pacote-completo": "https://pay.kiwify.com.br/PueSfeN",
  },
  affiliateOffers: [],
  courses: [],
};

export function checkoutFor(slug: string, english = false) {
  const urls: Readonly<Record<string, string>> = english
    ? usCommerce.checkouts
    : checkoutUrls;
  const value = Object.hasOwn(urls, slug) ? urls[slug] : undefined;
  if (!value) return;
  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      (url.origin === "https://pay.kiwify.com.br" ||
        (english && url.origin === "https://pay.kiwify.com")) &&
      /^\/[A-Za-z0-9]+\/?$/.test(url.pathname) &&
      !url.username &&
      !url.password
    )
      return url.href;
  } catch {
    return;
  }
}
export const formatStorePrice = (price: number, english = false) =>
  new Intl.NumberFormat(english ? "en-US" : "pt-BR", {
    style: "currency",
    currency: english ? "USD" : "BRL",
  }).format(price);

const productCopy = [
  [
    "Dairy Production Tracker",
    "Track milk revenue and the cost of each gallon sold.",
    [
      "Log feed, animal health, labor, and energy costs.",
      "Compare milk produced and sold, and calculate gallons per cow per day.",
      "Review the monthly trends and average cost per gallon.",
    ],
  ],
  [
    "Crop Costs per Acre",
    "Track crop expenses and compare cost per acre with yield.",
    [
      "Separate seed, fertilizer, equipment, labor, and other costs.",
      "Track acreage and harvest volume to calculate yield.",
      "Review revenue, net results, and cost per pound.",
    ],
  ],
  [
    "Livestock Feed Cost Tracker",
    "Track feeding costs per animal and per pound of weight gained.",
    [
      "Log concentrates, forage, supplements, freight, and handling.",
      "Track losses, usable feed, and feed conversion.",
      "Compare daily costs per animal and cost of weight gain.",
    ],
  ],
  [
    "Personal Budget Spreadsheet",
    "Plan monthly expenses and track progress toward a savings goal.",
    [
      "Track regular and extra income, expenses, and debt.",
      "Compare monthly balances with your savings goal.",
      "Review your saving rate and available cash over the year.",
    ],
  ],
  [
    "Business Cash Flow Tracker",
    "Track cash coming in, cash going out, and your running business balance.",
    [
      "Separate operating, investing, and financing cash flows.",
      "Track cash generation, net flow, and ending balance by month.",
      "Set a minimum balance and flag months that fall below it.",
    ],
  ],
] as const;

export const usProducts: StoreItem[] = products.map((item, index) => {
  const [name, intro, benefits] = productCopy[index];
  return {
    ...item,
    name,
    intro,
    benefits,
    price: item.slug === "financeiro-pessoal" ? 4.99 : 7.99,
  };
});

export const usBundle: StoreItem = {
  ...bundle,
  name: "Complete Five-Spreadsheet Bundle",
  price: 19.99,
  intro:
    "Five Excel workbooks for farming, personal budgets, and business cash flow.",
  benefits: [
    "Includes the five individual Excel workbooks.",
    "Use separate dashboards and records for each area.",
  ],
  previews: usProducts.map(({ slug }) => slug),
};

export const usStoreItems: StoreItem[] = [
  ...usProducts,
  {
    slug: "budget-demo",
    name: "Free Monthly Budget Demo",
    price: 0,
    intro: "Try a blank monthly budget template in U.S. dollars.",
    benefits: [
      "Track income and expenses by category.",
      "Open the CSV in Excel or another spreadsheet app.",
    ],
    tools: ["orcamento-mensal"],
    previews: [],
    download: "modelos/en/monthly-budget.csv",
  },
  {
    slug: "farm-bundle",
    name: "Three-Spreadsheet Farm Bundle",
    price: 12.99,
    intro:
      "Combine dairy, crop, and feed cost tracking in three Excel workbooks.",
    benefits: [
      "Includes dairy production, crop costs, and livestock feed costs.",
      "Keep separate records and dashboards for each area.",
    ],
    tools: ["producao-leiteira", "plantio-hectare", "custo-de-racao"],
    previews: usProducts.slice(0, 3).map(({ slug }) => slug),
  },
  usBundle,
];

export const usBundleSavings =
  (usProducts.reduce((total, item) => total + Math.round(item.price * 100), 0) -
    Math.round(usBundle.price * 100)) /
  100;
