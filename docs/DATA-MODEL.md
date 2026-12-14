# Modelo de dados inicial

As cotações e o conversor estão implementados desde a etapa 3.2. A etapa 4.1 implementou o modelo editorial de artigos, guias e trilhas, e a etapa 5.1 acrescentou categorias e glossário. As etapas 6.1 e 6.2 implementaram as calculadoras de juros compostos e meta financeira.

## Artigos, guias e trilhas

| Campo | Regra implementada |
| --- | --- |
| ID, `kind`, `slug` | O nome do arquivo fornece o ID único no catálogo. Use minúsculas, dígitos e hífens. O tipo corresponde ao diretório e o slug é único por tipo. Referências usam o ID. Mudança de rota já publicada exige redirecionamento. |
| `title`, `summary` | Título e resumo em pt-BR, exigidos desde o rascunho. |
| `categoryId`, `subcategoryId`, `tagIds` | IDs cadastrados no [registro editorial](../src/data/editorial-registry.json). A subcategoria deve pertencer à categoria da entrada. |
| `level`, `readingMinutes` | `iniciante`, `intermediario` ou `avancado`, com tempo inteiro positivo em minutos. |
| `objective`, `prerequisites`, `steps` | Campos de trilha. `steps` é a lista ordenada de IDs de artigos ou guias, sem repetição. A associação inversa vem dessa lista. Trilhas públicas exigem que todos os passos estejam publicados. |
| Corpo, `faq` | Corpo em Markdown com seções, exemplos e tabelas. FAQ opcional com pares `question` e `answer`. |
| `sources`, `educationalNotice` | Cada fonte tem `title`, `publisher`, `url` HTTPS e `accessedAt` opcional. O aviso registra o caráter educacional e a ausência de recomendação individualizada. |
| `authorId`, `reviewerIds` | IDs de pessoas com função de autoria ou revisão no registro editorial. Cadastre o nome público autorizado e as funções `author` e/ou `reviewer`. |
| `origin`, `license` | Origem com `kind` (`original` ou `adaptado`), `description` e `sourceUrl` HTTPS para adaptações. Em `license`, registre a licença ou a condição de uso confirmada. |
| `publishedAt`, `updatedAt`, `reviewedAt` | Use strings entre aspas no formato `YYYY-MM-DD`. O build rejeita datas futuras e atualização anterior à publicação. Revisão sem mudança substantiva permite atualizar apenas `reviewedAt`. |
| `seo`, `status` | `seo` contém `title` e `description`. Os estados são `rascunho`, `em-revisao`, `aprovado`, `publicado` e `arquivado`. Canônica e imagem social seguem na implementação das páginas e do SEO. |

Do rascunho à revisão, o mínimo é `kind`, `slug`, `title`, `summary` e `status`. Qualquer referência já informada deve ser válida. Para aprovação, cadastre categoria, nível, tempo de leitura, corpo, fontes, aviso educacional, autoria, revisão datada, origem, licença e SEO. Trilhas também precisam de objetivo e passos. A publicação exige `publishedAt`. Arquivos arquivados que tiveram publicação mantêm os metadados de revisão.

O build valida estrutura e relações na pré-renderização. As páginas e listagens de produção usam apenas entradas em estado `publicado`. O servidor de desenvolvimento permite a leitura de entradas em revisão ou aprovadas com aviso de prévia. O futuro sitemap deve usar `getPublicEditorialEntries()` do [módulo editorial](../src/lib/editorial-content.ts). A decisão de publicar segue o fluxo humano da [estratégia editorial](CONTENT-STRATEGY.md). Confira os diretórios no [guia de arquivos](../src/content/README.md).

## Glossário

As entradas em `src/content/glossario/` usam `kind: termo`, ID derivado do arquivo, `slug`, `title` com o nome do termo, `definition`, `example` e `status`. A definição e o exemplo aparecem na página. O índice em `/glossario/` usa ordem alfabética em pt-BR.

`relatedTermIds` aponta para outros termos e `relatedGuideIds` para guias. O build rejeita IDs inexistentes, duplicados, autorreferência e tipo de destino incorreto. Cada guia exibe os termos relacionados a partir dos vínculos do glossário. As páginas incluem somente destinos visíveis no ambiente atual. Para aprovar um verbete, registre categoria, fontes, autoria, revisão datada, origem, condição de uso e SEO.

## Taxonomia

O [registro editorial](../src/data/editorial-registry.json) mantém identificadores de categorias, subcategorias e temas. A taxonomia inicial usa **Planejamento financeiro → Orçamento pessoal** para o piloto de guia e trilha e para os primeiros verbetes. As subcategorias agrupam entradas no detalhe da categoria. O índice `/categorias/` e as páginas `/categorias/{id}/` são gerados a partir de entradas visíveis. Entradas aprovadas ou em revisão pertencem à prévia de desenvolvimento, e a listagem de produção exige conteúdo publicado.

