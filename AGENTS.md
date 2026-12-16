# Instruções permanentes para agentes

O Simula e Poupa é uma plataforma brasileira de educação financeira. A memória oficial fica no repositório e deve permitir que uma nova sessão trabalhe sem acesso ao histórico do ChatGPT.

## Início de cada sessão

1. Leia este `AGENTS.md` integralmente.
2. Leia [MEMORY.md](MEMORY.md).
3. Leia [STATUS.md](STATUS.md).
4. Leia [HANDOFF.md](HANDOFF.md).
5. Consulte [ROADMAP.md](ROADMAP.md) e [DECISIONS.md](DECISIONS.md).
6. Verifique o estado do Git e os commits recentes com `git status --short --branch` e `git log -5 --oneline`. Registre a situação se ainda não houver histórico. Confirme branch e destino antes de enviar alterações.
7. Identifique a etapa autorizada, seus critérios de conclusão e as alterações preexistentes antes de editar.
8. Respeite as decisões já aprovadas. Mudanças nessas decisões exigem justificativa e autorização.

## Regras de trabalho

- Avance de etapa ou fase somente com autorização expressa. As ideias do backlog são propostas.
- Publique no GitHub Pages somente quando o proprietário pedir expressamente a publicação. A autorização para implementar, revisar ou testar uma alteração se limita a essas ações.
- Preserve o trabalho do proprietário e os originais em [Logo](Logo/README.md). Qualquer alteração do logotipo requer autorização.
- Mantenha compatibilidade móvel, acessibilidade, legibilidade e desempenho. Evite refatorações sem escopo, dependências desnecessárias e serviços pagos sem autorização.
- Use as referências como pesquisa conceitual. Produza código, textos e identidade próprios. Respeite permissões e licenças.
- Mantenha credenciais, tokens e informações pessoais sensíveis fora do Git, da documentação e do site. Dados digitados em ferramentas devem permanecer no navegador.
- Evite recomendações personalizadas, promessas de lucro, avaliações falsas e publicação em massa sem revisão. Identifique demonstrações e premissas ilustrativas. Use fontes reais para dados do mundo real.
- Use commits pequenos, descritivos e limitados à tarefa. Preserve as alterações de outras pessoas e relate o que de fato foi verificado.

## Arquitetura local obrigatória

- As atualizações devem funcionar em hospedagem estática, inclusive GitHub Pages em subdiretório. Priorize IndexedDB e LocalStorage para dados locais, Web Workers para processamento pesado e Service Worker para uso offline.
- Não adicione APIs externas, servidores, bancos remotos, serviços pagos, franquias mensais, cadastro obrigatório ou dependências de serviços de IA. Bibliotecas necessárias devem ser abertas e servidas pelo próprio site.
- Nunca envie dados financeiros, documentos ou resultados a terceiros em novas funcionalidades. Preserve integrações existentes conforme autorizadas, sem tornar o site dependente delas.
- Use regras explícitas, matemática e estatística local. Identifique hipóteses, permita entrada manual de indicadores e preserve os fluxos quando fontes externas falharem.

## Encerramento de cada tarefa

1. Execute as verificações pertinentes e registre o resultado real.
2. Atualize [STATUS.md](STATUS.md).
3. Atualize [HANDOFF.md](HANDOFF.md).
4. Atualize [CHANGELOG.md](CHANGELOG.md).
5. Registre decisões novas em [DECISIONS.md](DECISIONS.md), com data, estado e justificativa. Atualize o registro quando houver aprovação ou substituição.
6. Atualize [MEMORY.md](MEMORY.md) quando houver informação duradoura.
7. Informe os arquivos modificados.
8. Informe erros, riscos, limitações e pendências.
9. Indique a próxima etapa recomendada e aguarde autorização para começar outra etapa.

## Economia de contexto

Execute npm run context no início. Use npm run context -- tema para consultar roadmap e decisões por assunto. Consulte históricos em docs/archive somente quando necessário. Mantenha STATUS e HANDOFF curtos, atualizando o estado vigente. Pesquise com rg antes de abrir arquivos extensos. Preserve as verificações necessárias.

- Disponibilize as calculadoras como páginas do Simula e Poupa. Não restaure botões, códigos ou modos de incorporação em sites externos sem autorização.
