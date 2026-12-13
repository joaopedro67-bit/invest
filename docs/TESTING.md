# Verificação e testes

| Etapa | Verificação planejada |
| --- | --- |
| 0.1 | Conferir manifesto de arquivos e pastas, links Markdown relativos, codificação e espaços, tópicos das sete referências, cobertura do roadmap, diff Git e sinais de credenciais. Registrar limitações de acesso a fontes. |
| 0.2 | Conferir coerência entre arquitetura, roadmap e critérios de aceite da fase 1. Verificar documentação oficial do ambiente candidato e do Pages, Git local, destino remoto, links modificados e estado das decisões. |
| 1.1 | Em uma cópia limpa dos arquivos versionados, executar `npm ci` e `npm run verify`. Os testes conferem a página em pt-BR, a 404 com retorno à inicial e a folha de estilos servida pelo artefato. Usar `npm run preview` para verificar por HTTP as respostas 200 da home e do CSS e a resposta 404 de uma rota inexistente. |
| 1.2 | Validar os workflows com actionlint. Repetir `npm run verify` na raiz e com `PAGES_ORIGIN=https://example.invalid` e `PAGES_BASE_PATH=/projeto-teste`. Conferir a canônica da home, retorno da 404 e o CSS com prefixo. Com destino confirmado, verificar CI remoto. Em publicação autorizada, confirmar HTTPS, status HTTP e URLs canônicas na origem real. |
| 2 a 5 | Checar teclado, leitor de tela, contraste, navegação móvel, semântica, conteúdo, glossário e busca. Para cotações, simular payload inválido, indisponibilidade, timeout, cache e atualização parcial. |
| 4.1 | Executar builds isolados com Markdown sintético. Conferir filtragem de rascunhos, entradas em revisão, aprovadas e arquivadas e rejeição de estados, datas, identificadores e vínculos incoerentes. Inspecionar a saída dos builds para confirmar que o material retido fica fora do artefato. |
| 5.1 | Verificar no build a ordem alfabética, os exemplos do glossário e os vínculos entre termos, guias e categorias. Confirmar que termos em revisão, categorias sem publicações e subcategorias sem entradas ficam fora da saída de produção. |
| 5.2 | Verificar acentos, correspondência por prefixo, peso do título, combinações de filtros e estados sem resultados. No build, conferir links e visibilidade editorial sob o caminho base. No navegador, percorrer o formulário por teclado e testar a limpeza dos filtros e o retorno do foco. |
| 6.1 | Confrontar a fórmula em TypeScript com cálculo decimal iterativo para aportes no início e no fim. Verificar equivalência anual, taxas zero e negativas, prazo zero, arredondamento e domínio. No build, conferir o caminho base, a interação local e a associação dos erros a cada campo. |
| 6.2 | Na calculadora de meta financeira, verificar aporte mínimo e prazo com aritmética decimal independente. Cobrir arredondamento para cima, meta atingida, aporte zero, limites, troca de modo e foco no campo inválido. Conferir os links na home e na busca e o processamento local. |
| 7.1 | Salvar um conteúdo e uma ferramenta, verificar persistência após recarga e sincronização entre abas, remover por teclado e limpar a lista de teste. Simular bloqueio, quota, versão incompatível, registro inválido e limite de itens. Verificar isolamento de chave e de caminho base. |
| 7.2 | Conferir o salvamento explícito, a restauração do formulário e o recálculo nas duas calculadoras. Testar expiração, exclusão, sincronização entre abas, limite, isolamento, falha de gravação e validação do formato. Verificar que os formulários e o histórico mantêm parâmetros e resultados no navegador. |
| 6 e 7 | Testar fórmulas puras com exemplos calculados independentemente, taxa zero, limites, unidades, arredondamento, aportes e mensagens de erro. Inspecionar rede para verificar que entradas não saem do navegador. Testar persistência, versão, dado inválido, cota excedida e exclusão. |
| 8 a 11 | Verificar fontes, direitos, validade editorial, SEO, desempenho, acessibilidade e regressões sob o recorte aprovado. |
| 9.1 | Comparar HTTP, canônica, `noindex`, sitemap e robots da origem pública. Usar publicação sintética no build indexável para verificar metadados, JSON-LD, destinos e fragmentos. Conferir exclusão de prévias e a diferença entre raiz e prefixo. |

Cada verificação deve relatar comando ou procedimento, evidência e ambiente, além de falhas e pontos pendentes. Separe casos sintéticos de medições reais e revise o resultado antes de publicar.

Os resultados das verificações por etapa estão em [STATUS.md](../STATUS.md).
