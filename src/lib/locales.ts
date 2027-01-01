import { dictionaryPairs } from "../data/dictionary.ts";
import { centers } from "../data/centers.ts";
import { localizedPortalTools } from "../data/portal-tools.en.ts";
import { storeItems, usStoreItems } from "../data/spreadsheet-store.ts";
import { usTools } from "../data/us-tools.ts";
import { usPages } from "../data/us-pages.ts";
import { economyPaths, economyEnglishPaths } from "../data/economy.ts";

import { investorPaths, investorEnglishPaths } from "../data/investor.ts";
import { marketPaths, marketEnglishPaths } from "../data/world-markets.ts";
import { academyPairs } from "../data/academy-paths.ts";
import { esTools } from "../data/es-tools.ts";
import { spanishSections } from "../data/spanish-content.ts";
export const localizedPairs = [
  ...dictionaryPairs,
  ...academyPairs,
  ...marketPaths.map((p, i) => [p, marketEnglishPaths[i]] as const),
  ...investorPaths.map((p, i) => [p, investorEnglishPaths[i]] as const),
  ["", "en/"],
  ...centers.map(({ id }) => [`centrais/${id}/`, `en/hubs/${id}/`] as const),
  ["busca/", "en/search/"],
  ["guias/", "en/guides/"],
  ["categorias/", "en/categories/"],
  ["categorias/planejamento-financeiro/", "en/categories/financial-planning/"],
  ["glossario/", "en/glossary/"],
  ["trilhas/", "en/learning-paths/"],
  ["guias/montar-orcamento-mensal/", "en/monthly-budget-guide/"],
  ["guias/montar-reserva-de-emergencia/", "en/emergency-fund-guide/"],
  ["guias/planejar-despesas-anuais/", "en/annual-expenses-guide/"],
  [
    "guias/estimar-custo-de-obra-por-metro-quadrado/",
    "en/construction-cost-guide/",
  ],
  ["trilhas/primeiro-orcamento/", "en/first-budget-learning-path/"],
  ["glossario/orcamento-pessoal/", "en/budget-term/"],
  ["glossario/despesa/", "en/expense-term/"],
  ["glossario/receita/", "en/income-term/"],
  ["glossario/reserva-de-emergencia/", "en/emergency-fund-term/"],
  ["glossario/saldo-do-orcamento/", "en/budget-balance-term/"],
  ["indicadores/", "en/indicators/"],
  ...economyPaths.map(
    (path, index) => [path, economyEnglishPaths[index]] as const,
  ),
  ["painel/", "en/dashboard/"],
  ["minhas-financas/", "en/my-finances/"],
  ["ferramentas/custo-de-racao/", "en/feed-cost-and-conversion-calculator/"],
  [
    "ferramentas/planejamento/criacao-e-engorda/",
    "en/livestock-production-calculator/",
  ],
  [
    "ferramentas/planejamento/perdas-na-criacao/",
    "en/livestock-loss-calculator/",
  ],
  [
    "ferramentas/planejamento/conversor-de-unidades/",
    "en/feed-and-egg-unit-converter/",
  ],

  ...Object.entries(localizedPortalTools).map(
    ([slug, { source }]) =>
      [`ferramentas/calculo/${source.slug}/`, `en/${slug}/`] as const,
  ),
  ["planilhas/", "en/spreadsheets/"],
  ...storeItems.map(
    ({ slug }) => [`planilhas/${slug}/`, `en/spreadsheets/${slug}/`] as const,
  ),
  ["direitos-autorais/", "en/copyright/"],
  ["objetivos/", "en/goals/"],
  ["centrais/", "en/hubs/"],
  ["favoritos/", "en/favorites/"],
  ["modelos/", "en/templates/"],
  ["ferramentas/orcamento-mensal/", "en/monthly-budget-calculator/"],
  ["ferramentas/reserva-de-emergencia/", "en/emergency-fund-calculator/"],
  ["ferramentas/parcela-ou-a-vista/", "en/installments-vs-upfront-calculator/"],
  ["ferramentas/corte-de-gastos/", "en/spending-cut-calculator/"],
  ["sobre/", "en/about/"],
  ["contato/", "en/contact/"],
  ["privacidade/", "en/privacy/"],
  ["termos-de-uso/", "en/terms/"],
  ["ferramentas/juros-compostos/", "en/compound-interest-calculator/"],
  ["ferramentas/meta-financeira/", "en/savings-calculator/"],
  [
    "ferramentas/planejamento/inflacao-e-poder-de-compra/",
    "en/inflation-calculator/",
  ],
] as const;

