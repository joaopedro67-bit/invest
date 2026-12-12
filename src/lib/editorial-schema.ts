import { z } from "astro/zod";

export const editorialId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const text = z.string().trim().min(1);
const date = z.iso.date();
const https = z.url({ protocol: /^https$/ });

const status = z.enum([
  "rascunho",
  "em-revisao",
  "aprovado",
  "publicado",
  "arquivado",
]);

const source = z.strictObject({
  title: text,
  publisher: text,
  url: https,
  accessedAt: date.optional(),
});

const commonFields = {
  slug: editorialId,
  title: text,
  status,
  categoryId: editorialId.optional(),
  subcategoryId: editorialId.optional(),
  tagIds: z.array(editorialId).default([]),
  sources: z.array(source).default([]),
  educationalNotice: text.optional(),
  authorId: editorialId.optional(),
  reviewerIds: z.array(editorialId).default([]),
  origin: z
    .strictObject({
      kind: z.enum(["original", "adaptado"]),
      description: text,
      sourceUrl: https.optional(),
    })
    .optional(),
  license: text.optional(),
  reviewedAt: date.optional(),
  publishedAt: date.optional(),
  updatedAt: date.optional(),
  seo: z.strictObject({ title: text, description: text }).optional(),
};

const fields = {
  ...commonFields,
  summary: text,
  level: z.enum(["iniciante", "intermediario", "avancado"]).optional(),
  readingMinutes: z.number().int().positive().optional(),
  faq: z.array(z.strictObject({ question: text, answer: text })).default([]),
};

export const articleSchema = z.strictObject({
  ...fields,
  kind: z.literal("artigo"),
});

export const guideSchema = z.strictObject({
  ...fields,
  kind: z.literal("guia"),
});

export const trackSchema = z.strictObject({
  ...fields,
  kind: z.literal("trilha"),
  objective: text.optional(),
  prerequisites: z.array(text).default([]),
  steps: z.array(editorialId).default([]),
});

export const termSchema = z.strictObject({
  ...commonFields,
  kind: z.literal("termo"),
  definition: text,
  example: text,
  relatedTermIds: z.array(editorialId).default([]),
  relatedGuideIds: z.array(editorialId).default([]),
});

const labeledId = { id: editorialId, title: text };
export const registrySchema = z.strictObject({
  categories: z.array(
    z.strictObject({ ...labeledId, description: text.optional() }),
  ),
  subcategories: z.array(
    z.strictObject({ ...labeledId, categoryId: editorialId }),
  ),
  tags: z.array(z.strictObject(labeledId)),
  contributors: z.array(
    z.strictObject({
      id: editorialId,
      displayName: text,
      roles: z.array(z.enum(["author", "reviewer"])).min(1),
    }),
  ),
});

export type EditorialRegistry = z.infer<typeof registrySchema>;
