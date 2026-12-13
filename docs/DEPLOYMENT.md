# Publicação estática

**Estado: página técnica publicada e verificada.** O destino é o repositório público [joaopedro67-bit/invest](https://github.com/joaopedro67-bit/invest), na branch `main`. A fonte do Pages é GitHub Actions. O [endereço público](https://joaopedro67-bit.github.io/invest/) usa HTTPS obrigatório e caminho base `/invest`. O deploy inicial publicou o commit `fde551c`. [Execução de publicação](https://github.com/joaopedro67-bit/invest/actions/runs/48996099807).

## Verificação e configuração do destino

1. No destino público confirmado, revisar a sequência do Git antes de enviar alterações. Manter metadados de autoria públicos, como o endereço `noreply`, e revisar as permissões e licenças de eventuais ativos de marca antes de adicioná-los. O GitHub Free oferece Pages para repositórios públicos.
2. Conferir os dois jobs do workflow [Verificação estática](../.github/workflows/ci.yml) na primeira execução real. Ele roda em pushes e PRs de `main`. Cada job usa `.nvmrc`, instala pelo lockfile e verifica formatação, lint, tipos, build e artefato. Um job testa a raiz e o outro usa `https://example.invalid/projeto-teste/`. A auditoria registra alertas e marca falha a partir da severidade alta.
3. Após confirmar o destino e os acessos, selecionar **Settings → Pages → Source → GitHub Actions**. Conferir no ambiente `github-pages` as regras de branch e as proteções disponíveis. A configuração do Pages no workflow está em modo de leitura.

## Publicação autorizada

1. Com o CI do commit aprovado em verde, executar manualmente o workflow [Publicar no GitHub Pages](../.github/workflows/pages.yml) pela branch padrão. Esse workflow só aceita disparo manual. O job de deploy usa a permissão de Pages e o token OIDC no ambiente `github-pages`.
2. O workflow obtém origem e caminho base do Pages e os passa ao Astro em `PAGES_ORIGIN` e `PAGES_BASE_PATH`. Sites de projeto usam a origem `https://<owner>.github.io` e o prefixo `/<repository>`. Sites de conta ou organização usam a raiz. Sem configuração a execução local usa a raiz, sem URL canônica inventada.
3. O build verifica as duas páginas e a folha CSS com os valores do destino. Somente `dist/` é empacotado para publicação. A home técnica tem `noindex` e recebe canônica com origem configurada. A página 404 tem link de retorno com prefixo e fica sem canônica.
4. Na URL publicada, verificar HTTPS e redirecionamento, resposta 200 da home e do CSS e resposta 404 de uma rota inexistente sob o prefixo. Conferir canônica absoluta da home, retorno à home na 404 e ausência de conteúdo misto. Quando houver outros ativos e rotas, incluir imagens, fontes e links profundos.
5. Para uma publicação indexável autorizada, marcar **Permitir indexação das rotas públicas** ao disparar manualmente o workflow. A opção define `PAGES_INDEXABLE=true` e exige origem HTTPS. O valor padrão mantém `noindex`. No prefixo `/invest/`, enviar o sitemap diretamente ao Search Console após verificar a propriedade. O build gera `robots.txt` apenas para um destino indexável na raiz. [Auditoria e procedimento de SEO](SEO.md#ativação-e-search-console).

## Reversão

Registrar o SHA e a URL de cada publicação. Se for necessário reverter, criar um commit de reversão na branch padrão, validar o CI e acionar novamente o workflow manual após autorização. Confirmar o SHA, o ambiente e as respostas HTTP antes de dar a reversão por concluída.

[Definição e endereços do Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Astro no GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) · [Workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) · [Página 404](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

## Limites consultados em 12/12/2026

O repositório fonte tem recomendação de até 1 GB. O site publicado tem limite de 1 GB e o deploy expira após 10 minutos. A banda tem limite flexível de 100 GB/mês. O limite flexível de 10 builds/hora exclui o caso de workflow personalizado de GitHub Actions. Limites de requisições também podem ser aplicados pelo GitHub. O serviço restringe o uso para operar negócios online, comércio eletrônico e sites voltados principalmente a transações comerciais ou SaaS comercial. A hospedagem é planejada para o recorte educacional. [Limites e regras do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Migração

Candidato se a operação mudar de escopo: Cloudflare Pages com o mesmo artefato estático. Revisar termos, limites, privacidade e compatibilidade com o modelo comercial antes de aprovar fornecedor/plano. Para domínio próprio, aprovar custo, verificar DNS e certificado, alterar origem e prefixo, atualizar links, canônicas e sitemap e verificar a propriedade no Search Console. Planejar redirecionamentos viáveis para URLs antigas, observando que controlar o host de origem determina a capacidade de responder com 301. [Limites do Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/) · [Termos da Cloudflare](https://www.cloudflare.com/terms/).
