# Mapa de palavras-chave do Simula e Poupa

O [mapa por URL](KEYWORD-MAP.csv) cobre o inventário público e indexável no build de produção. Cada linha registra o mercado, a intenção, o público, as sugestões de busca e o título, a descrição e o H1 efetivamente gerados. As linhas editoriais representam pesquisas selecionadas para as ferramentas correspondentes. As demais linhas são sementes derivadas do conteúdo existente para revisão. O mapa não usa volumes de pesquisa.

## Atualização

Execute o build indexável com `PAGES_ORIGIN=https://simulaepoupa.com` e `PAGES_INDEXABLE=true`, depois execute `npm run seo:map`. O comando compara sitemap e HTML, verifica canônicas, idiomas, reciprocidade de hreflang, títulos e descrições duplicados, presença e sintaxe do JSON-LD e destinos internos. O CSV fica em `docs/`.

O sitemap lista as versões equivalentes em pt-BR e en-US, com a versão brasileira como x-default. Páginas locais de utilidade com noindex ficam de fora. Datas editoriais de publicação ou revisão alimentam lastmod quando existem. Consulte [as orientações de versões localizadas do Google](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Oportunidades

| Mercado | Pesquisa a investigar | Página indicada | Tratamento |
| --- | --- | --- | --- |
| Brasil | Quanto rende R$ 10 mil em CDB por um ano | `/ferramentas/calculo/cdb-lci-lca/` | Exemplo com taxa hipotética, IR e saldo líquido adicionado à calculadora. |
| Brasil | Custo da arroba produzida por lote | `/ferramentas/calculo/custo-arroba/` | Confirmar consultas e impressões da página antes de ampliar exemplos por tipo de lote. |
| Estados Unidos | How much should I save per month to reach my goal | `/en/savings-calculator/` | Descrição atualizada para valor mensal e prazo até a meta. |
| Estados Unidos | Monthly mortgage payment with taxes, insurance and PMI | `/en/mortgage-calculator/` | Descrição atualizada para os custos que a ferramenta permite informar. |
| Estados Unidos | Free monthly budget template for Excel | `/en/spreadsheets/budget-demo/` | Direcionar à demonstração CSV. A planilha comercial atende quem procura um painel Excel completo. |

Valide cada hipótese com a combinação de **página, consulta e país** no Search Console. As consultas propostas não representam volumes, posições ou resultados de indexação medidos.
