import { dictionaryPairs } from "../data/dictionary.ts";
import { getCollection, type CollectionEntry } from "astro:content";
import registryData from "../data/editorial-registry.json";
import { editorialId, registrySchema } from "./editorial-schema";

export type EditorialEntry =
  | CollectionEntry<"articles">
  | CollectionEntry<"guides">
  | CollectionEntry<"tracks">
  | CollectionEntry<"glossary">;

export const editorialSections = {
  artigo: { slug: "artigos", title: "Artigos" },
  guia: { slug: "guias", title: "Guias" },
  trilha: { slug: "trilhas", title: "Trilhas" },
  termo: { slug: "glossario", title: "Dicionário Financeiro" },
} as const;

export function editorialHref(entry: EditorialEntry) {
  const section = editorialSections[entry.data.kind].slug;
  return `${import.meta.env.BASE_URL}${section}/${entry.data.slug}/`;
}

export function categoryHref(id: string) {
  return `${import.meta.env.BASE_URL}categorias/${id}/`;
}

export function getEditorialRegistry() {
  return registrySchema.parse(registryData);
}

const publicationDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "America/Sao_Paulo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function reportDuplicates(values: string[], field: string, errors: string[]) {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) errors.push(`${field}: valor repetido "${value}"`);
    seen.add(value);
  }
}

function validateEditorial(entries: EditorialEntry[]) {
  const registry = getEditorialRegistry();
  const errors: string[] = [];
  for (const [field, rows] of Object.entries(registry)) {
    reportDuplicates(
      rows.map(({ id }) => id),
      `editorial-registry.${field}`,
      errors,
    );
  }
  const categories = new Set(registry.categories.map(({ id }) => id));
  const subcategories = new Map(
    registry.subcategories.map(({ id, categoryId }) => [id, categoryId]),
  );
  const tags = new Set(registry.tags.map(({ id }) => id));
  const contributors = new Map(
    registry.contributors.map(({ id, roles }) => [id, roles]),
  );
  for (const [id, categoryId] of subcategories) {
    if (!categories.has(categoryId)) {
      errors.push(
        `editorial-registry.subcategories.${id}: categoria "${categoryId}" inexistente`,
      );
    }
  }

  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  reportDuplicates(
    entries.map(({ id }) => id),
    "catálogo.id",
    errors,
  );
  reportDuplicates(
    entries.map(({ data }) => `${data.kind}/${data.slug}`),
    "catálogo.kind/slug",
    errors,
  );
  const today = publicationDate.format(new Date());

  for (const entry of entries) {
    const { id, data, body } = entry;
    const problem = (field: string, detail: string) => {
      errors.push(`${entry.collection}/${id}.${field}: ${detail}`);
    };

    if (!editorialId.safeParse(id).success) {
      problem("id", "use um arquivo direto com nome em minúsculas e hífens");
    }
    if (data.categoryId && !categories.has(data.categoryId)) {
      problem("categoryId", `categoria "${data.categoryId}" inexistente`);
    }
    if (data.subcategoryId) {
      const parent = subcategories.get(data.subcategoryId);
      if (!parent || parent !== data.categoryId) {
        problem(
          "subcategoryId",
          "a subcategoria deve pertencer à categoria da entrada",
        );
      }
    }
    for (const tagId of data.tagIds) {
      if (!tags.has(tagId)) problem("tagIds", `tag "${tagId}" inexistente`);
    }
    if (data.authorId && !contributors.get(data.authorId)?.includes("author")) {
      problem("authorId", `autor "${data.authorId}" sem cadastro nessa função`);
    }
    for (const reviewerId of data.reviewerIds) {
      if (!contributors.get(reviewerId)?.includes("reviewer")) {
        problem(
          "reviewerIds",
          `revisor "${reviewerId}" sem cadastro nessa função`,
        );
      }
    }
    const fields = {
      tagIds: data.tagIds,
      reviewerIds: data.reviewerIds,
      ...(data.kind === "trilha" ? { steps: data.steps } : {}),
      ...(data.kind === "termo"
        ? {
            relatedTermIds: data.relatedTermIds,
            relatedGuideIds: data.relatedGuideIds,
          }
        : {}),
    };
    for (const [field, ids] of Object.entries(fields)) {
      reportDuplicates(ids, `${entry.collection}/${id}.${field}`, errors);
    }

    for (const field of ["publishedAt", "updatedAt", "reviewedAt"] as const) {
      const value = data[field];
      if (value && value > today) problem(field, "data futura");
    }
    if (data.origin?.kind === "adaptado" && !data.origin.sourceUrl) {
      problem("origin.sourceUrl", "obrigatório para conteúdo adaptado");
    }
    if (data.publishedAt && !["publicado", "arquivado"].includes(data.status)) {
      problem("publishedAt", "reservado para conteúdo publicado ou arquivado");
    }
    if (
      data.updatedAt &&
      (!data.publishedAt || data.updatedAt < data.publishedAt)
    ) {
      problem(
        "updatedAt",
        "a atualização requer uma data de publicação anterior ou igual",
      );
    }
    if (data.status === "publicado" && !data.publishedAt) {
      problem("publishedAt", "obrigatório no estado publicado");
    }

    if (
      data.status === "aprovado" ||
      data.status === "publicado" ||
      (data.status === "arquivado" && data.publishedAt)
    ) {
      const required = {
        categoryId: data.categoryId,
        sources: data.sources.length,
        authorId: data.authorId,
        reviewerIds: data.reviewerIds.length,
        reviewedAt: data.reviewedAt,
        origin: data.origin,
        license: data.license,
        seo: data.seo,
        ...(data.kind !== "termo"
          ? {
              body: body?.trim(),
              level: data.level,
              readingMinutes: data.readingMinutes,
              educationalNotice: data.educationalNotice,
            }
          : {}),
        ...(data.kind === "trilha"
          ? { objective: data.objective, steps: data.steps.length }
          : {}),
      };
      for (const [field, value] of Object.entries(required)) {
        if (!value) problem(field, "obrigatório após aprovação editorial");
      }
    }

    if (data.kind === "termo") {
      for (const termId of data.relatedTermIds) {
        if (termId === id || byId.get(termId)?.data.kind !== "termo") {
          problem(
            "relatedTermIds",
            `"${termId}" deve identificar outro termo existente`,
          );
        }
      }
      for (const guideId of data.relatedGuideIds) {
        if (byId.get(guideId)?.data.kind !== "guia") {
          problem(
            "relatedGuideIds",
            `"${guideId}" deve identificar um guia existente`,
          );
        }
      }
    }

    if (data.kind === "trilha") {
      for (const step of data.steps) {
        const target = byId.get(step);
        if (target?.data.kind !== "artigo" && target?.data.kind !== "guia") {
          problem(
            "steps",
            `"${step}" deve identificar um artigo ou guia existente`,
          );
        } else if (
          data.status === "publicado" &&
          target.data.status !== "publicado"
        ) {
          problem(
            "steps",
            `"${step}" precisa estar publicado para integrar uma trilha pública`,
          );
        }
      }
    }
  }
  if (errors.length) {
    throw new Error(`Validação editorial:\n- ${errors.join("\n- ")}`);
  }
}

