import { dictionaryPairs } from "../data/dictionary.ts";
import { newTools } from "../data/simulators";
import { centers } from "../data/centers";
import { storeItems } from "../data/spreadsheet-store";
import { englishPaths, spanishPaths } from "./locales";
import { economyPaths } from "../data/economy";

import { investorPaths } from "../data/investor";
import { marketPaths } from "../data/world-markets";
import { academyPairs } from "../data/academy-paths";
export const coreIndexablePaths = [
  ...dictionaryPairs.map((p) => p[0]),
  ...academyPairs.map((p) => p[0]),
  ...marketPaths,
  ...investorPaths.filter(
    (p) => !p.match(/\/(hglg11|knri11|bova11|ivvb11|spy|voo)\/$/),
  ),
  ...englishPaths,
  ...spanishPaths,
  "",
  "objetivos/",
  "indicadores/",
  ...economyPaths,
  "minhas-financas/",
  "centrais/",
  ...centers.map(({ id }) => `centrais/${id}/`),
  "modelos/",
  "planilhas/",
  ...storeItems.map(({ slug }) => `planilhas/${slug}/`),
  "ferramentas/juros-compostos/",
  "ferramentas/meta-financeira/",
  ...newTools.map(({ path }) => path),
  "sobre/",
  "contato/",
  "criacao-de-sites/",
  "privacidade/",
  "termos-de-uso/",
  "direitos-autorais/",
];

export function indexingEnabled(site?: URL) {
  return (
    import.meta.env.PROD &&
    site?.protocol === "https:" &&
    import.meta.env.PAGES_INDEXABLE === "true"
  );
}

export function indexablePage(canonical?: URL) {
  const base = import.meta.env.BASE_URL;
  if (
    !canonical ||
    !indexingEnabled(canonical) ||
    !canonical.pathname.startsWith(base)
  )
    return false;
  const path = canonical.pathname.slice(base.length);
  return (
    coreIndexablePaths.includes(path) ||
    /^(?:artigos|guias|trilhas|glossario|categorias)\/(?:[a-z0-9-]+\/)?$/.test(
      path,
    )
  );
}
