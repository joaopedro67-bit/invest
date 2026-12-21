# Internacionalização do Simula e Poupa

O Astro gera HTML estático em português na raiz e em inglês americano sob `/en/`. Os dados editoriais americanos ficam em `src/data/us-pages.ts` e as definições das calculadoras em `src/data/us-tools.ts`. O seletor grava a escolha no navegador. A sugestão de inglês usa `navigator.languages` e deixa a navegação sob controle do visitante.

O registro em `src/lib/locales.ts` conecta páginas equivalentes. Os pares recebem `hreflang` recíproco com `pt-BR`, `en-US` e `x-default` apontando para o português. Páginas exclusivas de um mercado possuem sua própria canonical. O sitemap usa o mesmo registro de rotas públicas que controla a indexação em produção.

## Conteúdo americano disponível

- Página inicial e catálogo de calculadoras.
- Juros compostos, meta de economia, crescimento de investimentos, hipoteca de taxa fixa, empréstimo de parcelas fixas, poupança para aposentadoria e inflação.
- Guias de orçamento mensal e reserva de emergência.
- Páginas sobre o site, contato, privacidade e termos.

A edição americana cobre essas 14 páginas. As demais ferramentas, conteúdos editoriais e recursos interativos brasileiros continuam disponíveis na edição original. As páginas americanas têm hipóteses próprias para USD. A loja, os afiliados e o checkout Kiwify operam na edição brasileira.

## Publicação e verificações manuais

1. Use a origem HTTPS canônica sem www e mantenha a opção de indexação em produção. As rotas estáticas usam o mesmo domínio e dispensam regras de redirecionamento por idioma.
2. Após publicar, abra a propriedade de domínio existente no Google Search Console e reenvie o sitemap. Inspecione as URLs canônicas da home americana e das principais calculadoras, observando rastreamento e a canonical selecionada pelo Google.
3. Acompanhe desempenho filtrando por Estados Unidos e páginas sob `/en/`. A publicação torna as rotas elegíveis para indexação e o Google decide quando incluí-las.
4. O arquivo `ads.txt` e a verificação do publicador permanecem condicionados à configuração existente. O site inclui a verificação na home americana quando habilitada. A veiculação depende da conta AdSense, da configuração de anúncios e dos requisitos de consentimento aplicáveis.

## Próximos idiomas

Adicione conteúdo e rotas estáticas, declare as equivalências reais e ajuste o seletor e os metadados. Verifique moeda, unidades, premissas e produtos do mercado antes de traduzir uma ferramenta.
