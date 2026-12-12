# Arquitetura inicial

**Arquitetura aprovada na etapa 0.2.** A implementação e a seleção das versões exatas ficam na fase 1.

| Alternativa | Adequação | Implicação para o InvestProfit |
| --- | --- | --- |
| Astro estático | Rotas e layouts por arquivo, coleções com validação e scripts sob demanda. TypeScript no fluxo de trabalho. | Recomendado pela combinação de catálogo estruturado, componentes e ferramentas interativas pontuais. Requer Node e controle do caminho base. |
| Eleventy | Geração estática com templates e cascata de dados, flexível para Markdown. | Bom quando a edição de conteúdo predomina. A modelagem tipada do catálogo e a integração de componentes pediriam convenções adicionais. |
| Hugo | Gerador estático em Go com build rápido e templates próprios. | Bom para catálogos grandes. A equipe manteria convenções e tipos de ferramentas TypeScript em um fluxo separado dos templates. |
| HTML e CSS sem gerador | Dependências mínimas para poucas páginas. | O volume futuro de guias, taxonomia, sitemaps e layouts exigiria automação própria, aumentando a manutenção. |

[Astro e coleções](https://docs.astro.build/en/guides/content-collections/) · [Eleventy](https://www.11ty.dev/docs/) · [Hugo](https://gohugo.io/about/introduction/).

## Arquitetura aprovada

- Gerar HTML semântico no build e usar CSS moderno. Usar TypeScript para modelos, cálculos puros e integrações. Hidratar apenas recursos que precisem de JavaScript. Validar conteúdo no build.
- Começar com Markdown e frontmatter. Adotar MDX apenas se a edição exigir componentes incorporados e houver um processo de revisão para código misturado a conteúdo.
- Manter fórmulas independentes da interface, armazenamento local e rede. Manter um adaptador de cotações que normalize par, unidade, fonte e tempos. Essas fronteiras facilitam troca de provedor e hospedagem.
- Usar GitHub Actions para checks e build. Publicar somente `dist/` via GitHub Pages quando autorizado. O mesmo artefato estático com configuração de URL adequada deve funcionar em outro provedor.
- Gerar o índice inicial da busca junto com o HTML de `/busca/` e aplicar a relevância e os filtros no navegador. [Avaliação de busca](#busca-estática).
- Guardar favoritos com `localStorage`, esquema versionado e limite explícito. A chave inclui o caminho base e cada gravação relê a lista atual. O evento `storage` sincroniza outras abas. O navegador serializa gravações via Web Locks quando disponível. Em ambientes sem Web Locks, a última gravação simultânea pode prevalecer. [Política](PRIVACY.md#política-de-favoritos-locais) · [Web Locks](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API) · [Evento de armazenamento](https://developer.mozilla.org/en-US/docs/Web/API/Window/storage_event).
- Manter o histórico de simulações em chaves próprias por calculadora e caminho base. A camada de persistência valida, limita e expira parâmetros. A interface reabre o cenário dentro da própria ferramenta. A sincronização reutiliza `storage` e Web Locks com o mesmo comportamento alternativo dos favoritos. [Modelo do histórico](DATA-MODEL.md#histórico-local-de-simulações).
- Consultar a PTAX no navegador com adaptador e cache de sessão. A página inicial carrega a interação, e o restante mantém a saída estática. Tratar nova fonte ou acesso autenticado como decisão posterior. [Modelo de cotações](DATA-MODEL.md#cotações).
- Adiar backend, autenticação e banco remoto. Se surgir demanda validada, integrar por módulos com contratos explícitos. Reservar avaliação de custo, segurança e privacidade para essa decisão.

## Busca estática

A etapa 5.2 adotou a lista pré-renderizada como índice. A página usa títulos, resumos ou definições e termos de apoio, como categorias, tags e passos dos objetivos. O motor normaliza acentos, caixa e pontuação, pede correspondência de todas as palavras relevantes e prioriza coincidências no título. Os filtros combinam tipo, categoria e nível conforme os metadados disponíveis. [Motor de busca](../src/lib/catalog-search.ts).

O build de produção inclui os quatro objetivos, as ferramentas disponíveis e eventuais entradas editoriais publicadas. A prévia de desenvolvimento inclui também o conteúdo aprovado ou em revisão. Os links usam o caminho base do Astro. O índice, a interface e os resultados são servidos na própria página.

Na avaliação documental, o Pagefind lê HTML após o build e gera assets estáticos de busca, com suporte a filtros e redução de palavras à raiz em português. A busca atual usa os metadados já disponíveis e dispensa instalação adicional. Reavaliar Pagefind quando a procura pelo texto integral ou o volume do catálogo justificar uma comparação de relevância, tamanho e tempo de resposta em pt-BR. [Execução do Pagefind](https://pagefind.app/docs/running-pagefind/) · [Suporte a idiomas](https://pagefind.app/docs/multilingual/) · [Filtros](https://pagefind.app/docs/filtering/).

## Recorte da fase 1

| Subetapa | Entrega | Critério de aceite |
| --- | --- | --- |
| 1.1 — Infraestrutura local | Projeto Astro estático em TypeScript, página técnica mínima em pt-BR, 404, ambiente Node/npm fixado, lockfile e instruções locais. Configurar formatação, lint e verificação de tipos para os arquivos que existirem. | Em checkout limpo, instalar pelo lockfile, executar as verificações e gerar `dist/`. Conferir página inicial, 404 e um recurso estático local. O artefato contém apenas arquivos do site. |
| 1.2 — CI e preparação do GitHub Pages | Workflow de verificação e build, artefato estático, configuração de origem e prefixo pelo destino confirmado e procedimento de publicação e reversão. | Validar build e links com caminho base. Quando houver destino, confirmar o CI no GitHub. Em publicação autorizada, verificar HTTPS, resposta 404, recursos e canônicas na URL real. |

A base local usa Node.js 26.15.0, npm 11.21.3 e Astro 7.5.1. O manifesto fixa as dependências diretas e o lockfile registra a resolução completa. TypeScript 6.0.3 atende aos intervalos de compatibilidade do verificador Astro e do parser de lint instalados. [Requisitos de instalação do Astro](https://docs.astro.build/en/install-and-setup/) · [Versões do Node.js](https://nodejs.org/en/about/previous-releases).

A configuração do Astro recebe `PAGES_ORIGIN` e `PAGES_BASE_PATH` no build. O workflow manual usa os valores retornados pelo GitHub Pages. O CI simula um prefixo com o domínio reservado `example.invalid`. Os links de CSS e de retorno da 404 usam a base do Astro, e a canônica da home usa a origem configurada.

O escopo da fase 1 termina na infraestrutura e na verificação técnica. Homepage editorial, identidade visual, coleções do catálogo, cotações, busca e calculadoras ficam nas respectivas etapas do [roadmap](../ROADMAP.md). A [estratégia de publicação](DEPLOYMENT.md) registra as condições para usar o endereço público.

## Diretórios propostos

```text
Logo/                  # Originais e instruções de preservação
Referências/           # Pesquisa de produto
docs/                  # Documentação
src/
  components/          # Blocos reutilizáveis
  layouts/             # Estruturas de página
  pages/               # Rotas Astro
  styles/              # CSS e tokens aprovados
  content/             # Markdown de artigos, trilhas e glossário
  content.config.ts    # Esquemas e carregadores de coleção, se aplicável
  data/                # Taxonomia e dados permitidos no build
  lib/                 # Fórmulas, validação e adaptadores
  assets/              # Mídia processada pelo build
public/
  images/              # Ativos públicos sem etapa de transformação
  icons/
  fonts/
scripts/               # Automação que surgir da necessidade real
tests/                 # Verificações automatizadas
.github/workflows/     # CI e deploy autorizados
```

Mantenha funções próximas ao domínio em `lib/` ou ao consumidor. Crie `utils/` apenas se houver funções compartilhadas com responsabilidade clara. A etapa 0.1 criou a estrutura documental e os padrões de texto/Git. Veja o plano de ferramentas em [CONTRIBUTING.md](../CONTRIBUTING.md).
