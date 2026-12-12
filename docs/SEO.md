# SEO técnico e editorial

**Estado: plano para as fases indicadas no [roadmap](../ROADMAP.md).** A execução exige site, rotas canônicas e conteúdo revisado.

## Fundação técnica

- Gerar HTML semântico em pt-BR com título principal, hierarquia, landmarks, links rastreáveis, texto alternativo, imagens responsivas e dimensões explícitas. Organizar URLs legíveis com slugs estáveis e breadcrumbs de acordo com categorias e trilhas.
- Definir título, descrição, canônica HTTPS e Open Graph por rota. Incluir título, descrição, URL e imagem social com direitos confirmados. Consistência de origem e prefixo entre canônica, navegação e sitemap.
- Gerar sitemap XML apenas com URLs canônicas publicáveis. Usar `lastmod` quando a alteração substantiva for real. Em site de projeto no GitHub Pages, `/<repository>/robots.txt` não funciona como política do host. Publicar robots.txt na raiz apenas com controle do host. Sem esse controle, enviar o sitemap diretamente pelo Search Console com propriedade de prefixo, e manter rascunhos fora do build.
- Verificar o site no Search Console após autorização de publicação. Conferir indexação, sitemap, erros, tendências e relatórios de Core Web Vitals. Usar testes de campo quando houver dados suficientes. [Robots.txt](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt) · [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals).
- Ligar guias, termos, trilhas, cotações e calculadoras quando a relação ajudar o leitor. Oferecer páginas de categoria com seleção útil e evitar indexação de combinações vazias, rascunhos e páginas sem valor próprio.

## Dados estruturados

| Tipo | Uso proposto |
| --- | --- |
| [Article](https://schema.org/Article) | Guias e artigos originais com autoria, imagem e datas reais. |
| [BreadcrumbList](https://schema.org/BreadcrumbList) | Navegação hierárquica conforme a rota visível. |
| [DefinedTerm](https://schema.org/DefinedTerm) | Definições do glossário vinculadas ao conjunto de termos quando apropriado. |
| [WebApplication](https://schema.org/WebApplication) | Calculadoras com função e dados visíveis coerentes. Nunca inventar notas ou preços. |
| [FAQPage](https://schema.org/FAQPage) | Avaliar onde houver perguntas e respostas editoriais visíveis. O Google descontinuou o resultado rico de FAQ em 2026. |

Validar Schema.org e usar os testes do Google para tipos elegíveis. Dados estruturados não garantem destaque. [Atualizações do Google Search Central](https://developers.google.com/search/updates).

## YMYL e E-E-A-T

Finanças têm impacto potencial no bem-estar financeiro. Adotar evidência de experiência pertinente, conhecimento especializado e confiança pela própria página. Identificar autor e revisor reais, indicar atualização, metodologia e fontes primárias. Manter regras e condições datadas, exemplos identificados, canal de correção e avisos educacionais. Evitar spam, avaliações fictícias, lucro garantido, repetição artificial de termos e publicação automática em volume. [Conteúdo útil e confiável no Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).
