# Contexto para a próxima sessão

As etapas 0.1 e 0.2 concluíram a fundação. A etapa 1.1 implantou a infraestrutura local e a etapa 1.2 concluiu a preparação e a verificação pública do GitHub Pages. Leia [AGENTS.md](AGENTS.md) e verifique o Git antes de agir.

## Situação

- A branch `main` acompanha `origin/main` no repositório público aprovado. O histórico original anterior ao push foi preservado localmente. O aceite do CI consta em [STATUS.md](STATUS.md).
- A base local usa Astro estático e TypeScript. Instale com `npm ci` e rode `npm run verify`. A [página técnica publicada](https://joaopedro67-bit.github.io/invest/) usa `noindex`. O SHA publicado e as verificações HTTP constam em [STATUS.md](STATUS.md).
- A auditoria em 1.2 confirmou alertas transitivos moderados na cadeia do otimizador SVG. Acompanhe a atualização em [STATUS.md](STATUS.md).
- As evidências das sete referências estão no [índice](Referências/README.md). O [logotipo oficial v1](Logo/investprofit-logo-v1.png) está em `Logo/`, com o inventário e o prompt no [README da marca](Logo/README.md). `Nova pasta/` é um diretório vazio preexistente.
- Escolhas aprovadas, propostas e hipóteses têm estados explícitos em [DECISIONS.md](DECISIONS.md). Veja bloqueios em [STATUS.md](STATUS.md) e alterações em [CHANGELOG.md](CHANGELOG.md).

## Próxima etapa

A etapa 2.1 foi concluída e a marca foi aprovada. Após autorização para 2.2, usar a [direção visual documentada](docs/DESIGN-SYSTEM.md) para definir os componentes, testar a tipografia e resolver as versões de cabeçalho e favicon sem alterar o original.
