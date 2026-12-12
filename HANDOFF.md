# Contexto para a próxima sessão

As etapas 0.1 e 0.2 concluíram a fundação. A etapa 1.1 implantou a infraestrutura local. Leia [AGENTS.md](AGENTS.md) e verifique o Git antes de agir.

## Situação

- Branch local `main`. Consulte `git log -5 --oneline` e `git remote -v`. A busca na integração GitHub não identificou o projeto durante a revisão da 0.2.
- A base local usa Astro estático e TypeScript. Instale com `npm ci` e rode `npm run verify` no ambiente indicado pelo [README](README.md). `src/pages/` gera a página técnica e a 404. O layout técnico aplica `noindex` e usa o caminho base para a folha CSS.
- Há alertas transitivos moderados na cadeia do otimizador SVG. Veja [STATUS.md](STATUS.md) para os detalhes e reavalie na preparação do CI.
- As evidências das sete referências estão no [índice](Referências/README.md). `Logo/` aguarda a marca oficial. `Nova pasta/` é um diretório vazio preexistente.
- Escolhas aprovadas, propostas e hipóteses têm estados explícitos em [DECISIONS.md](DECISIONS.md). Veja bloqueios em [STATUS.md](STATUS.md) e alterações em [CHANGELOG.md](CHANGELOG.md).

## Próxima etapa

Após autorização expressa para 1.2, configurar o workflow de verificação e validar a saída estática sob caminho base, conforme [DEPLOYMENT.md](docs/DEPLOYMENT.md). O GitHub real continua pendente para verificar CI e Pages remotamente. A publicação requer autorização própria.
