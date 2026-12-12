# Contribuição e versionamento

1. Leia [AGENTS.md](AGENTS.md) e confirme o escopo autorizado. Preserve alterações preexistentes.
2. Use branch curta e descritiva para mudanças futuras, por exemplo `docs/revisao-editorial`. Mantenha commits pequenos, em português claro, com prefixos como `docs:` ou `fix:` quando úteis.
3. Rastreie somente arquivos pertinentes. Revise o diff e os metadados de autoria antes de enviar. Confirme destino e visibilidade adequados, sobretudo quando houver ativos, dados ou documentação interna.
4. Use UTF-8, LF, indentação de dois espaços e uma quebra final. Nomeie arquivos de aplicação e slugs com minúsculas ASCII e hífens. Preserve os nomes convencionados da documentação e das pastas `Logo/` e `Referências/`. Componentes reutilizáveis podem seguir PascalCase se Astro for aprovado.
5. Valide conteúdo, links e projeto conforme [TESTING.md](docs/TESTING.md). Documente resultado, limitações, decisões e a próxima etapa.

## Ferramentas futuras

Proposta para a fase 1 com Astro aprovado: fixar a versão suportada de Node no repositório e no CI, declarar versões deliberadas, versionar `package-lock.json` e instalar no CI com `npm ci`. Usar EditorConfig como base. Avaliar Prettier com suporte a Astro, `astro check` para tipos e ESLint para regras que a checagem de tipos não cobre. Configurar scripts de formatação e lint quando houver arquivos de aplicação para verificar. Justifique cada dependência e revise atualizações em mudanças pequenas.