export const englishPaths = [
  ...dictionaryPairs.map((p) => p[1]),
  ...academyPairs.map((p) => p[1]),
  ...marketEnglishPaths,
  ...investorEnglishPaths.filter(
    (p) => !p.match(/\/(hglg11|knri11|bova11|ivvb11|spy|voo)\/$/),
  ),
  "en/",
  "en/goals/",
  "en/hubs/",
  ...centers.map(({ id }) => `en/hubs/${id}/`),
  "en/templates/",
  "en/guides/",
  "en/categories/",
  "en/categories/financial-planning/",
  "en/glossary/",
  "en/learning-paths/",
  "en/indicators/",
  ...economyEnglishPaths,
  "en/my-finances/",
  "en/spreadsheets/",
  ...usStoreItems.map(({ slug }) => `en/spreadsheets/${slug}/`),
  ...Object.keys(usTools)
    .concat(Object.keys(usPages))
    .map((slug) => `en/${slug}/`),
];

export function alternates(path: string) {
  return localizedPairs.find(([pt, en]) => pt === path || en === path);
}

export const spanishPaths = [
  "es/",
  ...spanishSections
    .filter((page) => page.indexable)
    .map((page) => `es/${page.slug}/`),
  ...esTools.map((tool) => `es/${tool.slug}/`),
];

const spanishEquivalents = [
  { es: "es/", pt: "", en: "en/" },
  ...spanishSections.flatMap((page) =>
    page.equivalents ? [{ es: `es/${page.slug}/`, ...page.equivalents }] : [],
  ),
  ...esTools.map((tool) => ({
    es: `es/${tool.slug}/`,
    pt: tool.equivalents.pt?.replace(/^\//, ""),
    en: tool.equivalents.en?.replace(/^\//, ""),
  })),
].filter(({ pt, en }) => {
  const pair = localizedPairs.find(([p, e]) => p === pt || e === en);
  return !pair || (pair[0] === pt && pair[1] === en);
});

export function languageGroup(path: string) {
  const pair = alternates(path);
  const esMatch = spanishEquivalents.find((row) =>
    [row.es, row.pt, row.en].includes(path),
  );
  if (path.startsWith("es/") && !esMatch) return [];
  const pt = pair?.[0] ?? esMatch?.pt;
  const en = pair?.[1] ?? esMatch?.en;
  const es =
    esMatch && (!pair || (esMatch.pt === pt && esMatch.en === en))
      ? esMatch.es
      : undefined;
  const parts = [
    ["pt-BR", pt],
    ["en-US", en],
    ["es", es],
  ].filter((entry): entry is [string, string] => entry[1] !== undefined);
  return parts.length > 1 && pt !== undefined
    ? [...parts, ["x-default", pt] as [string, string]]
    : parts;
}

export function englishPath(path: string) {
  const clean = path.split("#", 1)[0];
  const fragment = path.slice(clean.length);
  const alternatives: Readonly<Record<string, string>> = {
    "ferramentas/quitacao-de-dividas/": "en/credit-card-payoff-calculator/",
    "ferramentas/calculo/emprestimo-pessoal/": "en/loan-calculator/",
    "ferramentas/calculo/juros-cartao/": "en/credit-card-payoff-calculator/",
    "ferramentas/calculo/comparador-renda-fixa/": "en/investment-calculator/",
    "ferramentas/calculo/poupanca/": "en/apy-calculator/",
    "ferramentas/calculo/salario-liquido/": "en/take-home-pay-calculator/",
    "ferramentas/calculo/horas-extras/": "en/overtime-pay-calculator/",
    "ferramentas/calculo/custo-arroba/": "en/cattle-carcass-cost-calculator/",
    "ferramentas/calculo/hectares-alqueires/":
      "en/land-area-converter-calculator/",
  };
  return (alternates(clean)?.[1] ?? alternatives[clean] ?? clean) + fragment;
}
