---
name: sep-sitemap
description: "Gerar e auditar sitemap, robots, canonical e hreflang do Simula e Poupa."
---

Use PowerShell de processo com $env:PAGES_ORIGIN="https://simulaepoupa.com" e $env:PAGES_INDEXABLE="true". Rode npm run build. Revise src/pages/[seoFile].ts com -LiteralPath, src/lib/seo.ts e src/lib/locales.ts. Corrija cadastros na origem. Confira dist/sitemap.xml por loc único, index.html correspondente, canonical idêntico, ausência de noindex, alternâncias recíprocas e x-default. Confira robots.txt e exclusão de painéis privados. Rode node --test tests/editorial.test.mjs. npm run seo:map sobrescreve docs/KEYWORD-MAP.csv, use só quando o mapa fizer parte da tarefa. Confirme o total público após publicação.
