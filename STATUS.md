# Estado do projeto

Atualizado em 12/12/2026. Etapa autorizada: **0.1 — Fundação do projeto**. Próxima etapa proposta: **0.2 — Revisão da fundação**, sujeita à autorização expressa.

## Entregas da 0.1

- Documentação raiz, memória persistente e protocolo para novas sessões.
- Pesquisa das sete referências, com páginas públicas selecionadas e análise visual desktop da entrada.
- Propostas de arquitetura, modelo de dados, calendário por fases, publicação e qualidade editorial.
- Padrões de texto e Git por meio de EditorConfig, atributos de fim de linha e exclusões locais.
- Pasta `Logo/` com instruções de preservação. O diretório preexistente `Nova pasta/` estava vazio e foi preservado.
- Git local inicializado em `main`. Sem repositório remoto configurado. A busca na integração GitHub por InvestProfit não retornou um destino. O método de verificação do commit é `git log -1 --oneline`.

## Pendências

| Pendência | Onde tratar |
| --- | --- |
| Autorização para 0.2, aprovação do recorte, da stack, das metas e do roadmap | [ROADMAP.md](ROADMAP.md) e [DECISIONS.md](DECISIONS.md) |
| Repositório, conta e visibilidade no GitHub, destino do primeiro push, licenças e metadados públicos de autoria | [CONTRIBUTING.md](CONTRIBUTING.md) e [DEPLOYMENT.md](docs/DEPLOYMENT.md) |
| Logo oficial e aprovação da identidade visual | [Logo](Logo/README.md) e [design system](docs/DESIGN-SYSTEM.md) |
| CORS, condições de reutilização e capacidade da fonte de cotações. Validação de busca em pt-BR | [Modelo de dados](docs/DATA-MODEL.md) e [arquitetura](docs/ARCHITECTURE.md) |
| Contatos de segurança, privacidade e revisão editorial | [SECURITY.md](SECURITY.md), [privacidade](docs/PRIVACY.md) e [conformidade editorial](docs/EDITORIAL-COMPLIANCE.md) |

## Verificações

- Validação documental automatizada conferiu 38 arquivos, 35 documentos Markdown, 100 links relativos, a sintaxe de 63 links externos, as sete fichas de referência e as 24 subetapas do roadmap. Verificou UTF-8/LF, espaços finais e padrões comuns de credenciais e dados pessoais nos arquivos.
- `git check-ignore` confirmou as exclusões de ambiente local, diretório privado e artefato de build. Os metadados de autoria Git devem ser revistos antes de push para destino público.
- As regras oficiais do GitHub Pages e as páginas usadas na pesquisa foram consultadas em 12/12/2026. Os links externos foram conferidos por amostragem na pesquisa. Testes de site, APIs de cotação, execução móvel, CI e deploy dependem das etapas de implementação.

Consulte o plano geral em [TESTING.md](docs/TESTING.md).
