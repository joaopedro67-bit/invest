# SEO técnico e editorial

16/12/2026 — Commit `b687716` publicado no GitHub Pages (execução `49760056446`). As 106 URLs do sitemap retornaram HTTP 200, com canonical própria e sem `noindex`. O Search Console processou o sitemap com 106 URLs, confirmou a home no índice e aceitou pedidos prioritários para `/centrais/` e `/modelos/`. O relatório geral segue em processamento.

**Atualização local em 16/12/2026.** As 13 páginas das centrais e o diretório receberam canônicas e foram incluídos no conjunto indexável/sitemap; `/modelos/` também entrou no sitemap. Um build local indexável gerou 106 URLs únicas, cada uma com canonical própria, título e descrição exclusivos; `robots.txt` apontou para `https://simulaepoupa.com/sitemap.xml`. Isso confirma o artefato local, não rastreamento ou indexação pelo Google. A publicação e o envio no Search Console continuam dependendo de pedido expresso. Modelos CSV e exportação PNG são recursos estáticos/locais. A documentação oficial recomenda títulos úteis e descrições distintas, mas o Google pode escolher outro título ou snippet conforme a busca: [títulos de resultados](https://developers.google.com/search/docs/appearance/title-link) · [snippets](https://developers.google.com/search/docs/appearance/snippet) · [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview).

**Estado em 13/12/2026.** Versão indexável publicada e propriedade do Search Console verificada na etapa 9.1. A leitura no relatório de sitemaps e a inclusão das páginas no índice ainda aguardam confirmação. [Roadmap](../ROADMAP.md).

## Auditoria da etapa 9.1

| Superfície | Evidência na origem pública | Tratamento na base local |
| --- | --- | --- |
| Página inicial | HTTP 200 em HTTPS, canônica própria e `noindex`. Open Graph e JSON-LD ausentes no HTML servido. | Open Graph com metadados por rota e símbolo oficial, canônica com origem configurada e proteção `noindex` por padrão. |
| Sitemap | `/invest/sitemap.xml` retornou HTTP 404. | Geração no build indexável a partir das páginas principais, publicações e listagens não vazias. |
| Robots | `/robots.txt` na raiz do host retornou HTTP 404. | Geração apenas em implantação indexável na raiz de um host controlado. No prefixo `/invest/`, o sitemap deve ser enviado pela propriedade de prefixo. |
| Calculadora de meta | A rota pública retornou HTTP 404. | Rota, canônica, dados estruturados e links conferidos no artefato. |
| Search Console | Estado da propriedade e relatórios de cobertura sem confirmação. | Procedimento de verificação e indicadores definidos abaixo. |

Os testes de build usam dados sintéticos para conferir as URLs canônicas, a imagem social, o JSON-LD e os links e fragmentos internos. Cada URL do sitemap resolve para um HTML com a mesma canônica e apto à indexação. As datas do sitemap usam `updatedAt` ou `publishedAt` de cada publicação. Busca, favoritos, 404, galeria técnica e prévias ficam fora do sitemap.

### Ativação e Search Console

1. Para ensaiar localmente o artefato, usar `PAGES_INDEXABLE=true` em build de produção, com `PAGES_ORIGIN` HTTPS e o caminho base real. No GitHub Pages, marcar **Permitir indexação das rotas públicas** no disparo manual de um deploy autorizado. O valor padrão preserva `noindex`. Conferir o conteúdo aprovado e o artefato antes do deploy.
2. Com acesso à conta responsável, conferir ou cadastrar a propriedade de prefixo `https://joaopedro67-bit.github.io/invest/`. Se for preciso verificar a propriedade, usar o arquivo HTML fornecido pelo Google no caminho indicado para esse prefixo e confirmar que o deploy autorizado o serve em HTTPS. [Propriedade de prefixo](https://support.google.com/webmasters/answer/34592) · [Verificação de propriedade](https://support.google.com/webmasters/answer/9008080).
3. Após a publicação autorizada com indexação habilitada, enviar `https://joaopedro67-bit.github.io/invest/sitemap.xml`. Inspecionar a home, uma categoria, um guia e uma ferramenta. Comparar canônica declarada com a selecionada pelo Google. Conferir leitura do sitemap, cobertura e exclusões esperadas e registrar data, URLs e ocorrências. [Guia de sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
4. Acompanhar impressões, cliques e páginas indexadas quando houver dados. O artefato permite medir elegibilidade técnica. O relatório público e a validação externa de resultados enriquecidos ficam pendentes até existir acesso e uma amostra publicada. [Teste de dados estruturados](https://developers.google.com/search/docs/appearance/structured-data).

## Fundação técnica

- Gerar HTML semântico em pt-BR com título principal, hierarquia, landmarks, links rastreáveis, texto alternativo, imagens responsivas e dimensões explícitas. Organizar URLs legíveis com slugs estáveis e breadcrumbs de acordo com categorias e trilhas.
- Definir título, descrição, canônica HTTPS e Open Graph por rota. Incluir título, descrição, URL e imagem social com direitos confirmados. Consistência de origem e prefixo entre canônica, navegação e sitemap.
- Gerar sitemap XML apenas com URLs canônicas publicáveis. Usar `lastmod` quando a alteração substantiva for real. Em site de projeto no GitHub Pages, `/<repository>/robots.txt` não funciona como política do host. Publicar robots.txt na raiz apenas com controle do host. Sem esse controle, enviar o sitemap diretamente pelo Search Console com propriedade de prefixo, e manter rascunhos fora do build.
- Verificar o site no Search Console após autorização de publicação. Conferir indexação, sitemap, erros, tendências e relatórios de Core Web Vitals. Usar testes de campo quando houver dados suficientes. [Robots.txt](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt) · [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals).
- Ligar guias, termos, trilhas, cotações e calculadoras quando a relação ajudar o leitor. Oferecer páginas de categoria com seleção útil e evitar indexação de combinações vazias, rascunhos e páginas sem valor próprio.

## Publicação e Search Console em 13/12/2026

O GitHub Pages publicou o commit `7312a95` com a opção de indexação habilitada. O sitemap retornou HTTP 200 em `application/xml`, com 18 URLs únicas. Todas responderam HTTP 200 com canônicas correspondentes. Busca e Favoritos continuaram com `noindex`. [Publicação no GitHub Pages](https://github.com/joaopedro67-bit/invest/actions/runs/49063598403) · [Sitemap publicado](https://joaopedro67-bit.github.io/invest/sitemap.xml).

O Google verificou a propriedade de prefixo por arquivo HTML na conta escolhida. O sitemap foi enviado. A inspeção ao vivo confirmou que o Google consegue acessar tanto o sitemap quanto a página inicial, e o Search Console aceitou a solicitação de indexação da home. O relatório de sitemaps ainda indicava falha na primeira leitura e o relatório de indexação estava em processamento. Reavaliar após a próxima tentativa de leitura do Google. [Relatório de sitemaps do InvestProfit](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fjoaopedro67-bit.github.io%2Finvest%2F) · [Ajuda sobre o relatório](https://support.google.com/webmasters/answer/7451001).

## Dados estruturados

| Tipo | Tratamento na etapa 9.1 |
| --- | --- |
| [Article](https://schema.org/Article) | Guias e artigos publicados. Inclui título, datas reais e autoria organizacional quando cadastrada como InvestProfit. Imagens específicas de artigos seguem pendentes de acervo editorial. |
| [BreadcrumbList](https://schema.org/BreadcrumbList) | Derivado do mesmo caminho exibido na navegação. |
| [DefinedTerm](https://schema.org/DefinedTerm) | Definições publicadas vinculadas à listagem do glossário. |
| [WebApplication](https://schema.org/WebApplication) | Calculadoras de juros compostos e meta financeira, com nome e função reais. |
| [FAQPage](https://schema.org/FAQPage) | Perguntas permanecem no HTML quando pertinentes. Marcação adiada após o fim do resultado rico de FAQ no Google. |

Validar Schema.org e usar os testes do Google para tipos elegíveis. Dados estruturados não garantem destaque. [Atualizações do Google Search Central](https://developers.google.com/search/updates).

## YMYL e E-E-A-T

Finanças têm impacto potencial no bem-estar financeiro. Adotar evidência de experiência pertinente, conhecimento especializado e confiança pela própria página. Identificar autor e revisor reais, indicar atualização, metodologia e fontes primárias. Manter regras e condições datadas, exemplos identificados, canal de correção e avisos educacionais. Evitar spam, avaliações fictícias, lucro garantido, repetição artificial de termos e publicação automática em volume. [Conteúdo útil e confiável no Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

## Revisão de 24/12/2026

O Search Console exportado cobre 16 a 22/12/2026. Foram 1.297 impressões e 11 cliques (CTR de 0,85%). Brasil teve 1.155 impressões e 10 cliques. Estados Unidos tiveram 18 impressões e zero cliques. As tabelas agregadas por consulta e por página não demonstram quais páginas dividiram uma mesma consulta.

- Consórcio (70 impressões, posição 14,1), Tesouro Direto (36, posição 15,64) e Conversor de Unidades (31, posição 12,16) tiveram zero cliques. Ajustados títulos, descrições e exemplos das três páginas. O Tesouro usa apenas cenário prefixado. O conversor trata unidades do campo e custo por unidade. Consórcio estima parcela e custo total.
- Consultas específicas para acompanhar: parcela de consórcio com taxa de administração, rendimento líquido do Tesouro Prefixado no vencimento e conversão de sacas para kg pelo peso da embalagem. Sem estimativa de concorrência.
- Em inglês, o cálculo de custo de diesel agrícola (três impressões e posição 11,67 na aba Páginas, sem filtro de país) passa a apontar para ferramentas agrícolas relacionadas. Amostra dos EUA insuficiente para troca de títulos.
- Verificadas 310 URLs públicas (153 em inglês), HTTP 200, canonical, reciprocidade de hreflang, robots e unicidade de títulos e descrições. A rota de categorias no host www responde 301 para o domínio canônico.
- Chrome local a 360 px verificou as duas homes e as quatro páginas priorizadas, sem rolagem horizontal nem deslocamento de layout observado durante o carregamento. Amostra de laboratório sem tráfego de terceiros. Não mede Core Web Vitals de campo.
