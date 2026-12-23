# Central do Investidor

As rotas /investidor/ e /en/investor/ compartilham o catálogo e o componente. O catálogo inicial é curado e inclui onze ativos. Cinco páginas por idioma possuem fundamentos e são elegíveis para indexação; as demais continuam acessíveis, com noindex até haver conteúdo suficiente.

## Atualização

Execute npm run investor:update uma vez por dia antes do build. O comando requer Node, curl e Python 3. Ele consulta a SEC (Company Facts, formulários 10-K) e os arquivos anuais DFP consolidados da CVM. A saída pública é public/data/investor.json e permanece disponível quando uma consulta falhar. As páginas são geradas com a versão local do JSON.

- SEC: https://www.sec.gov/about/developer-resources
- CVM: https://dados.cvm.gov.br/
- B3: https://www.b3.com.br/pt_br/market-data-e-indices/servicos-de-dados/market-data/historico/mercado-a-vista/cotacoes-historicas/

Os preços são inseridos pelo usuário e armazenados no navegador. Não há redistribuição de cotações B3 ou de fontes americanas sem termos adequados. Dividendos publicados são séries anuais declaradas quando disponíveis na SEC, não calendário de pagamentos. O ROE usa lucro anual e patrimônio médio de duas datas anuais compatíveis. A CVM utiliza valores consolidados, convertidos de milhares de reais quando a fonte indica MIL. P/L e yield calculados localmente usam preço informado e último exercício disponível. P/VP usa patrimônio e quantidade de ações da mesma data, quando disponíveis. A base brasileira ainda não possui esses dados por ação.

Dados de favoritos e preços pessoais não são compartilhados com fontes externas.
\nAtualização vigente: seguir [ATUALIZACAO-FINANCEIRA.md](ATUALIZACAO-FINANCEIRA.md). A coleta automática anterior foi desativada.
