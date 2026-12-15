# Atualização local do portal · 15/12/2026

## Entrega

Mantidos Astro, TypeScript, as 12 URLs de ferramentas anteriores e o conversor PTAX. O catálogo compartilhado alimenta a Home, busca, favoritos e sitemap. Os 47 cartões têm filtro por tema, sugestões, destaque editorial, novidades, favoritos e seis ferramentas recentes neste navegador. Indicadores têm acesso próprio. Não há medição de popularidade.

### 20 ferramentas financeiras e de consumo

- CDB, LCI e LCA em uma ferramenta, Tesouro Direto prefixado, comparação de renda fixa, poupança e independência financeira.
- Salário líquido, férias brutas, décimo terceiro, rescisão bruta, FGTS e reajuste salarial.
- Financiamento de veículos, financiamento imobiliário, SAC e Price, aluguel versus compra à vista.
- Energia elétrica, combustível, viagem, assinaturas, descontos e porcentagens.

### 15 ferramentas rurais

- Lucro de bovinos, custo por arroba, leite, lotação, água e silagem.
- Plantio, produtividade de soja, milho e trigo, arrendamento, conversão de áreas e lucro por hectare.
- Equilíbrio rural, máquinas, diesel e transporte.

### Dados e experiência

- Painel de Selic, CDI, IPCA, INPC, IGP-M, IC-Br Agropecuária, mínimo nacional de 2026 e PTAX. SGS com cache de uma hora, datas de referência, rejeição de datas futuras e último dado válido em falhas. Importação opcional de Selic, CDI, mínimo e índices de inflação conforme a ferramenta. As entradas permanecem editáveis.
- Comparação de dois cenários, tabela e barras com escala ajustável quando há valores monetários positivos comparáveis. Cópia, CSV, impressão para PDF e compartilhamento voluntário pelo WhatsApp. O histórico adicional guarda até dez cenários por ferramenta, expira em 30 dias na reabertura e tem salvamento automático opcional. Mantido o histórico original das duas calculadoras anteriores.
- Manifesto e service worker versionado pelo conteúdo. O navegador prepara o cache na primeira visita online. Consultas externas não passam pelo cache de páginas. Em nova versão, fechar todas as abas para ativar a atualização. Não foram habilitados anúncios ou rastreadores.
- Metadados individuais, exemplos, perguntas e links relacionados, WebApplication, canônicas, Open Graph e sitemap. Robots existente mantido. Nenhuma migração de URL.

## Verificação

- Build local indexável com PAGES_ORIGIN=https://simulaepoupa.com e PAGES_INDEXABLE=true. 72 páginas, 69 URLs no sitemap e nenhum destino interno ou âncora ausente na varredura de href iniciados por barra.
- Formatação, lint, verificação Astro e 71 testes passaram. Uma repetição exigiu permissão para criar a pasta temporária editorial. Corrigida falha de correspondência do cache nos módulos JS com cabeçalhos Vary, restrita à lista local de recursos estáticos.
- Chrome a 320 px nas 47 ferramentas, exemplos das 35 novas com e sem rede, juros e barras offline, histórico, favoritos, comparação, CSV e importação de IPCA. A consulta de Selic passou a terminar na data brasileira após a API trazer uma observação futura.
- Lighthouse 13.8.0 na Home local, uma medição móvel durante o desenvolvimento, 100 em desempenho, acessibilidade, boas práticas e SEO. Não mede o domínio público, todas as páginas ou conformidade integral WCAG.

## Limites e revisão

Referência das fórmulas em 14/12/2026. Fontes nas páginas, incluindo [Receita Federal](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026), [INSS](https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal/), [Tesouro Direto](https://tesourodireto.com.br/sobre-o-tesouro/regras-e-regulamento) e [BCB](https://www.bcb.gov.br/estatisticas/remuneradepositospoupanca).

A renda fixa usa taxas anuais constantes, dias corridos e prazo mínimo de 30 dias. Tesouro sem cupons até o vencimento. Folha de vínculo único. Rescisão para dispensa sem justa causa com aviso indenizado. Férias e rescisão sem cálculo líquido. Revisar premissas e datas antes de publicar. O indicador agro é agregado. Preços regionais por produto são consultados pelo link da Conab, sem importação automática. A impressão depende da função Salvar como PDF do dispositivo. Instalação nativa, envio real via WhatsApp e auditoria jurídica e de acessibilidade completas não foram executados.

## Arquivos

- Novos em src/ — components/ToolActions.astro, data/tool-help.ts, lib/portal.ts, lib/series.ts, offline.mjs, worker.txt, pages/indicadores.astro, pages/ferramentas/calculo/[slug].astro, scripts/portal.ts e scripts/tool-actions.ts.
- Novos adicionais — public/app.webmanifest, tests/portal.test.mjs e este relatório.
- Alterados em src/ — components/Icon.astro, data/simulators.ts, layouts/BaseLayout.astro, lib/seo.ts, pages/[institution].astro, pages/busca.astro, pages/ferramentas/planejamento/[tool].astro, pages/index.astro e scripts/planning-tools.ts.
- Outros alterados — astro.config.mjs, public/styles/base.css, tests/editorial.test.mjs, tests/site.test.mjs, STATUS.md, HANDOFF.md, CHANGELOG.md, DECISIONS.md e MEMORY.md.

## Publicação

Não publicada. Nenhuma chave nova. Após aprovação, executar npm run verify e enviar main para origin pelo processo existente do Cloudflare Workers. Conferir HTTPS, app.webmanifest, sw.js, sitemap.xml e as rotas do domínio. Testar instalação no aparelho real e enviar o sitemap atualizado ao Search Console caso necessário.
