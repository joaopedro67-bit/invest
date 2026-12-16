# Memória oficial

## Diretrizes do proprietário

- Destacar em verde os ícones selecionados, preservando o contraste no modo de leitura.

- Usar ícones discretos no estilo do menu em todo o site, sem sobrecarregar a leitura.

- O “e” de Simula e Poupa deve seguir a mesma tipografia e peso de Simula. Manter ícones na navegação e busca geral visível.

- O nome atual é **Simula e Poupa**, o contato é `simulaepoupa@gmail.com` e o domínio público verificado é `simulaepoupa.com`. Identificadores anteriores de autoria e armazenamento são mantidos para compatibilidade.
- A revisão aparece ao público como **Equipe editorial do Simula e Poupa**.
- O domínio próprio está cadastrado no AdSense. O identificador público de editor está configurado para o build de produção.
- Produto brasileiro em português do Brasil, voltado a educação financeira, investimentos, organização das finanças e simulações educativas.
- Priorizar custo inicial zero, experiência móvel, acessibilidade, desempenho, SEO, precisão e manutenção simples. Evitar infraestrutura paga, backend complexo, banco remoto e autenticação na fundação.
- Adotar GitHub para versionamento e planejar GitHub Pages sob o endereço padrão real da conta e do repositório. Usar GitHub Actions na infraestrutura posterior, conforme a configuração aprovada.
- Pedir autorização expressa para avançar de etapa. Qualquer mudança em decisão aprovada exige justificativa e autorização.
- Publicar o site somente mediante pedido expresso do proprietário. As alterações podem ser preparadas e testadas entre publicações.
- Priorizar calculadoras e simuladores com busca instantânea. O proprietário retirou a Bolsa em 14/12/2026. Manter o conversor PTAX separado e ferramentas rurais sem afiliado financeiro.
- Trabalhar com marca e conteúdo próprios. Preservar a logo oficial em `Logo/` e obter autorização antes de alterá-la. Identidade completa é uma etapa independente.
- Usar dados reais com fonte e data, rotular exemplos ilustrativos e exigir revisão humana. Cálculos e conversões devem manter entradas no navegador.
- Os cenários educativos de criação animal usam referências técnicas editáveis. Identifique a unidade, o período e a base de peso de cada estimativa ao revisar os perfis.
- Manter o contexto duradouro no repositório. Excluir credenciais e dados pessoais sensíveis de toda a memória.

## Estados a usar

| Estado | Significado |
| --- | --- |
| Aprovado | Diretriz ou escolha autorizada explicitamente pelo proprietário. |
| Registrado | Fato observado ou ação operacional realizada dentro da etapa autorizada. |
| Proposta | Recomendação que aguarda decisão do proprietário. |
| Hipótese | Suposição a validar por pesquisa, protótipo ou teste. |
| Pendência | Informação, entrega ou decisão ainda em aberto. |

Na etapa 0.2, o proprietário aprovou Astro estático, TypeScript, Markdown em coleções com esquema, CSS sem framework e JavaScript pontual. Também aprovou o roadmap das fases 0 a 11, a meta WCAG 2.2 AA e a fase 1 limitada à estrutura local, ao CI e à preparação do GitHub Pages. Consulte o [registro de decisões](DECISIONS.md).

A infraestrutura local fixa o ambiente em `.nvmrc` e `package.json`. As dependências estão travadas em `package-lock.json`. O comando `npm run verify` reúne as verificações de formatação, lint, tipos, build e artefato. Veja os comandos no [README](README.md).