Outras áreas da visão do produto ficam no planejamento até terem conteúdo associado. Atualize o registro antes de vincular uma nova categoria ou subcategoria. [Backlog](../BACKLOG.md).

## Calculadoras e simuladores

`id`, `name`, `slug`, `description` e objetivo. Cada entrada tem identificador, tipo, unidade, frequência, domínio e valor padrão declarado quando necessário. Definir fórmula e versão, premissas, método de arredondamento, cenários verificáveis, limitações, aviso educacional e estado de validação técnica. Campos de taxa podem começar vazios. Qualquer premissa ilustrativa deve ser rotulada como tal.

Guardas de domínio e casos de teste devem cobrir prazo, periodicidade de aportes, taxa zero, negativos válidos, limites e arredondamento conforme a ferramenta. Persistência opcional e local segue [PRIVACY.md](PRIVACY.md).

### Juros compostos

Ferramenta `juros-compostos`, metodologia v1. Estima saldo nominal, total investido e juros acumulados com taxa constante. O valor inicial `P` e o aporte mensal `A` são em reais, com precisão de centavos. Ambos valem zero se deixados em branco. O prazo `n` é medido em meses inteiros e aceita entrada equivalente em anos inteiros. A taxa efetiva exige entrada explícita, aceita valores acima de −100% e pode ser mensal ou anual. O aporte ocorre no início do mês por padrão e a pessoa pode mudar para o fim do mês.

Para a taxa anual em fração `iₐ`, a mensal equivalente é `i = (1 + iₐ)^(1/12) − 1`. Para `F = (1 + i)^n`:

| Momento do aporte | Saldo final |
| --- | --- |
| Início do mês | `P × F + A × (1 + i) × (F − 1) / i` |
| Fim do mês | `P × F + A × (F − 1) / i` |
| Taxa zero, em ambos os momentos | `P + n × A` |

Com prazo zero, o resultado é o valor inicial. O total investido é `P + n × A`. Os juros simulados são a diferença entre o saldo arredondado e o total investido em centavos. O motor usa precisão dupla e arredonda na saída. Perto de −100%, forma o fator positivo a partir das unidades decimais da taxa. Próximo de meio centavo, resolve com frações exatas os casos de taxa mensal e os de anos inteiros sem aportes, para taxas representáveis com até seis casas decimais. Valida prazo de zero a 1.200 meses e valores de entrada, total investido e saldo até R$ 1 bilhão. As entradas permanecem na página. [Conferência da etapa 10.1](QUALITY-AUDIT.md).

