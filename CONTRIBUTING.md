# Contribuição e versionamento

1. Leia [AGENTS.md](AGENTS.md) e confirme o escopo autorizado. Preserve alterações preexistentes.
2. Use branch curta e descritiva para mudanças futuras, por exemplo `docs/revisao-editorial`. Mantenha commits pequenos, em português claro, com prefixos como `docs:` ou `fix:` quando úteis.
3. Rastreie somente arquivos pertinentes. Revise o diff e os metadados de autoria antes de enviar. Confirme destino e visibilidade adequados, sobretudo quando houver ativos, dados ou documentação interna.
4. Use UTF-8, LF, indentação de dois espaços e uma quebra final. Nomeie arquivos de aplicação e slugs com minúsculas ASCII e hífens. Preserve os nomes convencionados da documentação e das pastas `Logo/` e `Referências/`. Componentes Astro reutilizáveis podem seguir PascalCase.
5. Valide conteúdo, links e projeto conforme [TESTING.md](docs/TESTING.md). Documente resultado, limitações, decisões e a próxima etapa.

## Ferramentas locais

Use as versões registradas em `.nvmrc` e `package.json`. Instale pelo `package-lock.json` com `npm ci`. Rode `npm run verify` antes de integrar alterações de aplicação. Prettier com suporte a Astro formata o código, ESLint cobre os componentes Astro e os arquivos JavaScript atuais, e `astro check` verifica os tipos. Use EditorConfig para os padrões de texto do repositório. Justifique cada dependência e revise atualizações em mudanças pequenas.
