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
## Séries com autorização confirmada — Taiwan (23/12/2026)

- TAIEX, fechamentos diários: Financial Supervisory Commission, Securities and Futures Bureau, conjunto 11755, https://data.gov.tw/en/datasets/11755. Arquivo CSV publicado no catálogo: https://www.twse.com.tw/indicesReport/MI_5MINS_HIST?response=open_data. O arquivo contém as observações do mês corrente, com data no calendário da República da China; a conversão para ISO acrescenta 1911 ao ano. Utilizar exclusivamente a coluna de fechamento.
- Formosa Stock Index, versão de preço, conjunto 11669, https://data.gov.tw/en/datasets/11669. CSV publicado: https://www.twse.com.tw/indicesReport/FRMSA?response=open_data. Utilizar a coluna de índice de preços, mantendo o índice de retorno total distinto. Metodologia: https://www.twse.com.tw/downloads/en/products/indices/IndexSen01.pdf.
- TAIEX, médias mensais: Central Bank of the Republic of China (Taiwan), conjunto 10804, https://data.gov.tw/en/datasets/10804. CSV mensal disponibilizado pelo próprio banco central. A coluna de índice ponderado representa a média do mês, separada dos fechamentos diários, com data ISO no primeiro dia do mês apenas como referência de período.
- Os três conjuntos declaram a Open Government Data License, version 1.0, cujo texto permite republicação inclusive para fins comerciais com atribuição: https://data.gov.tw/license. Conservar a indicação institucional, o título do conjunto, o ano, a URL e a licença junto dos números. Os dados ficam em public/data/world-markets.json; a série mensal usa a propriedade monthly e nunca é usada para calcular variação de fechamento.
- Os downloads foram feitos uma única vez pelos links CSV do catálogo, sem API. O conjunto 11391 de TPEx retornou HTTP 403 e não foi importado. Os 12 índices anteriores continuam sem séries com autorização comercial comprovada. S&P/Dow requerem aprovação prévia, https://fred.stlouisfed.org/series/sp500 e https://fred.stlouisfed.org/series/DJIA. B3 restringe publicação comercial de dados da página pública, https://www.b3.com.br/pt_br/termos-de-uso-e-protecao-de-dados/termos-de-uso/.

## Revisão diária pelo Codex — 23/12/2026

A pedido do titular, conferir o último pregão encerrado no fuso local e verificar as fontes acima. Sem APIs. Para séries anuais, conferir se saiu um ano completo novo, sem preencher anos em curso ou transformar estatísticas em cotações diárias.

Em public/data/market-year-end.json conservar apenas linhas End of YYYY da Tabela 6 do Bureau of Labor Funds, Taiwan (SFB/NDC), publicada sob https://www.blf.gov.tw/86195/86332/86336/90068/post e catálogo https://data.gov.tw/en/datasets/130491. PDF no campo source. Colunas após período: 3 Nasdaq Composite, 4 DJIA, 5 Nikkei 225, 8 FTSE 100, 9 Shanghai Composite, 10 Hang Seng. Conferir a identificação e a ordem em cada edição. Pontos inteiros publicados, 31/12 identifica o período, sem supor pregão nessa data. Omitir traços, preservar originais, registrar URL e data de consulta e conferir transcrição contra a tabela. Manter créditos, licença e variação aproximada entre anos adjacentes. A licença desta tabela não autoriza copiar outros feeds.

Para Ibovespa, S&P 500, DAX, CAC 40, S&P/TSX Composite e S&P/ASX 200 manter consulta externa em src/data/world-markets.ts (quote ou source). Conferir termos B3, https://www.spglobal.com/spdji/en/about-us/data-index-licensing/, https://live.euronext.com/en/products/indices/data-use e STOXX antes de qualquer importação. FRED não concede licença geral para séries de terceiros. Sem permissão comprovada, não alterar os arquivos nem a data de revisão. Seguir validação e publicação dos passos 4–6 acima. Conferir /bolsas-de-valores/ e /en/stock-exchanges/ após deploy.

23/12/2026 — A propriedade monthEnd do mesmo JSON usa a Tabela 6 acima, linhas End of [mês], mesmas colunas, período YYYY-MM-01 apenas para representar o mês. Catálogo mensal https://data.gov.tw/en/datasets/31899. Confirmar a linha de dezembro com a anual. Não interpolar nem converter em série diária. Conferir direitos específicos antes de copiar dados de https://fred.stlouisfed.org/series/SP500 ou https://fred.stlouisfed.org/series/NASDAQCOM/. Não há licença diária comercial confirmada para estes índices.

Identificação textual em src/data/market-labels.json. Somente trocar por imagem local com licença de marca compatível documentada. O guia de parceiros da B3 e os kits de imprensa não comprovam autorização geral para o diretório. Consultar também https://www.tmx.com/en/terms-of-use e https://www.asx.com.au/legals/terms-of-use.
