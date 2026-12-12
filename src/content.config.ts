import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import {
  articleSchema,
  guideSchema,
  termSchema,
  trackSchema,
} from "./lib/editorial-schema";

function markdown(folder: string) {
  return glob({
    base: "./src/content",
    pattern: `${folder}/**/*.md`,
    generateId: ({ entry }) => entry.slice(folder.length + 1, -3),
  });
}

export const collections = {
  articles: defineCollection({
    loader: markdown("artigos"),
    schema: articleSchema,
  }),
  guides: defineCollection({
    loader: markdown("guias"),
    schema: guideSchema,
  }),
  tracks: defineCollection({
    loader: markdown("trilhas"),
    schema: trackSchema,
  }),
  glossary: defineCollection({
    loader: markdown("glossario"),
    schema: termSchema,
  }),
};
