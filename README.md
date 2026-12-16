# Simula e Poupa

O Simula e Poupa é um projeto brasileiro de educação financeira, finanças pessoais, investimentos e simulação econômica. A visão é conectar guias originais, trilhas de aprendizagem e ferramentas que expliquem seus resultados e premissas em português do Brasil.

## Execução local

Use Node.js 26.15.0 e npm 11.21.3, versões registradas em `.nvmrc` e `package.json`. No diretório do projeto, instale as dependências do lockfile e abra o servidor local.

```sh
npm ci
npm run dev
```

Abra o endereço informado no terminal. A home local inclui navegação por objetivos, cotações PTAX e conversor. O build permanece com `noindex`. No Windows, se o PowerShell bloquear o script do npm, use `npm.cmd` nos mesmos comandos. [Metodologia de cotações](docs/DATA-MODEL.md#cotações).

| Comando | Resultado |
| --- | --- |
| `npm run verify` | Confere formatação, lint, tipos e metadados editoriais, gera `dist/` e executa os testes. |
| `npm run format` | Aplica a formatação aos arquivos da aplicação e à configuração das ferramentas. |
| `npm run build` | Gera a saída estática em `dist/`. |
| `npm run preview` | Abre o build local para testar a página inicial, recursos e rotas inexistentes. Execute após o build. |

Com `npm run dev`, abra `/design-system/componentes/` para revisar a galeria de componentes com dados ilustrativos. Abra `/objetivos/#organizar-financas` para seguir até a prévia editorial do guia e da trilha de orçamento.

As páginas `/categorias/` e `/glossario/` reúnem o piloto e seus termos relacionados no servidor de desenvolvimento. [Modelo do catálogo](docs/DATA-MODEL.md#taxonomia).

A página `/busca/` reúne objetivos, ferramentas e conteúdos visíveis. Os filtros disponíveis variam conforme o catálogo de cada ambiente. [Arquitetura da busca](docs/ARCHITECTURE.md#busca-estática).

A calculadora em `/ferramentas/juros-compostos/` simula aportes no início ou no fim do mês, com taxa efetiva mensal ou anual. [Metodologia](docs/DATA-MODEL.md#juros-compostos).

A calculadora em `/ferramentas/meta-financeira/` estima o aporte mensal mínimo ou o número de meses até a meta. [Metodologia](docs/DATA-MODEL.md#meta-financeira).

A busca e a home também oferecem o comparador de parcelas, a calculadora de reserva de emergência e o simulador de corte de gastos. As páginas institucionais são acessíveis pelo rodapé.

Nas duas calculadoras, escolha **Salvar simulação** após calcular. Na seção **Simulações salvas**, é possível reabrir cenários, excluir um registro e apagar o histórico da ferramenta. [Política do histórico](docs/PRIVACY.md#histórico-local-de-simulações).

A página `/favoritos/` reúne conteúdos e ferramentas salvos no próprio navegador. [Política de favoritos locais](docs/PRIVACY.md#política-de-favoritos-locais).

## Organização

- Continuidade e governança — [AGENTS](AGENTS.md), [memória](MEMORY.md), [status](STATUS.md), [handoff](HANDOFF.md), [decisões](DECISIONS.md) e [changelog](CHANGELOG.md).
- Planejamento — [roadmap](ROADMAP.md), [backlog](BACKLOG.md), [produto](docs/PRODUCT.md) e [arquitetura](docs/ARCHITECTURE.md).
- Operação — [deploy](docs/DEPLOYMENT.md), [testes](docs/TESTING.md), [desempenho](docs/PERFORMANCE.md), [acessibilidade](docs/ACCESSIBILITY.md) e [custos](docs/COSTS.md).
- Aplicação — `src/pages/` contém as rotas, `src/layouts/` a estrutura compartilhada, `public/` os recursos estáticos e `tests/` os testes do artefato.
- Catálogo — [arquivos editoriais em Markdown](src/content/README.md) e [registro de taxonomia e autoria](src/data/editorial-registry.json).
- Design — [logo](Logo/README.md), [referências](Referências/README.md), [design system](docs/DESIGN-SYSTEM.md) e [UX](docs/UX.md).
- Conteúdo — [estratégia editorial](docs/CONTENT-STRATEGY.md), [licenciamento](docs/CONTENT-LICENSING.md), [modelo de dados](docs/DATA-MODEL.md), [conformidade editorial](docs/EDITORIAL-COMPLIANCE.md) e [SEO](docs/SEO.md).
- Colaboração — [contribuição](CONTRIBUTING.md), [segurança](SECURITY.md) e [privacidade](docs/PRIVACY.md).

O [workflow de CI](.github/workflows/ci.yml) verifica o build na raiz e sob um prefixo de teste. O [workflow de publicação](.github/workflows/pages.yml) é manual. A [página técnica](https://joaopedro67-bit.github.io/invest/) está no ar com `noindex`. O código é versionado no [repositório público do projeto](https://github.com/joaopedro67-bit/invest). A licença do código e a política de reutilização do conteúdo ainda serão definidas.

teste

## Contexto compacto
Use npm run context para retomar ou npm run context -- tema para procurar decisões. Histórico documental em docs/archive/2026-12-15/.
