# Acessibilidade

**Meta aprovada na etapa 0.2 — WCAG 2.2 nível AA.** [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

- Usar regiões semânticas, ordem de títulos, link para pular navegação e idioma `pt-BR`. Manter teclado, foco visível, ordem lógica e interação sem armadilhas.
- Medir contraste de texto e controles. Diferenciar cotação positiva/negativa por sinais e texto além da cor. Oferecer alternativa textual a gráficos e nomes acessíveis para ícones funcionais.
- Rotular campos e unidades, associar mensagens aos campos, manter explicações em texto e anunciar mudanças relevantes sem avisos repetitivos. Em tabelas, identificar cabeçalhos e permitir rolagem isolada quando necessária.
- Verificar redução de movimento, zoom, reflow a 320 CSS px e alvos de toque adequados. Navegação, consentimentos futuros e diálogos devem funcionar com teclado.
- Combinar auditoria automática com teclado, leitor de tela e checagem manual em telas estreitas. Registrar rota, navegador, versão, passos, resultado e exceções. Uma ferramenta automática cobre apenas parte dos critérios.

Veja os fluxos em [UX.md](UX.md) e as verificações em [TESTING.md](TESTING.md).

## Auditoria da etapa 10.2 em 13/12/2026

| Verificação | Evidência e resultado |
| --- | --- |
| Auditoria automatizada | Lighthouse 13.8.0, perfil móvel, nas páginas públicas de início, objetivos, guia de reserva, busca, juros compostos, meta financeira e favoritos. As sete marcaram 100, sem falhas nas verificações automáticas aplicáveis. |
| Teclado e foco | O atalho levou o foco ao conteúdo principal. Foi possível navegar da home até o guia, pesquisar e abrir a calculadora por teclado. Ao enviar a simulação vazia, o foco foi para a taxa, com `aria-invalid` e referência ao texto do erro. |
| Árvore de acessibilidade | O guia apresentou uma hierarquia de títulos coerente. As duas calculadoras expuseram regiões de status com os resultados. Ao trocar o modo da meta financeira, o controle exibiu o campo de aporte e anunciou prazo de dez meses no cenário ilustrativo. |
| Reflow | Home, Objetivos, guia de reserva, Busca, Favoritos e as duas calculadoras foram checados no Chromium a 320 CSS px. A largura rolável ficou igual à largura disponível em todas as páginas verificadas. |
| Contraste | Texto principal sobre branco 14,90:1, texto secundário sobre a superfície clara 6,13:1, texto branco sobre verde 5,38:1, erro sobre fundo de erro 6,70:1 e borda do controle sobre branco 3,88:1. Valores calculados a partir dos pares da paleta. |

A árvore de acessibilidade expôs as frases do aviso de histórico sem espaços após os pontos finais. O texto local agora mantém as separações. A prévia e o teste do artefato confirmaram a correção, aplicável às duas calculadoras.

Faltam os testes com leitor de tela em execução e em dispositivo móvel físico. A árvore do Chromium e o viewport emulado são evidências parciais. A pontuação automática também é parcial e não sustenta, sozinha, uma declaração de conformidade. A decisão de lançamento da etapa 10.2 fica aberta até validar esses fluxos. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Pontuação do Lighthouse](https://developer.chrome.com/docs/lighthouse/accessibility/scoring/).
