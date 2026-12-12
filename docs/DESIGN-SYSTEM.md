# Identidade visual e design system

**Marca v1 e direção visual aprovadas na etapa 2.1.** O [logotipo oficial](../Logo/investprofit-logo-v1.png) traz duas formas de página, um vinco em negativo e a palavra InvestProfit. O [inventário](../Logo/README.md) registra o original transparente e o prompt usado para criar a marca.

## Direção visual

Adotar uma hierarquia editorial clara, com superfícies claras para leitura e áreas compactas para dados financeiros. A marca combina azul-marinho e verde-petróleo. Os hexadecimais abaixo são candidatos para a interface.

| Uso candidato | Cor | Sobre branco `#FFFFFF` | Sobre superfície `#F4F7FA` |
| --- | --- | --- | --- |
| Texto principal e títulos | `#152840` | 14,90:1 | 13,86:1 |
| Links e controles principais | `#08786A` | 5,38:1 | 5,00:1 |
| Texto de apoio | `#466074` | 6,59:1 | 6,13:1 |

Essas combinações superam 4,5:1 para texto regular. Links no corpo do texto devem continuar identificáveis pelo sublinhado. Estados de foco, erro e variações em dados terão suas próprias verificações de contraste e rótulos. [Contraste mínimo WCAG 2.2](https://www.w3.org/TR/WCAG22/#contrast-minimum) · [Contraste de elementos não textuais](https://www.w3.org/TR/WCAG22/#non-text-contrast).

Proposta tipográfica: testar Inter com alternativa `system-ui`, corpo inicial de 16 px e entrelinha de 1,6 para guias. Em tabelas e resultados, testar numerais tabulares, alinhamento à direita e formatação em pt-BR. A forma das letras do logotipo faz parte do arquivo da marca. [Inter e numerais tabulares](https://rsms.me/inter/#features).

## Aplicações para avaliação

| Aplicação | Proposta | Verificação antes de adotar |
| --- | --- | --- |
| Marca em fundo claro | Composição horizontal no cabeçalho. Testar apresentação à largura de 160 a 200 px em telas estreitas. | Conferir leitura do nome, respiro e ausência de sobreposição com o menu. |
| Favicon e ícones | Usar o símbolo de páginas como candidato a favicon. Usar ícones funcionais simples com rótulo acessível. | Conferir o contorno do símbolo a 16 e 32 px após aprovar uma versão isolada. |
| Guias e artigos | Títulos em marinho, coluna de leitura e ritmo de espaçamento consistente. | Conferir acentos, leitura longa e reflow a 320 CSS px. |
| Cotações e ferramentas | Números em destaque, fonte e data próximas, tabelas alinhadas e sinais textuais de mudança. | Conferir teclado, foco, valores em BRL e feedback de erro e indisponibilidade. |

Na escala proposta de 160 a 200 px, a área visível da marca horizontal mede aproximadamente 148 a 185 px de largura e 29 a 37 px de altura. O protótipo de cabeçalho vai confirmar o encaixe com a navegação. A etapa 2.2 especificará espaçamentos, tokens, componentes e estados. Veja [acessibilidade](ACCESSIBILITY.md), [UX](UX.md) e o [estudo de referências](../Referências/README.md).

O [estudo de referências](../Referências/README.md) serve para discutir hierarquia, clareza e padrões funcionais. A produção visual deve nascer do material oficial e das necessidades de leitura do InvestProfit.
