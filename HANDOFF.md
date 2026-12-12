# Contexto para a próxima sessão

As etapas 0.1 e 0.2 concluíram a fundação. A etapa 1.1 implantou a infraestrutura local e a etapa 1.2 concluiu a preparação e a verificação pública do GitHub Pages. Leia [AGENTS.md](AGENTS.md) e verifique o Git antes de agir.

## Situação

- A branch `main` acompanha `origin/main` no repositório público aprovado. O histórico original anterior ao push foi preservado localmente. O aceite do CI consta em [STATUS.md](STATUS.md).
- A base local usa Astro estático e TypeScript. Instale com `npm ci` e rode `npm run verify`. A [página técnica publicada](https://joaopedro67-bit.github.io/invest/) usa `noindex`. O SHA publicado e as verificações HTTP constam em [STATUS.md](STATUS.md).
- A auditoria em 1.2 confirmou alertas transitivos moderados na cadeia do otimizador SVG. Acompanhe a atualização em [STATUS.md](STATUS.md).
- As evidências das sete referências estão no [índice](Referências/README.md). O [logotipo oficial v1](Logo/investprofit-logo-v1.png) está em `Logo/`, com o inventário e o prompt no [README da marca](Logo/README.md). `Nova pasta/` é um diretório vazio preexistente.
- A etapa 2.2 entregou [tokens, componentes e galeria de desenvolvimento](docs/DESIGN-SYSTEM.md). A etapa 3.1 aplicou a base visual à home e à navegação por objetivos. O deploy público mais recente consta em [STATUS.md](STATUS.md).
- A etapa 3.2 adicionou USD/BRL, EUR/BRL e conversão local pela PTAX. O BTC/BRL aguarda uma fonte compatível. [Modelo e avaliação de fontes](docs/DATA-MODEL.md#cotações).
- Escolhas aprovadas, propostas e hipóteses têm estados explícitos em [DECISIONS.md](DECISIONS.md). Veja bloqueios em [STATUS.md](STATUS.md) e alterações em [CHANGELOG.md](CHANGELOG.md).

## Próxima etapa

Após autorização para 4.1, implementar as coleções em Markdown e validar metadados, estados e referências no build. Conferir que rascunhos fiquem fora do artefato e de listagens públicas. Consultar o [modelo de dados](docs/DATA-MODEL.md#artigos-guias-e-trilhas) e a [estratégia editorial](docs/CONTENT-STRATEGY.md).
