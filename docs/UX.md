# Experiência de uso

**Estado:** página inicial e navegação por objetivos implementadas na etapa 3.1. Widget e conversor implementados na etapa 3.2.

A home permite saltar para quatro cartões de objetivos. Cada cartão aponta para uma seção em `/objetivos/`, com passos iniciais e uma fonte institucional. A navegação oferece retorno à home e indica a página atual. Os caminhos usam links nativos, fragmentos e leitura por teclado.

- Oferecer entradas por problema e por assunto. Testar rótulos como Organizar finanças, Aprender a investir, Ferramentas e Glossário conforme o catálogo real. A navegação móvel deve manter o caminho até o objetivo e oferecer breadcrumbs nas páginas internas.
- Uma trilha indica objetivo, pré-requisito, ordem sugerida e próximo passo. Um guia abre com resumo e contexto. Termos difíceis remetem a definições próximas da tarefa. Filtros por nível, risco e prazo precisam de rótulos compreensíveis e regras de classificação visíveis.
- Ferramentas informam unidade, periodicidade e premissas antes do cálculo. Resultados mostram o que muda entre cenários, limites e acesso à metodologia. Permitir corrigir uma entrada inválida sem perder os outros campos.
- A seção de câmbio na home exibe par, fonte, fechamento PTAX, horário da consulta e estado. A pessoa pode atualizar os dados ou consultar a fonte oficial. O conversor informa a moeda de entrada, permite corrigir o valor e anuncia o resultado. [Metodologia](DATA-MODEL.md#cotações).
- Manter conteúdo central acessível sem JavaScript. Oferecer feedback textual para vazio, erro, indisponibilidade e dados locais. Validar pelo menos localizar um guia, avançar numa trilha e interpretar um resultado com teclado e tela estreita.

Critérios técnicos em [ACCESSIBILITY.md](ACCESSIBILITY.md) e [TESTING.md](TESTING.md).
