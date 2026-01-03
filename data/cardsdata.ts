// -------------------- Types --------------------
interface Card {
  smallTitle: string;
  mainTitle: string;
  text: string;
  image: string;
  link: string;
}

interface Section {
  title: string;
  exploreLink: string;
  cards: Card[];
}

// -------------------- Data --------------------
export const sections: Section[] = [
  {
    title: "Commodities",
    exploreLink: "/commodities",
    cards: [
      {
        smallTitle: "Precious Metal",
        mainTitle: "Gold",
        text: "Spot prices, ETF flows and safe-haven demand analysis.",
        image: "/images/slide13.jpg",
        link: "/commodities/gold",
      },
      {
        smallTitle: "Energy",
        mainTitle: "Energy Complex",
        text: "Oil, natural gas and transition fuel trends and inventories.",
        image: "/images/slide14.jpg",
        link: "/commodities/energyComplex",
      },
      {
        smallTitle: "Industrial",
        mainTitle: "Metals",
        text: "Base & industrial metals: supply-demand, inventories and prices.",
        image: "/images/slide15.jpg",
        link: "/commodities/metalsAgriculture",
      },
      {
        smallTitle: "Agri",
        mainTitle: "Agriculture",
        text: "Grains, softs and livestock market conditions and forecasts.",
        image: "/images/slide16.jpg",
        link: "/commodities/metalsAgriculture",
      },
    ],
  },
  {
    title: "Countries",
    exploreLink: "/countries",
    cards: [
      {
        smallTitle: "Countries",
        mainTitle: "G20 Nations",
        text: "Track economic and market data from the world's largest economies.",
        image: "/images/slide1.jpg",
        link: "/g20",
      },
      {
        smallTitle: "Europe",
        mainTitle: "Europe Outlook",
        text: "Regional GDP, inflation, and market sentiment across European economies.",
        image: "/images/slide2.jpg",
        link: "/europe",
      },
      {
        smallTitle: "Asia",
        mainTitle: "Asia-Pacific Growth",
        text: "Insights on high-growth APAC economies, trade flows and investment trends.",
        image: "/images/slide3.jpg",
        link: "/asia",
      },
      {
        smallTitle: "Global",
        mainTitle: "Country Comparison",
        text: "Compare key macro and market metrics across all covered countries.",
        image: "/images/slide4.jpg",
        link: "/viewAll",
      },
    ],
  },
  {
    title: "Indicators",
    exploreLink: "/indicators",
    cards: [
      {
        smallTitle: "Indicators",
        mainTitle: "GDP Growth Rates",
        text: "Quarterly and annual GDP performance, per-country and aggregated views.",
        image: "/images/slide5.jpg",
        link: "/indicators/gdpGrowthRates",
      },
      {
        smallTitle: "Indicators",
        mainTitle: "Inflation (CPI / PPI)",
        text: "Consumer & producer price movements and breakdown by sector.",
        image: "/images/slide6.jpg",
        link: "/indicators/inflationRates",
      },
      {
        smallTitle: "Indicators",
        mainTitle: "Unemployment Data",
        text: "Labor market stats: unemployment rates, participation and sectoral trends.",
        image: "/images/slide7.jpg",
        link: "/indicators/unemploymentRates",
      },
      {
        smallTitle: "Indicators",
        mainTitle: "Manufacturing PMI",
        text: "Purchasing Managers' Index data and sectoral activity signals.",
        image: "/images/slide8.jpg",
        link: "/indicators/manufacturingPMI",
      },
      {
        smallTitle: "Indicators",
        mainTitle: "Central Bank Policy Rates",
        text: "Overview of central bank interest rates and monetary policies.",
        image: "/images/slide9.jpg",
        link: "/indicators/centralBankPolicyRates",
      },
    ],
  },
  {
    title: "Market Performance",
    exploreLink: "/marketsPerformance",
    cards: [
      {
        smallTitle: "Markets",
        mainTitle: "Equity Markets",
        text: "Major equity indices, sector performance and valuation indicators.",
        image: "/images/slide10.jpg",
        link: "/marketsPerformance/equityMarkets",
      },
      {
        smallTitle: "Markets",
        mainTitle: "Fixed Income",
        text: "Yield curves, spreads and sovereign vs corporate comparisons.",
        image: "/images/slide11.jpg",
        link: "/marketsPerformance/fixedIncomeMarkets",
      },
      {
        smallTitle: "Asset Class",
        mainTitle: "Hybrid Asset Class",
        text: "Performance of blended strategies and multi-asset benchmarks.",
        image: "/images/slide12.jpg",
        link: "/marketsPerformance/hybridAssetClasses",
      },
      {
        smallTitle: "Indices",
        mainTitle: "Global Market Index",
        text: "Composite index tracking global market breadth and trend signals.",
        image: "/images/slide12.jpg",
        link: "/marketsPerformance/globalMarketIndex",
      },
    ],
  },
  {
    title: "Analytics & Forecast",
    exploreLink: "/analyticsForecast",
    cards: [
      {
        smallTitle: "Risk",
        mainTitle: "Country Risk & Sovereign Analysis",
        text: "Assess sovereign credit, external vulnerabilities and political risk.",
        image: "/images/slide17.jpg",
        link: "/analyticsForecast/countryRiskAndSovereignAnalysis",
      },
      {
        smallTitle: "Forecast",
        mainTitle: "Emerging Market Forecasts",
        text: "Projections, sensitivity analysis and external shock scenarios.",
        image: "/images/slide18.jpg",
        link: "/analyticsForecast/emergingMarketAnalysis",
      },
      {
        smallTitle: "Alt Data",
        mainTitle: "Sentiment & Alternative Data",
        text: "Media, social and alternative signals used in predictive models.",
        image: "/images/slide19.jpg",
        link: "/analyticsForecast/alternativeDataAndSentimentAnalysis",
      },
      {
        smallTitle: "Portfolio",
        mainTitle: "Portfolio Risk Management",
        text: "Stress tests, scenario modeling and VaR analytics for portfolios.",
        image: "/images/slide20.jpg",
        link: "/analyticsForecast/portfolioConstructionAndRiskManagement",
      },
    ],
  },
  {
    title: "Aladdin AI",
    exploreLink: "/aladdinAI",
    cards: [
      {
        smallTitle: "AI Engine",
        mainTitle: "Introduction about the model",
        text: "Overview of Aladdin AI's architecture, data inputs and use cases.",
        image: "/images/slide21.jpg",
        link: "/aladdinAI/introductionAboutTheModel",
      },
      {
        smallTitle: "Interact",
        mainTitle: "Wish to Know",
        text: "Query the AI for tailored insights, scenario answers and data summaries.",
        image: "/images/slide22.jpg",
        link: "/aladdinAI/wishToKnow",
      },
      {
        smallTitle: "Portfolio",
        mainTitle: "Create Portfolio",
        text: "AI-driven portfolio builder with optimization and backtesting features.",
        image: "/images/slide23.jpg",
        link: "/aladdinAI/createPortfolio",
      },
      {
        smallTitle: "Alerts",
        mainTitle: "Smart Investment Alerts",
        text: "Customizable alerts for market moves, risk thresholds and alpha opportunities.",
        image: "/images/slide24.jpg",
        link: "/aladdinAI/smartInvestmentAlerts",
      },
    ],
  },
];
