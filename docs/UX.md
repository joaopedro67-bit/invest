# Experiência de uso

Página inicial e navegação por objetivos implementadas na etapa 3.1. Widget e conversor implementados na etapa 3.2. A etapa 4.2 acrescenta listagens, páginas de leitura e navegação entre guias e trilhas.

A home permite saltar para quatro cartões de objetivos. Cada cartão aponta para uma seção em `/objetivos/`, com passos iniciais e uma fonte institucional. A navegação oferece retorno à home e indica a página atual. Os caminhos usam links nativos, fragmentos e leitura por teclado.

No piloto de orçamento, a entrada em Organizar as finanças leva à trilha Monte seu primeiro orçamento. A lista de passos leva ao guia, que oferece retorno à trilha e acesso à listagem de guias pelo breadcrumb. As rotas de leitura e listagem usam o caminho base do Astro. [Revisão do piloto](CONTENT-STRATEGY.md#piloto-de-orçamento).

Com entradas visíveis, a home oferece acesso a Categorias e Glossário. Em Planejamento financeiro, o agrupamento Orçamento pessoal reúne o guia, a trilha e os termos. É possível abrir um termo, consultar o exemplo e seguir para um guia relacionado. O guia oferece os links de volta para os verbetes. [Taxonomia e glossário](DATA-MODEL.md#taxonomia).

A navegação principal oferece Busca. O formulário aceita consultas com ou sem acento e permite combinar os filtros disponíveis. O total de resultados é anunciado ao mudar. Limpar busca redefine o termo e os filtros e devolve o foco ao campo. Sem JavaScript, a lista de links continua acessível.

A calculadora de juros compostos é acessível pela home e pela busca. O formulário apresenta a periodicidade da taxa, a unidade do prazo e o momento do aporte. A simulação informa saldo, total investido, juros e a taxa mensal equivalente. Erros indicam como corrigir o primeiro campo inválido, e alterações nos dados pedem novo cálculo. [Metodologia](DATA-MODEL.md#juros-compostos).

A calculadora de meta financeira troca o campo entre prazo em meses e aporte mensal conforme o modo escolhido. O resultado mostra o que falta para a meta, o aporte mínimo ou o prazo estimado. A ferramenta informa quando a meta já foi atingida ou quando o aporte zero deixa o prazo em aberto. [Metodologia](DATA-MODEL.md#meta-financeira).

Guias, artigos, trilhas, verbetes e ferramentas podem ser salvos pela ação **Salvar nos favoritos**. A página Favoritos fica na navegação principal e oferece remoção individual e da lista inteira. Ao remover um item por teclado, o foco passa para o próximo botão de remoção ou para o título quando a lista fica vazia. [Política de favoritos locais](PRIVACY.md#política-de-favoritos-locais).

O link **Simulações salvas** leva ao histórico da calculadora atual. A ação **Salvar simulação** fica disponível após um cálculo válido. A lista permite distinguir cenários por data e parâmetros, reabrir o resultado com foco no título e excluir uma simulação ou todas da ferramenta. [Política do histórico](PRIVACY.md#histórico-local-de-simulações).

- Oferecer entradas por problema e por assunto. Testar rótulos como Organizar finanças, Aprender a investir, Ferramentas e Glossário conforme o catálogo real. A navegação móvel deve manter o caminho até o objetivo e oferecer breadcrumbs nas páginas internas.
- Uma trilha indica objetivo, pré-requisito, ordem sugerida e próximo passo. Um guia abre com resumo e contexto. Termos difíceis remetem a definições próximas da tarefa. Filtros por nível, risco e prazo precisam de rótulos compreensíveis e regras de classificação visíveis.
- Ferramentas informam unidade, periodicidade e premissas antes do cálculo. Resultados mostram o que muda entre cenários, limites e acesso à metodologia. Permitir corrigir uma entrada inválida sem perder os outros campos.
- A seção de câmbio na home exibe par, fonte, fechamento PTAX, horário da consulta e estado. A pessoa pode atualizar os dados ou consultar a fonte oficial. O conversor informa a moeda de entrada, permite corrigir o valor e anuncia o resultado. [Metodologia](DATA-MODEL.md#cotações).
- Manter conteúdo central acessível sem JavaScript. Oferecer feedback textual para vazio, erro, indisponibilidade e dados locais. Validar pelo menos localizar um guia, avançar numa trilha e interpretar um resultado com teclado e tela estreita.

Critérios técnicos em [ACCESSIBILITY.md](ACCESSIBILITY.md) e [TESTING.md](TESTING.md).
