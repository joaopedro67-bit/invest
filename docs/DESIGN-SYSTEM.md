# Identidade visual e design system

A marca v2 na prévia usa anéis verdes com seta branca e a escrita da opção 10. O cabeçalho e os ícones usam os arquivos descritos em [Logo](../Logo/README.md). A identidade principal usa fundo preto, texto branco e detalhes em verde natural. A marca do cabeçalho tem fundo transparente. Menus e resultados usam transições curtas. Cartões e painéis abaixo da primeira tela aparecem ao entrar na área visível, uma vez por visita. O ajuste de movimento reduzido do dispositivo desativa esses efeitos. A documentação da etapa inicial abaixo preserva a referência histórica.

**Marca v1 e direção visual aprovadas na etapa 2.1.** O [logotipo oficial](../Logo/investprofit-logo-v1.png) traz duas formas de página, um vinco em negativo e a palavra InvestProfit. O [inventário](../Logo/README.md) registra o original transparente e o prompt usado para criar a marca.

## Direção visual

Adotar uma hierarquia editorial clara, com superfícies claras para leitura e áreas compactas para dados financeiros. A marca combina azul-marinho e verde-petróleo. Os hexadecimais abaixo são candidatos para a interface.

| Uso candidato | Cor | Sobre branco `#FFFFFF` | Sobre superfície `#F4F7FA` |
| --- | --- | --- | --- |
| Texto principal e títulos | `#152840` | 14,90:1 | 13,86:1 |
| Links e controles principais | `#08786A` | 5,38:1 | 5,00:1 |
| Texto de apoio | `#466074` | 6,59:1 | 6,13:1 |

Essas combinações superam 4,5:1 para texto regular. Links no corpo do texto devem continuar identificáveis pelo sublinhado. Estados de foco, erro e variações em dados terão suas próprias verificações de contraste e rótulos. [Contraste mínimo WCAG 2.2](https://www.w3.org/TR/WCAG22/#contrast-minimum) · [Contraste de elementos não textuais](https://www.w3.org/TR/WCAG22/#non-text-contrast).

A tipografia inicial usa `system-ui`, corpo de 16 px e entrelinha de 1,6. Tabelas e cotações usam numerais tabulares, e os valores monetários se alinham à direita na tabela. Inter permanece como alternativa para uma futura comparação de legibilidade. A forma das letras do logotipo faz parte do arquivo da marca. [Inter e numerais tabulares](https://rsms.me/inter/#features).

## Aplicações para avaliação

| Aplicação | Proposta | Verificação antes de adotar |
| --- | --- | --- |
| Marca em fundo claro | Composição horizontal no cabeçalho. Testar apresentação à largura de 160 a 200 px em telas estreitas. | Conferir leitura do nome, respiro e ausência de sobreposição com o menu. |
| Favicon e ícones | Usar o símbolo de páginas como candidato a favicon. Usar ícones funcionais simples com rótulo acessível. | Conferir o contorno do símbolo a 16 e 32 px após aprovar uma versão isolada. |
| Guias e artigos | Títulos em marinho, coluna de leitura e ritmo de espaçamento consistente. | Conferir acentos, leitura longa e reflow a 320 CSS px. |
| Cotações e ferramentas | Números em destaque, fonte e data próximas, tabelas alinhadas e sinais textuais de mudança. | Conferir teclado, foco, valores em BRL e feedback de erro e indisponibilidade. |

## Implementação da etapa 2.2

Os tokens estão em [`base.css`](../public/styles/base.css). A escala de espaçamento é 4, 8, 12, 16, 24, 32 e 48 px com a raiz padrão. A largura máxima do conteúdo é 70 rem e os alvos das principais ações têm pelo menos 44 px de altura. O texto de sucesso, alerta e erro tem contraste de 6,53:1, 7,38:1 e 6,70:1 sobre os respectivos fundos. A borda do campo tem 3,88:1 sobre branco. Esses resultados cobrem as combinações medidas, e a auditoria geral continua prevista no roadmap.

| Componente | Aplicação |
| --- | --- |
| [SiteHeader](../src/components/SiteHeader.astro) e [BaseLayout](../src/layouts/BaseLayout.astro) | Marca vinculada à inicial, navegação opcional, atalho de teclado e favicon. |
| [ActionLink](../src/components/ActionLink.astro) | Navegação primária ou secundária, com aparência de botão. |
| [ArticleCard](../src/components/ArticleCard.astro) e [Notice](../src/components/Notice.astro) | Conteúdo editorial e mensagens informativas, de sucesso, alerta ou erro. |
| [QuoteCard](../src/components/QuoteCard.astro) | Cotação em espera, disponível, desatualizada, carregando ou indisponível. O [widget da home](../src/components/ExchangeWidget.astro) preenche os cartões com fechamentos da PTAX. |
| [MoneyField](../src/components/MoneyField.astro) e [ResultsTable](../src/components/ResultsTable.astro) | Campo monetário rotulado, mensagens associadas, estado indisponível e tabela semântica em BRL. |

Rode `npm run dev` e abra `/design-system/componentes/`. A galeria usa exemplos identificados como ilustrativos e sua rota existe no modo de desenvolvimento. A home, os objetivos e a 404 usam o CSS, o logo otimizado em WebP e o favicon em PNG. O [logo original](../Logo/README.md) está preservado.

As verificações em navegador cobriram layout desktop, larguras de 768 e 320 px, navegação por teclado, foco visível e estados de formulário. O plano geral está em [ACCESSIBILITY.md](ACCESSIBILITY.md) e [TESTING.md](TESTING.md).

O [estudo de referências](../Referências/README.md) serve para discutir hierarquia, clareza e padrões funcionais. A produção visual deve nascer do material oficial e das necessidades de leitura do InvestProfit.