O CI verifica a raiz e um subdiretório simulado. O repositório aprovado é [joaopedro67-bit/invest](https://github.com/joaopedro67-bit/invest), público, com branch padrão `main`. A [página técnica](https://joaopedro67-bit.github.io/invest/) usa HTTPS e `noindex`. A publicação usa workflow manual, com origem e caminho base lidos do GitHub Pages. Veja [DEPLOYMENT.md](docs/DEPLOYMENT.md).

O proprietário autorizou a criação de um logotipo e aprovou a marca v1 em azul-marinho e verde-petróleo como base oficial na etapa 2.1. O original gerado está preservado em [Logo/](Logo/README.md).

A etapa 2.2 consolidou os [tokens e componentes](docs/DESIGN-SYSTEM.md). A galeria roda em `/design-system/componentes/` no servidor de desenvolvimento. Os valores da galeria são ilustrativos.

A etapa 3.1 organizou a página inicial em torno dos objetivos de organizar as finanças, sair das dívidas, montar uma reserva e começar a investir. `/objetivos/` é a rota compartilhada para os primeiros passos. [Produto](docs/PRODUCT.md) · [UX](docs/UX.md).

A etapa 3.2 adotou a PTAX de venda de fechamento para dólar e euro, com atribuição ao Banco Central e ODbL 1.0. Os valores digitados no conversor ficam na página. BTC/BRL permanece no backlog até a validação de uma fonte. [Modelo](docs/DATA-MODEL.md#cotações) · [Privacidade](docs/PRIVACY.md#requisições-do-widget).

A etapa 4.1 implementou três coleções Markdown. Use o nome do arquivo como ID estável e `getPublicEditorialEntries()` nas consultas públicas e no futuro sitemap. As entradas passam pelo esquema e pela checagem de referências no build. [Modelo editorial](docs/DATA-MODEL.md#artigos-guias-e-trilhas).

A etapa 4.2 adicionou páginas de leitura e listagens por tipo. O proprietário confirmou a revisão do piloto de orçamento, que está aprovado para uso editorial no InvestProfit. A prévia de desenvolvimento exibe os textos com autoria e revisão. A publicação segue o fluxo manual e autorizado. [Piloto de orçamento](docs/CONTENT-STRATEGY.md#piloto-de-orçamento).

A etapa 5.1 iniciou a taxonomia em Planejamento financeiro → Orçamento pessoal e adicionou quatro verbetes relacionados ao guia. Categorias com conteúdo visível aparecem na home. Os termos foram aprovados na etapa 8.1 e a publicação segue o fluxo autorizado. [Taxonomia e glossário](docs/DATA-MODEL.md#taxonomia).

A etapa 5.2 adicionou a busca em `/busca/` com índice de metadados incorporado ao HTML, normalização de acentos e filtros locais. O Pagefind permanece como alternativa para texto integral quando o catálogo justificar. [Arquitetura da busca](docs/ARCHITECTURE.md#busca-estática).

A etapa 6.1 adicionou a calculadora de juros compostos. O proprietário escolheu oferecer aportes no início ou no fim do mês. O cálculo usa a taxa efetiva mensal equivalente, e os dados digitados ficam no navegador. [Metodologia](docs/DATA-MODEL.md#juros-compostos).

Na etapa 6.2, o proprietário escolheu a calculadora de meta financeira por prazo e aporte. A ferramenta considera o valor já guardado e calcula o aporte mínimo ou o prazo em meses com aportes constantes. [Metodologia](docs/DATA-MODEL.md#meta-financeira).

Na etapa 7.1, o proprietário aprovou a política de favoritos locais. A lista registra apenas identificadores de conteúdo e ferramenta após ação explícita. O perfil do navegador mantém a lista, com remoção individual ou geral em `/favoritos/`. [Política de favoritos locais](docs/PRIVACY.md#política-de-favoritos-locais).

Na etapa 7.2, o proprietário autorizou o histórico opcional. A implementação cobre juros compostos e meta financeira, com 20 registros por ferramenta e expiração em 30 dias. O histórico guarda parâmetros e metadados locais, recalcula o resultado e tem exclusão individual e geral por ferramenta. [Política do histórico](docs/PRIVACY.md#histórico-local-de-simulações).

Na etapa 8.1, o proprietário confirmou `joaopedro67-bit` como revisor humano dos novos conteúdos e aprovou o guia de despesas anuais e os quatro verbetes em 12/12/2026. A autoria do InvestProfit com redação do Codex e os pareceres por versão são registrados separadamente. [Fila editorial](docs/CONTENT-STRATEGY.md#fila-de-revisão-da-etapa-81).

Na etapa 8.2, a curadoria priorizou reserva de emergência. O guia e o verbete integram Planejamento financeiro e foram aprovados por `joaopedro67-bit` em 13/12/2026. A manutenção editorial prevê conferência na primeira semana após publicação autorizada, revisão em seis meses e revisão antecipada diante de mudanças ou erros. [Expansão e calendário](docs/CONTENT-STRATEGY.md#expansão-e-calendário-da-etapa-82).

Na etapa 9.1, `PAGES_INDEXABLE=true` foi definido como opção de build de produção com origem HTTPS para ensaio de indexação. O workflow atual do Pages preserva `noindex`. O sitemap usa o catálogo publicado e o `robots.txt` é gerado somente para destino indexável na raiz. No GitHub Pages sob `/invest/`, usar uma propriedade de prefixo no Search Console. [Auditoria e procedimento](docs/SEO.md).

Em 13/12/2026, o proprietário autorizou a publicação indexável do catálogo inicial, publicada no commit `7312a95`. A propriedade de prefixo foi verificada na conta Google escolhida pelo proprietário. O arquivo oficial de verificação permanece no artefato. O workflow manual oferece uma opção explícita para manter as rotas públicas indexáveis em futuras publicações autorizadas. [Procedimento de publicação](docs/DEPLOYMENT.md) · [Resultados no Search Console](docs/SEO.md#publicação-e-search-console-em-13122026).

Na etapa 9.2, a linha de base adotou três execuções de Lighthouse móvel por rota. As medições públicas e locais são registradas separadamente. [Desempenho](docs/PERFORMANCE.md).

Os orçamentos móveis aprovados são 100.000 bytes para a home, 35.000 para o guia e 45.000 para a calculadora de meta. A versão indexável publicada no commit `5a8a650` passou nos três limites. [Medição após a publicação](docs/PERFORMANCE.md#medição-após-a-publicação).

Na etapa 10.1, a auditoria encontrou e corrigiu dois erros de precisão em juros compostos. O relatório registra a conferência independente e o recorte de aritmética racional. [Auditoria de qualidade](docs/QUALITY-AUDIT.md).

A etapa 10.2 usa testes automatizados, teclado e inspeção da árvore de acessibilidade como evidências separadas. O relatório identifica os testes com leitor de tela e aparelho físico que ainda faltam. [Acessibilidade](docs/ACCESSIBILITY.md).

- Em 15/12/2026 o proprietário solicitou catálogo ampliado, PWA e exportações locais. Não usar estatísticas inventadas, ativar publicidade ou publicar sem autorização.
