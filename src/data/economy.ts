type Indicator = {
  id: string;
  market: "BR" | "US";
  series: string;
  pt: string;
  en: string;
  unit: string;
  unitEn: string;
  explanation: string;
  explanationEn: string;
  tool: string;
  toolEn: string;
};
export const indicators: Indicator[] = [
  {
    id: "selic",
    market: "BR",
    series: "432",
    pt: "Meta Selic",
    en: "Brazil Selic target",
    unit: "% ao ano",
    unitEn: "% per year",
    explanation:
      "Taxa básica definida pelo Copom. Influencia as condições de crédito e aplicações no Brasil.",
    explanationEn:
      "The policy rate target set by Brazil's Copom influences borrowing and savings conditions.",
    tool: "ferramentas/juros-compostos/",
    toolEn: "en/compound-interest-calculator/",
  },
  {
    id: "cdi",
    market: "BR",
    series: "4389",
    pt: "CDI anualizado",
    en: "Brazil annualized CDI",
    unit: "% ao ano",
    unitEn: "% per year",
    explanation:
      "Referência anualizada do mercado interbancário. O rendimento de uma aplicação depende das condições contratadas.",
    explanationEn:
      "An annualized interbank benchmark. Actual investment returns depend on the contract.",
    tool: "ferramentas/calculo/cdb-lci-lca/",
    toolEn: "en/investment-calculator/",
  },
  {
    id: "ipca",
    market: "BR",
    series: "433",
    pt: "IPCA",
    en: "Brazil IPCA inflation",
    unit: "% no mês",
    unitEn: "% per month",
    explanation:
      "Mede a variação mensal dos preços ao consumidor. O acumulado de vários meses exige multiplicar os fatores de variação.",
    explanationEn:
      "Measures monthly consumer price changes. Compound monthly factors to measure cumulative inflation.",
    tool: "ferramentas/planejamento/inflacao-e-poder-de-compra/",
    toolEn: "en/inflation-calculator/",
  },
  {
    id: "inpc",
    market: "BR",
    series: "188",
    pt: "INPC",
    en: "Brazil INPC inflation",
    unit: "% no mês",
    unitEn: "% per month",
    explanation:
      "Índice de preços que acompanha o consumo de famílias de menor renda. Ajuda a interpretar mudanças no orçamento.",
    explanationEn:
      "A price index focused on lower-income households. It helps interpret changes in household budgets.",
    tool: "ferramentas/orcamento-mensal/",
    toolEn: "en/monthly-budget-calculator/",
  },
  {
    id: "igpm",
    market: "BR",
    series: "189",
    pt: "IGP-M",
    en: "Brazil IGP-M price index",
    unit: "% no mês",
    unitEn: "% per month",
    explanation:
      "Índice geral de preços com componentes de atacado, consumo e construção. Alguns contratos usam o índice para reajustes.",
    explanationEn:
      "A broad price index covering wholesale, consumer and construction prices. Some contracts reference it for adjustments.",
    tool: "ferramentas/calculo/aluguel-ou-compra/",
    toolEn: "en/rent-vs-buy-calculator/",
  },
  {
    id: "icbr-agro",
    market: "BR",
    series: "27575",
    pt: "IC-Br Agropecuária",
    en: "Brazil agricultural commodity index",
    unit: "pontos",
    unitEn: "index points",
    explanation:
      "Índice agregado de commodities agrícolas. Seus pontos não representam o preço de um produto individual.",
    explanationEn:
      "An aggregate agricultural commodity index. Its points do not represent the price of an individual product.",
    tool: "ferramentas/calculo/custo-producao-unitario/",
    toolEn: "en/unit-production-cost-calculator/",
  },
  {
    id: "fed-funds",
    market: "US",
    series: "FEDFUNDS",
    pt: "Taxa efetiva dos Fed Funds",
    en: "Effective Federal Funds Rate",
    unit: "% ao ano",
    unitEn: "% per year",
    explanation:
      "Média mensal da taxa efetiva do mercado federal funds, publicada pelo Federal Reserve. É diferente da faixa-meta do FOMC.",
    explanationEn:
      "Monthly average of the effective federal funds rate, published by the Federal Reserve. It differs from the FOMC target range.",
    tool: "ferramentas/juros-compostos/",
    toolEn: "en/compound-interest-calculator/",
  },
  {
    id: "us-cpi",
    market: "US",
    series: "CPIAUCSL",
    pt: "Índice de preços ao consumidor dos EUA",
    en: "U.S. Consumer Price Index",
    unit: "índice (1982–84 = 100)",
    unitEn: "index (1982–84 = 100)",
    explanation:
      "Índice CPI-U ajustado sazonalmente. Para calcular a variação entre períodos, divida um nível pelo outro e subtraia um.",
    explanationEn:
      "Seasonally adjusted CPI-U index. To calculate price changes, divide one index level by another and subtract one.",
    tool: "ferramentas/planejamento/inflacao-e-poder-de-compra/",
    toolEn: "en/inflation-calculator/",
  },
  {
    id: "us-unemployment",
    market: "US",
    series: "UNRATE",
    pt: "Desemprego nos EUA",
    en: "U.S. Unemployment Rate",
    unit: "%",
    unitEn: "%",
    explanation:
      "Percentual da força de trabalho desempregada, com ajuste sazonal, publicado pelo BLS.",
    explanationEn:
      "Seasonally adjusted share of the labor force that is unemployed, published by the BLS.",
    tool: "ferramentas/reserva-de-emergencia/",
    toolEn: "en/emergency-fund-calculator/",
  },
];

export const indicatorSource = (item: Indicator) =>
  item.market === "BR"
    ? "https://www3.bcb.gov.br/sgspub/consultarvalores/consultarSeries.do?method=consultarSeries&series=" +
      item.series
    : "https://fred.stlouisfed.org/series/" + item.series;
export const economyPaths = indicators.map(
  ({ id }) => "indicadores/" + id + "/",
);
export const economyEnglishPaths = indicators.map(
  ({ id }) => "en/indicators/" + id + "/",
);
