# Contexto para a próxima sessão

As etapas 0.1 e 0.2 concluíram a fundação. A etapa 1.1 implantou a infraestrutura local. A preparação local da etapa 1.2 está pronta e o aceite remoto continua pendente. Leia [AGENTS.md](AGENTS.md) e verifique o Git antes de agir.

## Situação

- Branch padrão `main`. O proprietário confirmou [joaopedro67-bit/invest](https://github.com/joaopedro67-bit/invest) como repositório público. Consulte `git log -5 --oneline` e `git remote -v`.
- A base local usa Astro estático e TypeScript. Instale com `npm ci` e rode `npm run verify`. Os workflows e a configuração de prefixo estão no [README](README.md). A página técnica permanece com `noindex`.
- A auditoria em 1.2 confirmou alertas transitivos moderados na cadeia do otimizador SVG. Acompanhe a atualização em [STATUS.md](STATUS.md).
- As evidências das sete referências estão no [índice](Referências/README.md). `Logo/` aguarda a marca oficial. `Nova pasta/` é um diretório vazio preexistente.
- Escolhas aprovadas, propostas e hipóteses têm estados explícitos em [DECISIONS.md](DECISIONS.md). Veja bloqueios em [STATUS.md](STATUS.md) e alterações em [CHANGELOG.md](CHANGELOG.md).

## Próxima etapa

Verificar o CI remoto no repositório confirmado para concluir o aceite da etapa 1.2. Após autorização de publicação, testar a origem real conforme [DEPLOYMENT.md](docs/DEPLOYMENT.md). A etapa 2.1 depende de autorização e do logotipo oficial.
