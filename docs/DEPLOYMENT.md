# Publicação estática

**Estado: estratégia revisada em 0.2 para execução na fase 1.** A configuração local pode ser testada com um prefixo temporário. A verificação remota depende da confirmação do destino, e a publicação depende da autorização correspondente.

## Endereço e build

1. Confirmar a conta, o repositório, a visibilidade e a branch de publicação. O GitHub Free oferece Pages para repositórios públicos. Revisar o conteúdo versionado antes de adotar essa visibilidade.
2. Para um site de projeto, configurar `site` como `https://<owner>.github.io` e `base` como `/<repository>` com os valores reais. Um repositório de site de usuário ou organização chamado `<owner>.github.io` usa a raiz. Definir uma única política de barra final e testá-la com o servidor estático.
3. Usar a configuração base do Astro para rotas internas e recursos de `public/`, inclusive fontes CSS e links da página 404. Imagens importadas devem passar pelo pipeline. Gerar canônicas, OG e sitemap com origem e prefixo corretos.
4. Em GitHub Actions, separar verificação de PR e publicação. Instalar a partir do lockfile, testar, gerar `dist/`, verificar o artefato e enviar apenas a saída do build. No job de publicação, empregar permissões mínimas, ambiente `github-pages` e concorrência que previna publicações simultâneas.
5. Testar a versão local sob o prefixo real. Quando houver publicação autorizada, confirmar HTTPS, redirecionamento HTTP, cabeçalhos de status, canônicas e ausência de conteúdo misto. Conferir imagens, fontes, CSS, rotas profundas e retorno à home na página 404. Gerar `404.html` no diretório publicado e validar a resposta para uma URL inexistente sob o prefixo.
6. Conferir sitemap em URL absoluta e enviar pelo Search Console depois de verificar a propriedade. Em site de projeto, a raiz do host pertence ao site de conta quando existente. Planejar `robots.txt` na raiz apenas se houver controle dela.
7. Registrar o commit de cada publicação. Proposta de reversão: reconstruir e republicar o último commit aprovado ou reverter a mudança responsável e publicar o novo commit, conforme o incidente.

[Definição e endereços do Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Astro no GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) · [Workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) · [Página 404](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

## Limites consultados em 12/12/2026

O repositório fonte tem recomendação de até 1 GB. O site publicado tem limite de 1 GB e o deploy expira após 10 minutos. A banda tem limite flexível de 100 GB/mês. O limite flexível de 10 builds/hora exclui o caso de workflow personalizado de GitHub Actions. Limites de requisições também podem ser aplicados pelo GitHub. O serviço restringe o uso para operar negócios online, comércio eletrônico e sites voltados principalmente a transações comerciais ou SaaS comercial. A hospedagem é planejada para o recorte educacional. [Limites e regras do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Migração

Candidato se a operação mudar de escopo: Cloudflare Pages com o mesmo artefato estático. Revisar termos, limites, privacidade e compatibilidade com o modelo comercial antes de aprovar fornecedor/plano. Para domínio próprio, aprovar custo, verificar DNS e certificado, alterar origem e prefixo, atualizar links, canônicas e sitemap e verificar a propriedade no Search Console. Planejar redirecionamentos viáveis para URLs antigas, observando que controlar o host de origem determina a capacidade de responder com 301. [Limites do Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/) · [Termos da Cloudflare](https://www.cloudflare.com/terms/).