A estimativa é bruta e nominal, antes de impostos, tarifas e efeitos da inflação. O Banco Central documenta separadamente a capitalização do valor inicial e os depósitos no início do período. A opção de fim do mês remove um período de juros de cada aporte, preservando a capitalização do valor inicial. [Valor futuro de um capital](https://www3.bcb.gov.br/CALCIDADAO/publico/exibirMetodologiaValorFuturoCapital.do?method=exibirMetodologiaValorFuturoCapital) · [Depósitos regulares](https://www3.bcb.gov.br/CALCIDADAO/publico/exibirMetodologiaAplicacaoDepositosRegulares.do?method=exibirMetodologiaAplicacaoDepositosRegulares).

**Conferência independente.** A tabela registra saldo final em BRL, calculado mês a mês com aritmética decimal e arredondamento apenas no fim. Os valores são ilustrativos.

| Inicial | Aporte | Taxa mensal | Meses | Início | Fim |
| ---: | ---: | ---: | ---: | ---: | ---: |
| R$ 0,00 | R$ 150,00 | 1,2% | 8 | R$ 1.266,65 | R$ 1.251,63 |
| R$ 1.000,00 | R$ 100,00 | 1% | 12 | R$ 2.407,76 | R$ 2.395,08 |
| R$ 1.000,00 | R$ 100,00 | 0% | 12 | R$ 2.200,00 | R$ 2.200,00 |
| R$ 1.000,00 | R$ 100,00 | −1% | 12 | R$ 2.011,17 | R$ 2.022,54 |

### Meta financeira

Ferramenta `meta-financeira`, metodologia v1. A pessoa informa o valor da meta `M` e, opcionalmente, quanto já guardou `G`. A diferença é `F = max(0, M − G)`. Ao faltar dinheiro para a meta, a pessoa informa o prazo em meses ou o aporte mensal, conforme o modo.

| Modo | Cálculo |
| --- | --- |
| Quanto guardar por mês | Dividir `F` pelo prazo em meses e arredondar o aporte para cima ao próximo centavo quando houver fração de centavo. |
| Em quanto tempo atinjo a meta | Dividir `F` pelo aporte mensal e arredondar para cima ao mês inteiro quando houver fração de mês. |

Os valores monetários são calculados em centavos inteiros. O valor da meta é positivo, e os montantes informados podem chegar a R$ 1 bilhão. No modo de aporte mensal, o prazo informado vai de 1 a 1.200 meses. Com `F = 0`, a meta já está atingida. Com `F > 0` e aporte zero, o saldo fica igual e a projeção fica sem prazo estimado. As entradas e os resultados ficam na página.

O modelo usa aportes mensais de mesmo valor e preços nominais. A projeção exclui rendimentos, impostos, tarifas e ajustes de inflação. O livro da CVM apresenta a definição de uma meta por prazo e poupança mensal, incluindo um exemplo de R$ 400 ao mês durante 24 meses. [Livro TOP Planejamento Financeiro Pessoal, seção 1.4.3](https://www.gov.br/investidor/pt-br/educacional/publicacoes-educacionais/livros-cvm/livro-top-planejamento-financeiro-pessoal/#page=47).

**Cenários de referência ilustrativos**

| Meta | Já guardado | Entrada | Resultado |
| ---: | ---: | --- | --- |
| R$ 9.600,00 | R$ 0,00 | Prazo de 24 meses | R$ 400,00 por mês |
| R$ 1.200,00 | R$ 200,00 | Prazo de 12 meses | R$ 83,34 por mês |
| R$ 1.200,00 | R$ 200,00 | Aporte de R$ 300,00 | 4 meses |
| R$ 1.200,00 | R$ 200,00 | Aporte de R$ 0,00 | Sem previsão de prazo |
| R$ 1.200,00 | R$ 1.300,00 | Qualquer modo | Meta atingida |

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

## Favoritos locais

A chave `investprofit:favoritos:{base}` guarda um objeto com `version: 1` e `ids`, uma lista de até 100 identificadores únicos. Os IDs têm prefixo `conteudo:` ou `ferramenta:`. Títulos e rotas vêm do catálogo incluído no build, preservando o vínculo quando o slug muda. Um item cujo destino deixa de fazer parte do catálogo fica marcado como indisponível e pode ser removido.

O leitor valida o formato e preserva versões incompatíveis até uma ação explícita de limpeza. A remoção do último favorito elimina a chave da lista. [Política de armazenamento](PRIVACY.md#política-de-favoritos-locais).

## Histórico local de simulações

Cada calculadora tem uma chave `investprofit:simulacoes:<caminho-base>:<ferramenta>`. O formato inicial guarda `version: 1` e uma lista `entries` do mais recente para o mais antigo por ordem de gravação. Cada registro tem `id` aleatório, `savedAt` em milissegundos e `input` com os parâmetros abaixo.

| Ferramenta | Parâmetros persistidos |
| --- | --- |
| Juros compostos | Valor inicial, aporte, taxa em percentual, periodicidade, prazo em meses, unidade em que o prazo foi informado e momento do aporte. |
| Meta financeira | Modo de cálculo, meta, valor já guardado e apenas o prazo ou o aporte mensal correspondente ao modo ativo. Quando a meta já foi atingida, o campo dispensável pode ficar nulo. |

O histórico guarda até 20 registros por calculadora. A ferramenta filtra os registros com 30 dias completos e tenta removê-los ao acessar o histórico. A gravação revalida o esquema e o domínio das respectivas fórmulas. A reabertura passa pelo formulário e recalcula o resultado com os parâmetros salvos.

Esta é a primeira versão persistida. Os testes confirmam a reabertura do formato 1 e a preservação de uma versão incompatível até limpeza explícita. Uma futura alteração de esquema deve incluir uma migração a partir de registros reais da versão 1 e testes com exemplos desse formato.

## Quitação e custo de ração

A dívida é calculada em centavos. A taxa mensal admite duas casas decimais. Juros arredondados ao centavo antes de cada pagamento, com parcela final limitada ao saldo. Por prazo, busca binária da menor parcela inteira em centavos que quita dentro do prazo, até 1.200 meses. A economia compara juros acumulados com e sem o extra.

Na ração, consumo em kg por animal por dia vezes dias e animais. O preço unitário é direto ou dividido pelo peso da saca. Sacas são frações consumidas. A conversão divide kg consumidos pelo ganho do lote no período. O custo por kg ganho usa a mesma base. Sem peso de saca no modo por kg, não há conversão em sacas.
