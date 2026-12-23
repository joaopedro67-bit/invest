# Atualização de dados econômicos e financeiros

A atualização é manual, sob solicitação expressa do proprietário, pelo Codex. Não usar APIs financeiras, automações de coleta, scraping, chaves, serviços pagos ou painel administrativo. O build e os navegadores usam arquivos locais.

## Fontes e arquivos

- Indicadores brasileiros Selic (SGS 432), CDI (4389), IPCA (433), INPC (188), IGP-M (189) e IC-Br Agro (27575): consultar a interface oficial do Banco Central em https://www3.bcb.gov.br/sgspub/ e confirmar os termos de redistribuição da fonte original, particularmente FGV e IBGE. Arquivo public/data/economy.json.
- Fed funds: Federal Reserve https://www.federalreserve.gov/monetarypolicy/openmarket.htm, série FEDFUNDS; CPI-U (CPIAUCSL) e desemprego (UNRATE): Bureau of Labor Statistics https://www.bls.gov/. FRED pode servir como referência humana, observadas suas regras e classificação de direitos. Arquivo public/data/economy.json.
- PTAX USD/EUR: consultar boletins diários de fechamento do BCB em https://www.bcb.gov.br/estabilidadefinanceira/historicocotacoes e a licença ODbL 1.0 indicada no catálogo de dados. Arquivo src/data/ptax-snapshot.json. Guardar taxa de venda, data/hora do boletim, comparação com fechamento anterior e data de consulta.
- Petrobras e Vale: demonstrações consolidadas CVM https://dados.cvm.gov.br/; Apple, Microsoft e Realty Income: demonstrativos oficiais SEC https://www.sec.gov/edgar/search/. Consultar os documentos Anual/10-K e os campos numéricos públicos. Arquivo public/data/investor.json. Manter períodos, moedas, fonte, data e escala; não usar API.
- Índices mundiais: fontes metodológicas e operadores em src/data/world-markets.ts. A fonte de metodologia permite pesquisar características; não equivale a licença de redistribuição de cotações. As séries em public/data/world-markets.json permanecem vazias até confirmar autorização expressa, inclusive comercial, para cada série. Para B3 consultar seus termos de market data; para S&P, FTSE, Nasdaq, Nikkei, STOXX, Hang Seng e demais, consultar o titular dos direitos. FRED não concede direitos sobre dados de terceiros: https://fred.stlouisfed.org/legal/.
- Horários, bolsas e identificação de índices: fontes públicas oficiais declaradas em src/data/world-markets.ts. Verificar calendários, feriados, sessões estendidas e horário de verão quando requisitado. A data de revisão editorial deve corresponder à consulta efetiva.

## Procedimento

1. Pesquisar o dado em página oficial ou arquivo aberto disponibilizado para download manual. Confirmar licença, atribuição, unidade, período e moeda antes de copiar qualquer dado.
2. Registrar fonte, data do acesso e licença; copiar somente observações autorizadas. Proteger os últimos dados válidos se a fonte estiver indisponível.
3. Para índices com autorização comprovada, usar objeto por id com source (URL), license (nome e condições da licença), checkedAt (data ISO) e rows (pares [data ISO, fechamento]). Manter separadas versões de retorno total, preço e moedas. Nenhum valor pode ser inventado.
4. Validar datas reais, ordem crescente, ausência de duplicatas, valores numéricos, períodos comparáveis e consistência de unidade. Acrescentar novos registros sem apagar históricos válidos; documentar correções e a fonte revisada.
5. Executar npm run financial:validate e npm run verify. Revisar gráfico, mensagem de indisponibilidade, sitemap e visual mobile nos dois idiomas. A atualização não representa promessa de preço atual.
6. Registrar no STATUS e CHANGELOG. Publicar somente com autorização do proprietário após testes; confirmar destino main/origin, enviar commit delimitado, acompanhar CI/deploy e conferir produção.

Não publicar valores de cotações protegidas sem autorização. Quando inexistente, deixar a série indisponível e apresentar a fonte oficial para consulta.