async function getEditorialEntries(
  visible: (entry: EditorialEntry) => boolean,
) {
  const [articles, guides, tracks, glossary] = await Promise.all([
    getCollection("articles"),
    getCollection("guides"),
    getCollection("tracks"),
    getCollection("glossary"),
  ]);
  validateEditorial([...articles, ...guides, ...tracks, ...glossary]);
  return {
    articles: articles.filter(visible),
    guides: guides.filter(visible),
    tracks: tracks.filter(visible),
    glossary: glossary.filter(visible),
  };
}

export function getCategoryListings(entries: EditorialEntry[]) {
  const registry = getEditorialRegistry();
  return registry.categories.flatMap((category) => {
    const items = entries.filter(({ data }) => data.categoryId === category.id);
    if (!items.length) return [];
    const subcategories = registry.subcategories
      .filter(({ categoryId }) => categoryId === category.id)
      .map(({ id, title }) => ({
        id,
        title,
        entries: items.filter(({ data }) => data.subcategoryId === id),
      }))
      .filter(({ entries }) => entries.length);
    return [
      {
        ...category,
        directEntries: items.filter(({ data }) => !data.subcategoryId),
        subcategories,
      },
    ];
  });
}

export function getPublicEditorialEntries() {
  return getEditorialEntries(({ data }) => data.status === "publicado");
}

export function getEditorialPageEntries() {
  if (!import.meta.env.DEV) return getPublicEditorialEntries();
  return getEditorialEntries(
    ({ data }) =>
      data.status === "publicado" ||
      data.status === "em-revisao" ||
      data.status === "aprovado",
  );
}

export async function publicEditorialPathExists(
  path: string,
): Promise<boolean> {
  if (dictionaryPairs.some(([pt]) => pt === path)) return true;
  const section = path.split("/")[0];
  if (
    section !== "categorias" &&
    !Object.values(editorialSections).some(({ slug }) => slug === section)
  )
    return true;
  const pages = await getPublicEditorialEntries();
  const entries = Object.values(pages).flat();
  if (section === "categorias") {
    const categories = getCategoryListings(entries);
    return path === "categorias/"
      ? categories.length > 0
      : categories.some(({ id }) => `categorias/${id}/` === path);
  }
  return entries.some((entry) => {
    const slug = editorialSections[entry.data.kind].slug;
    return path === `${slug}/` || path === `${slug}/${entry.data.slug}/`;
  });
}
