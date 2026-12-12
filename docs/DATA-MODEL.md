# Modelo de dados inicial

**Estado: proposta conceitual.** A fase 4 define esquemas de conteúdo. A fase 3 valida cotações e a fase 6 especifica matemática e parâmetros por ferramenta.

## Artigos, guias e trilhas

| Campo | Tipo ou regra proposta |
| --- | --- |
| `id`, `kind`, `slug` | ID estável, tipo artigo/guia/trilha e slug único por tipo. Referências internas por ID. Mudança de rota publicada exige estratégia de redirecionamento. |
| `title`, `summary` | Título e descrição editorial em pt-BR. |
| `categoryId`, `subcategoryId`, `tagIds` | Taxonomia com IDs existentes. Subcategoria vinculada à categoria. |
| `level`, `readingMinutes` | Iniciante, intermediário ou avançado. Tempo de leitura positivo, com método documentado. |
| `trackIds`, `steps` | Trilhas opcionais para guias e artigos. A trilha define objetivo, pré-requisitos e sequência de referências. Manter a ordem em um só lugar. |
| `body`, `faq` | Markdown com seções, exemplos e tabelas quando úteis. FAQ opcional com perguntas e respostas que apareçam na página. |
| `sources`, `educationalNotice` | Fontes com órgão/autor, título, URL, vigência ou data de consulta quando aplicável. Aviso educacional visível e ajustado ao contexto. |
| `authorId`, `reviewerIds`, `origin`, `license` | Autoria e revisão reais, origem e direitos aplicáveis, com procedência dos ativos. |
| `publishedAt`, `updatedAt`, `reviewedAt` | Datas ISO. Data de publicação ausente em rascunho. Revisão sem mudança editorial substantiva não altera a data pública de atualização. |
| `seo`, `status` | Título, descrição e imagem social licenciada. Canônica derivada da rota final. Estados rascunho, em revisão, aprovado, publicado e arquivado. |

O build deve validar unicidade, referências, ordem das datas e campos obrigatórios para publicação. Imagens, fontes, notas de revisão e rascunhos seguem a [estratégia editorial](CONTENT-STRATEGY.md).

## Glossário

`id`, `term` e `slug` estáveis, `definition` direta, `example` aplicado, `relatedTermIds` e `relatedGuideIds`. Acrescentar referências, responsável pela revisão e datas quando o termo envolver regras ou fatos que possam mudar.

## Calculadoras e simuladores

`id`, `name`, `slug`, `description` e objetivo. Cada entrada tem identificador, tipo, unidade, frequência, domínio e valor padrão declarado quando necessário. Definir fórmula e versão, premissas, método de arredondamento, cenários verificáveis, limitações, aviso educacional e estado de validação técnica. Campos de taxa podem começar vazios. Qualquer premissa ilustrativa deve ser rotulada como tal.

Guardas de domínio e casos de teste devem cobrir prazo, periodicidade de aportes, taxa zero, negativos válidos, limites e arredondamento conforme a ferramenta. Persistência opcional e local segue [PRIVACY.md](PRIVACY.md).

## Cotações

| Elemento | Proposta |
| --- | --- |
| Pares | USD/BRL, EUR/BRL e BTC/BRL como candidatos. Registrar moeda base, contraparte e convenção BRL por unidade de origem. |
| Observação | Valor de referência e tipo (por exemplo compra, venda ou fechamento). Exibir variação percentual apenas com janela e metodologia identificadas ou calculadas sobre observações comparáveis. |
| Tempo | `observedAt` da fonte e `fetchedAt` da consulta bem-sucedida, separados e exibidos em horário de Brasília com rótulo. |
| Atualização | Hipótese de teste para cotação de mercado: consultar ao abrir widget visível e reaproveitar em memória pelo TTL a definir. Para PTAX, usar a cadência de boletins do BCB e dias úteis. Evitar polling frequente. |
| Falha e atraso | Reutilizar última leitura válida dentro de janela aprovada, marcada como desatualizada. Exibir indisponível quando faltar dado válido. Nunca preencher com zero. Avisar que referências podem ter atraso e divergir do câmbio bancário ou comercial. |

A documentação da AwesomeAPI lista os três pares e informa cache de um minuto para requisições sem chave. Condições de redistribuição, cotas, CORS, semântica da variação e confiabilidade precisam de validação antes da escolha. A PTAX do Banco Central é candidata a referência oficial por boletins para pares fiduciários disponíveis. Tratar PTAX, preço de mercado e cobertura de BTC como séries distintas. Se a fonte mudar, exibir novo tipo e origem e recalcular a janela apenas se comparável. [AwesomeAPI](https://docs.awesomeapi.com.br/api-de-moedas) · [Boletins diários do BCB](https://www.bcb.gov.br/conteudo/dadosabertos/BCBDepin/gnastportal-dados-abertostaxas-de-cambio---todos-os-boletins-diarios.pdf).
