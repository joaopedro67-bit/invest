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
export type StoreItem = (typeof storeItems)[number];
export const bundleSavings =
  (products.reduce(
    (total, product) => total + Math.round(product.price * 100),
    0,
  ) -
    Math.round(bundle.price * 100)) /
  100;

// Preencha cada chave com o link real de pagamento único da Kiwify.
const checkoutUrls: Record<StoreItem["slug"], string> = {
  "financeiro-pessoal": "https://pay.kiwify.com.br/I9kDRmM",
  "producao-leiteira": "https://pay.kiwify.com.br/u9T0ILU",
  "custos-por-hectare": "https://pay.kiwify.com.br/X4h966V",
  "alimentacao-animal": "https://pay.kiwify.com.br/mTMMUje",
  "financeiro-empresarial": "https://pay.kiwify.com.br/l6ji7xh",
  "pacote-completo": "https://pay.kiwify.com.br/tnVRVis",
};
export function checkoutFor(slug: StoreItem["slug"]) {
  const value = checkoutUrls[slug];
  if (!value) return;
  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      url.origin === "https://pay.kiwify.com.br" &&
      /^\/[A-Za-z0-9]+\/?$/.test(url.pathname) &&
      !url.username &&
      !url.password
    )
      return url.href;
  } catch {
    return;
  }
}
export const formatStorePrice = (price: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    price,
  );
