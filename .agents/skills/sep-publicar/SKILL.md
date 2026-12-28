---
name: sep-publicar
description: "Publicar no GitHub Pages do Simula e Poupa somente após autorização explícita."
---

Confirme autorização atual, main, origin joaopedro67-bit/invest, status e diff. Inspecione .github/workflows/pages.yml e alterações preexistentes. Teste com PAGES_ORIGIN=https://simulaepoupa.com e PAGES_INDEXABLE=true via npm run verify. Revise dist para excluir segredos, relatórios e planilhas pagas. Se aprovado, adicione apenas arquivos da tarefa, revise o stage, faça commit e push sem força. Acione pages.yml em main com indexable=true para a publicação pública. Use sessão autenticada sem revelar credenciais. Acompanhe CI e deploy do SHA. Valide HTTP, conteúdo novo, idiomas, PWA e sitemap em produção. Reporte divergências. Não altere DNS nem solicite indexação sem pedido.
