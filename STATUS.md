# Estado do projeto

Atualizado em 12/12/2026. A etapa **0.1 — Fundação do projeto** foi concluída no commit `5a92b98`. A etapa **0.2 — Revisão da fundação** foi concluída com aprovação do proprietário.

## Entregas da 0.1

- Documentação raiz, memória persistente e protocolo para novas sessões.
- Pesquisa das sete referências, com páginas públicas selecionadas e análise visual desktop da entrada.
- Propostas de arquitetura, modelo de dados, calendário por fases, publicação e qualidade editorial.
- Padrões de texto e Git por meio de EditorConfig, atributos de fim de linha e exclusões locais.
- Pasta `Logo/` com instruções de preservação. O diretório preexistente `Nova pasta/` estava vazio e foi preservado.
- Git local inicializado em `main`.

## Entregas da 0.2

- Aprovação de Astro estático, TypeScript e Markdown em coleções com esquema, do roadmap das fases 0 a 11, da meta WCAG 2.2 AA e do recorte de 1.1 e 1.2.
- Revisão de critérios da fase 1 para distinguir build local, CI remoto e verificação pública. O provedor de cotações passa por validação dentro da etapa 3.2 antes de ser integrado.
- O Git local segue sem remoto. Nova busca na integração GitHub por InvestProfit não retornou destino. A verificação do GitHub Pages depende da conta e do repositório reais.

## Pendências

| Pendência | Onde tratar |
| --- | --- |
| Autorização expressa para iniciar 1.1 | [Recorte da fase 1](docs/ARCHITECTURE.md#recorte-da-fase-1) |
| Repositório, conta e visibilidade no GitHub, destino do primeiro push, licenças e metadados públicos de autoria | [CONTRIBUTING.md](CONTRIBUTING.md) e [DEPLOYMENT.md](docs/DEPLOYMENT.md) |
| Logo oficial e aprovação da identidade visual | [Logo](Logo/README.md) e [design system](docs/DESIGN-SYSTEM.md) |
| CORS, condições de reutilização e capacidade da fonte de cotações. Validação de busca em pt-BR | [Modelo de dados](docs/DATA-MODEL.md) e [arquitetura](docs/ARCHITECTURE.md) |
| Contatos de segurança, privacidade e revisão editorial | [SECURITY.md](SECURITY.md), [privacidade](docs/PRIVACY.md) e [conformidade editorial](docs/EDITORIAL-COMPLIANCE.md) |

## Verificações da 0.2

- Consultados os requisitos oficiais de Astro e Node.js e o guia de Astro para caminho base no GitHub Pages. `node --version` retornou v26.15.0 e `npm.cmd --version` retornou 11.21.3 no ambiente local. O repositório ainda não tem dependências de aplicação instaladas.
- Consultados `git status --short --branch`, `git log -5 --oneline` e `git remote -v` antes de editar. O checkout iniciou limpo em `main`, com o commit da fundação e sem remoto.
- Verificados 38 arquivos, 104 links relativos incluindo âncoras, a sintaxe de 65 links externos, as 24 subetapas e as sete fichas de referência. A verificação de UTF-8/LF, espaços finais, padrões de dados sensíveis e `git diff --check` passou.

## Verificações da 0.1

- Validação documental automatizada conferiu 38 arquivos, 35 documentos Markdown, 100 links relativos, a sintaxe de 63 links externos, as sete fichas de referência e as 24 subetapas do roadmap. Verificou UTF-8/LF, espaços finais e padrões comuns de credenciais e dados pessoais nos arquivos.
- `git check-ignore` confirmou as exclusões de ambiente local, diretório privado e artefato de build. Os metadados de autoria Git devem ser revistos antes de push para destino público.
- As regras oficiais do GitHub Pages e as páginas usadas na pesquisa foram consultadas em 12/12/2026. Os links externos foram conferidos por amostragem na pesquisa. Testes de site, APIs de cotação, execução móvel, CI e deploy dependem das etapas de implementação.

Consulte o plano geral em [TESTING.md](docs/TESTING.md).
