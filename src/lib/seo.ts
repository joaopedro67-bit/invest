import { newTools } from "../data/simulators";
import { centers } from "../data/centers";
import { storeItems } from "../data/spreadsheet-store";
import { englishPaths } from "./locales";
import { economyPaths } from "../data/economy";

export const coreIndexablePaths = [
  ...englishPaths,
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
