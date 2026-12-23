export const assets = [
  {
    ticker: "PETR4",
    name: "Petrobras",
    market: "BR",
    category: "stock",
    sector: ["Energia", "Energy"],
    source: "https://www.investidorpetrobras.com.br/",
    description: [
      "Petróleo, gás e energia; exposição ao preço de commodities e ao risco operacional.",
      "Oil, gas and energy; exposure to commodity prices and operational risk.",
    ],
  },
  {
    ticker: "VALE3",
    name: "Vale",
    market: "BR",
    category: "stock",
    sector: ["Mineração", "Mining"],
    source: "https://vale.com/investidores",
    description: [
      "Mineração; resultados sensíveis à demanda global e aos preços do minério.",
      "Mining; results are sensitive to global demand and ore prices.",
    ],
  },
  {
    ticker: "HGLG11",
    name: "Pátria Log",
    market: "BR",
    category: "fii",
    sector: ["Logística", "Logistics"],
    source: "https://dados.cvm.gov.br/",
    description: [
      "Fundo imobiliário de logística; exposição a vacância e contratos de locação.",
      "Logistics real estate fund; exposure to vacancy and lease contracts.",
    ],
  },
  {
    ticker: "KNRI11",
    name: "Kinea Renda Imobiliária",
    market: "BR",
    category: "fii",
    sector: ["Imóveis", "Real estate"],
    source: "https://www.kinea.com.br/",
    description: [
      "Fundo imobiliário de imóveis comerciais e logísticos; risco de vacância e concentração.",
      "Commercial and logistics real estate fund; vacancy and concentration risk.",
    ],
  },
  {
    ticker: "BOVA11",
    name: "iShares Ibovespa",
    market: "BR",
    category: "etf",
    sector: ["Índices", "Index funds"],
    source: "https://www.blackrock.com/br",
    description: [
      "ETF que busca acompanhar o Ibovespa; sujeito a oscilações do mercado brasileiro.",
      "ETF tracking the Ibovespa; exposed to Brazilian equity volatility.",
    ],
  },
  {
    ticker: "IVVB11",
    name: "iShares S&P 500",
    market: "BR",
    category: "etf",
    sector: ["Índices", "Index funds"],
    source: "https://www.blackrock.com/br",
    description: [
      "ETF com exposição ao S&P 500 e ao câmbio.",
      "ETF with exposure to the S&P 500 and currency fluctuations.",
    ],
  },
  {
    ticker: "AAPL",
    name: "Apple",
    market: "US",
    category: "stock",
    sector: ["Tecnologia", "Technology"],
    source: "https://www.sec.gov/edgar/browse/?CIK=320193",
    cik: 320193,
    description: [
      "Tecnologia de consumo; risco competitivo e de cadeia de suprimentos.",
      "Consumer technology; competitive and supply-chain risk.",
    ],
  },
  {
    ticker: "MSFT",
    name: "Microsoft",
    market: "US",
    category: "stock",
    sector: ["Tecnologia", "Technology"],
    source: "https://www.sec.gov/edgar/browse/?CIK=789019",
    cik: 789019,
    description: [
      "Software e nuvem; exposição a concorrência e investimentos em infraestrutura.",
      "Software and cloud computing; competition and infrastructure investment risk.",
    ],
  },
  {
    ticker: "O",
    name: "Realty Income",
    market: "US",
    category: "reit",
    sector: ["Imóveis", "Real estate"],
    source: "https://www.sec.gov/edgar/browse/?CIK=726728",
    cik: 726728,
    description: [
      "REIT de imóveis comerciais; risco de locatários e juros.",
      "Commercial property REIT; tenant and interest-rate risk.",
    ],
  },
  {
    ticker: "SPY",
    name: "SPDR S&P 500 ETF Trust",
    market: "US",
    category: "etf",
    sector: ["Índices", "Index funds"],
    source: "https://www.ssga.com/us/en/intermediary/etfs",
    description: [
      "ETF que acompanha o S&P 500; exposição a ações de grande capitalização.",
      "ETF tracking the S&P 500; exposure to large-cap equities.",
    ],
  },
  {
    ticker: "VOO",
    name: "Vanguard S&P 500 ETF",
    market: "US",
    category: "etf",
    sector: ["Índices", "Index funds"],
    source:
      "https://investor.vanguard.com/investment-products/etfs/profile/voo",
    description: [
      "ETF de ações americanas de grande capitalização; sujeito a perdas de mercado.",
      "Large-cap U.S. equity ETF; subject to market losses.",
    ],
  },
] as const;
export type Asset = (typeof assets)[number];
export const investorPaths = [
  "investidor/",
  ...assets.map((a) => "investidor/" + a.ticker.toLowerCase() + "/"),
];
export const investorEnglishPaths = [
  "en/investor/",
  ...assets.map((a) => "en/investor/" + a.ticker.toLowerCase() + "/"),
];
