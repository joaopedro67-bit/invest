type Localized = readonly [string, string];
type Market = {
  id: string;
  name: Localized;
  country: Localized;
  region: Localized;
  city: string;
  zone: string;
  currency: string;
  hours: string;
  source: string;
  description: Localized;
  companies: readonly string[];
  coordinates: readonly [number, number];
};
type Index = {
  quote?: string;
  id: string;
  name: string;
  markets: readonly string[];
  source: string;
  description: Localized;
};
const america = ["América do Norte", "North America"] as const;
const europe = ["Europa", "Europe"] as const;
const asia = ["Ásia", "Asia"] as const;
export const markets: Market[] = [
  {
    id: "taiwan",
    name: ["Bolsa de Taiwan (TWSE)", "Taiwan Stock Exchange (TWSE)"],
    country: ["Taiwan", "Taiwan"],
    region: asia,
    city: "Taipei",
    zone: "Asia/Taipei",
    currency: "TWD",
    hours: "09:00–13:30",
    source: "https://www.twse.com.tw/en/about/company/service.html",
    description: [
      "Mercado de ações de Taiwan, com destaque para empresas de semicondutores e tecnologia. A sessão principal usa negociação contínua e leilões na abertura e fechamento.",
      "Taiwan's equity market includes semiconductor and technology companies. Its main session combines continuous trading with opening and closing auctions.",
    ],
    companies: ["TSMC (2330)", "Hon Hai (2317)", "MediaTek (2454)"],
    coordinates: [121.5654, 25.033],
  },

  {
    id: "b3",
    name: ["B3 — Bolsa do Brasil", "B3 — Brazilian Stock Exchange"],
    country: ["Brasil", "Brazil"],
    region: ["América do Sul", "South America"],
    city: "São Paulo",
    zone: "America/Sao_Paulo",
    currency: "BRL",
    hours: "10:00–17:55",
    source:
      "https://b3.com.br/pt_br/noticias/b3-ajusta-horarios-de-negociacao-de-acoes-e-derivativos-acompanhando-fim-do-horario-de-verao-nos-eua.htm",
    description: [
      "A B3 concentra a negociação de ações, fundos imobiliários e outros produtos no mercado brasileiro. A grade de ações varia conforme ajustes sazonais internacionais.",
      "B3 is Brazil's market for equities, real estate funds and other securities. Its equity schedule can change with seasonal changes in international markets.",
    ],
    companies: ["Petrobras (PETR4)", "Vale (VALE3)"],
    coordinates: [-46.6333, -23.5505],
  },
  {
    id: "nyse",
    name: ["NYSE — Bolsa de Nova York", "NYSE — New York Stock Exchange"],
    country: ["Estados Unidos", "United States"],
    region: america,
    city: "New York",
    zone: "America/New_York",
    currency: "USD",
    hours: "09:30–16:00",
    source: "https://www.nyse.com/trade/hours-calendars",
    description: [
      "A NYSE combina negociação eletrônica e leilões de abertura e fechamento. Reúne empresas de diversos setores, incluindo finanças, indústria e energia.",
      "The NYSE combines electronic trading with opening and closing auctions. Its listed companies span finance, industry, energy and other sectors.",
    ],
    companies: ["Realty Income (O)", "Coca-Cola (KO)", "JPMorgan Chase (JPM)"],
    coordinates: [-74.006, 40.7128],
  },
  {
    id: "nasdaq",
    name: ["Nasdaq — Bolsa de Nova York", "Nasdaq — Stock Market"],
    country: ["Estados Unidos", "United States"],
    region: america,
    city: "New York",
    zone: "America/New_York",
    currency: "USD",
    hours: "09:30–16:00",
    source:
      "https://www.nasdaq.com/market-activity/stock-market-holiday-schedule",
    description: [
      "Mercado eletrônico americano conhecido por empresas de tecnologia, mas com listagens de diferentes setores. A sessão regular serve de referência mesmo quando existem sessões estendidas.",
      "This electronic U.S. exchange is associated with technology but lists companies across industries. Its core session remains a reference when extended sessions are available.",
    ],
    companies: ["Apple (AAPL)", "Microsoft (MSFT)", "Nvidia (NVDA)"],
    coordinates: [-74.006, 40.7128],
  },
  {
    id: "london",
    name: ["Bolsa de Londres (LSE)", "London Stock Exchange (LSE)"],
    country: ["Reino Unido", "United Kingdom"],
    region: europe,
    city: "London",
    zone: "Europe/London",
    currency: "GBP",
    hours: "08:00–16:30",
    source:
      "https://www.londonstockexchange.com/en/resources/faqs/personal-investing",
    description: [
      "Mercado britânico com listagens internacionais e empresas de energia, finanças e consumo. Os preços de ações podem ser expressos em pence.",
      "A British exchange with international listings across energy, financial services and consumer sectors. Share prices may be quoted in pence.",
    ],
    companies: ["Shell (SHEL)", "HSBC (HSBA)", "Unilever (ULVR)"],
    coordinates: [-0.1276, 51.5072],
  },
  {
    id: "frankfurt",
    name: ["Bolsa de Frankfurt (Xetra)", "Frankfurt Stock Exchange (Xetra)"],
    country: ["Alemanha", "Germany"],
    region: europe,
    city: "Frankfurt",
    zone: "Europe/Berlin",
    currency: "EUR",
    hours: "09:00–17:30",
    source:
      "https://www.cashmarket.deutsche-boerse.com/cash-en/trading/trading-calendar-and-trading-hours",
    description: [
      "Xetra é um sistema eletrônico da Bolsa de Frankfurt. A sessão principal de ações convive com serviços estendidos, e o mercado apresenta setores industriais, financeiros e tecnológicos.",
      "Xetra is an electronic trading system of the Frankfurt Stock Exchange. Core equity hours coexist with extended services, and listed sectors include industry, finance and technology.",
    ],
    companies: ["SAP (SAP)", "Siemens (SIE)", "Allianz (ALV)"],
    coordinates: [8.6821, 50.1109],
  },
  {
    id: "paris",
    name: ["Euronext Paris", "Euronext Paris"],
    country: ["França", "France"],
    region: europe,
    city: "Paris",
    zone: "Europe/Paris",
    currency: "EUR",
    hours: "09:00–17:30",
    source: "https://www.euronext.com/en/trade/trading-hours-holidays",
    description: [
      "Mercado francês integrado à infraestrutura Euronext. Ações de luxo, indústria, energia e serviços financeiros são exemplos de setores representados.",
      "France's market is integrated into Euronext infrastructure. Listed sectors include luxury goods, industry, energy and financial services.",
    ],
    companies: ["LVMH (MC)", "TotalEnergies (TTE)", "Airbus (AIR)"],
    coordinates: [2.3522, 48.8566],
  },
  {
    id: "tokyo",
    name: ["Bolsa de Tóquio (TSE)", "Tokyo Stock Exchange (TSE)"],
    country: ["Japão", "Japan"],
    region: asia,
    city: "Tokyo",
    zone: "Asia/Tokyo",
    currency: "JPY",
    hours: "09:00–11:30 / 12:30–15:30",
    source: "https://www.jpx.co.jp/english/equities/trading/domestic/01.html",
    description: [
      "Mercado japonês operado no grupo JPX, com intervalo no meio do pregão. Inclui fabricantes, empresas de tecnologia e serviços financeiros.",
      "Japan's exchange within JPX has a midday break. Listed companies include manufacturers, technology businesses and financial services.",
    ],
    companies: ["Toyota (7203)", "Sony (6758)", "Mitsubishi UFJ (8306)"],
    coordinates: [139.6917, 35.6895],
  },
  {
    id: "hong-kong",
    name: ["Bolsa de Hong Kong (HKEX)", "Hong Kong Stock Exchange (HKEX)"],
    country: ["Hong Kong, China", "Hong Kong, China"],
    region: asia,
    city: "Hong Kong",
    zone: "Asia/Hong_Kong",
    currency: "HKD",
    hours: "09:30–12:00 / 13:00–16:00",
    source:
      "https://www.hkex.com.hk/en/Services/Trading-hours-and-Severe-Weather-Arrangements/Trading-Hours/Securities-Market?sc_lang=en",
    description: [
      "Mercado de Hong Kong com conexões ao mercado continental chinês. A sessão contínua tem intervalo e é seguida de leilão de fechamento quando aplicável.",
      "Hong Kong's securities market connects with mainland China. Continuous trading has a midday interval and is followed by a closing auction where applicable.",
    ],
    companies: ["Tencent (0700)", "AIA (1299)", "HKEX (0388)"],
    coordinates: [114.1694, 22.3193],
  },
  {
    id: "shanghai",
    name: ["Bolsa de Xangai (SSE)", "Shanghai Stock Exchange (SSE)"],
    country: ["China", "China"],
    region: asia,
    city: "Shanghai",
    zone: "Asia/Shanghai",
    currency: "CNY",
    hours: "09:30–11:30 / 13:00–15:00",
    source: "https://english.sse.com.cn/start/trading/schedule/",
    description: [
      "Um dos mercados de ações da China continental. As classes A e B têm regras e acesso distintos, e a sessão inclui intervalo e leilão de fechamento.",
      "One of mainland China's equity markets. A and B share classes have different access rules, and trading includes a midday break and a closing auction.",
    ],
    companies: [
      "Kweichow Moutai (600519)",
      "ICBC (601398)",
      "PetroChina (601857)",
    ],
    coordinates: [121.4737, 31.2304],
  },
  {
    id: "toronto",
    name: ["Bolsa de Toronto (TSX)", "Toronto Stock Exchange (TSX)"],
    country: ["Canadá", "Canada"],
    region: america,
    city: "Toronto",
    zone: "America/Toronto",
    currency: "CAD",
    hours: "09:30–16:00",
    source:
      "https://www.tsx.com/en/trading/calendars-and-trading-hours/trading-hours",
    description: [
      "Mercado canadense com presença relevante de bancos, energia e mineração. O mercado TSX Venture é distinto e atende empresas em estágio diferente.",
      "Canada's exchange includes banks, energy and mining companies. TSX Venture is a separate market serving businesses at different development stages.",
    ],
    companies: [
      "Royal Bank of Canada (RY)",
      "Shopify (SHOP)",
      "Enbridge (ENB)",
    ],
    coordinates: [-79.3832, 43.6532],
  },
  {
    id: "sydney",
    name: ["Bolsa da Austrália (ASX)", "Australian Securities Exchange (ASX)"],
    country: ["Austrália", "Australia"],
    region: ["Oceania", "Oceania"],
    city: "Sydney",
    zone: "Australia/Sydney",
    currency: "AUD",
    hours: "10:00–16:00*",
    source:
      "https://www.asx.com.au/markets/market-resources/trading-hours-calendar/cash-market-trading-hours",
    description: [
      "Mercado australiano com ações de mineração, bancos e outros setores. A abertura pode ocorrer em leilões com horários ligeiramente diferentes.",
      "Australia's exchange lists mining, banks and other industries. Opening auctions can have slightly different times.",
    ],
    companies: ["BHP (BHP)", "Commonwealth Bank (CBA)", "CSL (CSL)"],
    coordinates: [151.2093, -33.8688],
  },
];
export const indices: Index[] = [
  {
    id: "taiex",
    name: "TAIEX",
    markets: ["taiwan"],
    source: "https://www.twse.com.tw/en/indices/indices/series.html",
    description: [
      "Índice de preços ponderado pelo valor de mercado das ações elegíveis da TWSE. A série de fechamento diário e a média mensal do Banco Central de Taiwan são apresentadas separadamente.",
      "A capitalization-weighted price index of eligible TWSE shares. Daily closes and the central bank's monthly averages are presented separately.",
    ],
  },
  {
    id: "formosa",
    name: "Formosa Stock Index",
    markets: ["taiwan"],
    source:
      "https://www.twse.com.tw/downloads/en/products/indices/IndexSen01.pdf",
    description: [
      "Índice de preços que reúne as ações das carteiras TAIEX e TPEX, cobrindo os mercados da TWSE e Taipei Exchange. Tem base de 10.000 pontos em dezembro de 2013.",
      "A price index combining TAIEX and TPEX constituents across the TWSE and Taipei Exchange. Its base was 10,000 points in December 2013.",
    ],
  },

  {
    id: "ibovespa",
    quote:
      "https://sistemaswebb3-listados.b3.com.br/indexStatisticsPage/daily-evolution/IBOVESPA?language=pt-br",
    name: "Ibovespa",
    markets: ["b3"],
    source:
      "https://www.b3.com.br/en_us/market-data-and-indices/indices/broad-indices/ibovespa.htm",
    description: [
      "Criado em 1968, representa uma carteira teórica de ações líquidas da B3, revista periodicamente. É um índice de retorno total em reais.",
      "Created in 1968, it represents a theoretical portfolio of liquid B3 equities, periodically reviewed. It is a total-return index in Brazilian reais.",
    ],
  },
  {
    id: "sp-500",
    quote: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/",
    name: "S&P 500",
    markets: ["nyse", "nasdaq"],
    source:
      "https://www.spglobal.com/spdji/en/methodology/article/sp-us-indices-methodology/",
    description: [
      "Referência de grandes empresas americanas, ponderada por capitalização ajustada pelo free float. Abrange diferentes setores e bolsas dos EUA.",
      "A benchmark of large U.S. companies weighted by float-adjusted market capitalization. It covers multiple sectors and U.S. exchanges.",
    ],
  },
  {
    id: "dow-jones",
    quote:
      "https://www.spglobal.com/spdji/en/indices/equity/dow-jones-industrial-average/",
    name: "Dow Jones Industrial Average",
    markets: ["nyse", "nasdaq"],
    source:
      "https://www.spglobal.com/spdji/en/research-insights/index-literacy/the-sp-500-and-the-dow/",
    description: [
      "Índice de 30 grandes companhias americanas, com origem em 1896. A ponderação pelo preço dá mais influência a ações de maior preço nominal.",
      "A 30-company U.S. benchmark dating to 1896. Price weighting gives higher-priced shares more influence.",
    ],
  },
  {
    id: "nasdaq-composite",
    quote: "https://indexes.nasdaq.com/Index/Overview/COMP",
    name: "Nasdaq Composite",
    markets: ["nasdaq"],
    source: "https://www.nasdaq.com/products/global-indexes/nasdaq-composite",
    description: [
      "Acompanha milhares de títulos elegíveis listados na Nasdaq, com forte presença de tecnologia. Usa ponderação por capitalização.",
      "Tracks thousands of eligible Nasdaq-listed securities with significant technology exposure. It uses market-cap weighting.",
    ],
  },
  {
    id: "ftse-100",
    quote: "https://www.londonstockexchange.com/en/market-data/equity?lang=en",
    name: "FTSE 100",
    markets: ["london"],
    source: "https://www.lseg.com/en/ftse-russell/indices/ftse100",
    description: [
      "Referência de 100 grandes companhias britânicas elegíveis na LSE. A exposição de receitas das empresas pode ser internacional.",
      "A benchmark of 100 eligible large UK companies listed on the LSE. Their revenues may have substantial international exposure.",
    ],
  },
  {
    id: "dax",
    quote: "https://stoxx.com/index/DAX/",
    name: "DAX",
    markets: ["frankfurt"],
    source: "https://stoxx.com/solutions/dax-de/",
    description: [
      "Referência de 40 grandes empresas elegíveis de Frankfurt. Sua versão de desempenho incorpora dividendos, o que exige cuidado na comparação com índices de preço.",
      "A benchmark of 40 eligible large Frankfurt-listed companies. Its performance version incorporates dividends, which matters when comparing with price indices.",
    ],
  },
  {
    id: "cac-40",
    name: "CAC 40",
    markets: ["paris"],
    source: "https://live.euronext.com/en/product/indices/FR0003500008-XPAR",
    description: [
      "Referência de 40 grandes ações negociadas em Paris. A composição e os pesos são revistos conforme regras do provedor.",
      "A benchmark of 40 major Paris-traded equities. Membership and weights are reviewed under provider rules.",
    ],
  },
  {
    id: "nikkei-225",
    quote: "https://indexes.nikkei.co.jp/en/nkave/archives/data",
    name: "Nikkei 225",
    markets: ["tokyo"],
    source: "https://indexes.nikkei.co.jp/en/nkave/index/profile",
    description: [
      "Índice de 225 ações japonesas do mercado Prime da TSE, ponderado pelo preço. O cálculo remonta a 1950.",
      "A price-weighted index of 225 Japanese equities from the TSE Prime Market, calculated since 1950.",
    ],
  },
  {
    id: "hang-seng",
    name: "Hang Seng Index",
    markets: ["hong-kong"],
    source: "https://www.hsi.com.hk/eng/indexes/all-indexes/hsi",
    description: [
      "Referência de ações elegíveis negociadas em Hong Kong. Reúne setores como tecnologia e serviços financeiros, com carteira revisada periodicamente.",
      "A benchmark of eligible Hong Kong-listed shares. It spans technology, financial services and other industries and has periodic reviews.",
    ],
  },
  {
    id: "shanghai-composite",
    quote:
      "https://www.csindex.com.cn/#/indices/family/detail?indexCode=000001",
    name: "SSE Composite",
    markets: ["shanghai"],
    source: "https://english.sse.com.cn/markets/indices/overview/",
    description: [
      "Índice amplo da Bolsa de Xangai. A leitura em pontos reflete movimentos da carteira de referência do mercado continental.",
      "A broad Shanghai Stock Exchange index. Its point level reflects the performance of its mainland market reference portfolio.",
    ],
  },
  {
    id: "tsx-composite",
    name: "S&P/TSX Composite",
    markets: ["toronto"],
    source:
      "https://www.spglobal.com/spdji/en/indices/equity/sp-tsx-composite-index/",
    description: [
      "Referência ampla do mercado canadense, com exposição a finanças, energia e materiais. Os pesos mudam com o mercado e rebalanceamentos.",
      "A broad Canadian equity benchmark exposed to finance, energy and materials. Weights change with market moves and rebalancing.",
    ],
  },
  {
    id: "asx-200",
    name: "S&P/ASX 200",
    markets: ["sydney"],
    source: "https://www.spglobal.com/spdji/en/indices/equity/sp-asx-200/",
    description: [
      "Referência de grandes e médias ações australianas elegíveis. A concentração setorial pode diferir de índices americanos e europeus.",
      "A benchmark of eligible Australian large- and mid-cap equities. Its sector concentration can differ from U.S. and European indices.",
    ],
  },
];
export const marketPaths = [
  "bolsas-de-valores/",
  ...markets.map((m) => "bolsas-de-valores/" + m.id + "/"),
  ...indices.map((i) => "bolsas-de-valores/indice-" + i.id + "/"),
];
export const marketEnglishPaths = [
  "en/stock-exchanges/",
  ...markets.map((m) => "en/stock-exchanges/" + m.id + "/"),
  ...indices.map((i) => "en/stock-exchanges/index-" + i.id + "/"),
];
export const checkedAt = "2026-12-23";
