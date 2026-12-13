export const coreIndexablePaths = [
  "",
  "objetivos/",
  "ferramentas/juros-compostos/",
  "ferramentas/meta-financeira/",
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
