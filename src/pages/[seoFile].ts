import type { APIRoute, GetStaticPaths } from "astro";
import { adsensePublisher } from "../lib/adsense";
import {
  categoryHref,
  editorialHref,
  editorialSections,
  getCategoryListings,
  getPublicEditorialEntries,
} from "../lib/editorial-content";
import { coreIndexablePaths, indexingEnabled } from "../lib/seo";
import { alternates } from "../lib/locales";

const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");

export const getStaticPaths: GetStaticPaths = () => {
  const site = import.meta.env.SITE ? new URL(import.meta.env.SITE) : undefined;
  if (!indexingEnabled(site)) return [];
  return [
    { params: { seoFile: "sitemap.xml" } },
    ...(adsensePublisher(site) ? [{ params: { seoFile: "ads.txt" } }] : []),
    ...(import.meta.env.BASE_URL === "/"
      ? [{ params: { seoFile: "robots.txt" } }]
      : []),
  ];
};

export const GET: APIRoute = async ({ site, params }) => {
  const base = import.meta.env.BASE_URL;
  if (params.seoFile === "ads.txt") {
    const publisher = adsensePublisher(site);
    if (!publisher) return new Response(null, { status: 404 });
    return new Response(
      `google.com, ${publisher.slice(3)}, DIRECT, f08c47fec0942fa0\n`,
      {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      },
    );
  }
  if (params.seoFile === "robots.txt") {
    return new Response(
      `User-agent: *\nDisallow:\nSitemap: ${new URL(`${base}sitemap.xml`, site)}\n`,
      {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      },
    );
  }

  const catalog = await getPublicEditorialEntries();
  const entries = Object.values(catalog).flat();
  const categories = getCategoryListings(entries);
  const pages = new Map<string, string | undefined>(
    coreIndexablePaths.map((path) => [`${base}${path}`, undefined]),
  );
  for (const entry of entries) {
    pages.set(`${base}${editorialSections[entry.data.kind].slug}/`, undefined);
    pages.set(
      editorialHref(entry),
      entry.data.updatedAt ?? entry.data.publishedAt,
    );
  }
  if (categories.length) pages.set(`${base}categorias/`, undefined);
  for (const category of categories)
    pages.set(categoryHref(category.id), undefined);

  const urls = [...pages]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([path, lastmod]) => {
      const loc = escapeXml(new URL(path, site).href);
      const pair = alternates(path.slice(base.length));
      const localized = pair?.every((target) => pages.has(base + target))
        ? [
            ["pt-BR", pair[0]],
            ["en-US", pair[1]],
            ["x-default", pair[0]],
          ].map(
            ([language, target]) =>
              `<xhtml:link rel="alternate" hreflang="${language}" href="${escapeXml(new URL(base + target, site).href)}"/>`,
          )
        : [];
      return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}${localized.join("")}</url>`;
    });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
    {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    },
  );
};
