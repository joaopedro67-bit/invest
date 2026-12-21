import { usTools } from "../data/us-tools.ts";
import { usPages } from "../data/us-pages.ts";

export const localizedPairs = [
  ["", "en/"],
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
  "en/",
  ...Object.keys(usTools)
    .concat(Object.keys(usPages))
    .map((slug) => `en/${slug}/`),
];

export function alternates(path: string) {
  return localizedPairs.find(([pt, en]) => pt === path || en === path);
}
