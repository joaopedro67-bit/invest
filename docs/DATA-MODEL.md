# Modelo de dados inicial

**Estado:** as cotações e o conversor estão implementados na etapa 3.2. Os modelos de conteúdo e de simulação são propostas para as fases 4 e 6.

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

| Elemento | Implementação da etapa 3.2 |
| --- | --- |
| Pares | USD/BRL e EUR/BRL, em reais por unidade de moeda estrangeira, com quatro casas decimais. |
| Observação | `cotacaoVenda` para o boletim de fechamento mais recente e variação `(taxa atual / taxa anterior) − 1`. A taxa anterior vem do último fechamento de data distinta disponível, inclusive após fins de semana e feriados. `change` recebe `null` sem base comparável. |
| Tempo | `observedAt` do boletim e `fetchedAt` da consulta bem-sucedida são gravados em milissegundos Unix e exibidos em horário de Brasília. |
| Atualização | Uma solicitação por par quando o widget entra na área visível, com janela de busca de 14 dias e timeout de oito segundos por solicitação. O cache por aba usa `sessionStorage` por 15 minutos para reaproveitamento automático. O botão permite consultar novamente. A página funciona mesmo com armazenamento bloqueado. |
| Falha e atraso | Uma falha mantém a última observação válida, com aviso de atraso. Fechamentos com mais de três dias recebem o mesmo aviso. Acima de sete dias, o valor fica indisponível. Os pares falham de forma independente. |

O conversor multiplica o valor em moeda estrangeira pela PTAX para estimar reais e divide o valor em reais pela PTAX para estimar a moeda estrangeira. A saída usa duas casas decimais. O cálculo usa a taxa original, exclui impostos e tarifas e indica quando a cotação está desatualizada. Os valores digitados e os resultados ficam na memória da página. [Mapa de dados](PRIVACY.md#requisições-do-widget).

### Avaliação da fonte

Em 12/12/2026, o endpoint público Olinda do BCB devolveu USD e EUR com HTTP 200, CORS para a origem esperada do GitHub Pages e o esquema necessário. A fonte publica boletins e fecha por dia útil. A atribuição no widget aponta para a base oficial e para sua licença ODbL 1.0. As respostas verificadas não informaram cota numérica de requisições. A implementação reduz chamadas com cache, consulta sob demanda e fallback local. [Base oficial](https://dadosabertos.bcb.gov.br/dataset/taxas-de-cambio-todos-os-boletins-diarios) · [Documentação dos boletins](https://www.bcb.gov.br/conteudo/dadosabertos/BCBDepin/gnastportal-dados-abertostaxas-de-cambio---todos-os-boletins-diarios.pdf) · [Licença ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

A AwesomeAPI respondeu para os três pares com CORS aberto e informa cache de um minuto sem chave. A permissão de reutilização no widget ficou sem confirmação. BTC/BRL permanece no backlog, sujeito a uma fonte com condições verificadas de exibição, cobertura, frequência, CORS e limites. [Documentação da AwesomeAPI](https://docs.awesomeapi.com.br/api-de-moedas).
