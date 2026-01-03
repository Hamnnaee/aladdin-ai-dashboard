export type MenuItem = {
  label: string;
  href: string;
};

export const headerMenu: MenuItem[] = [
  // Main countries & overview pages
  { label: "G20", href: "/g20" },
  { label: "Europe", href: "/europe" },
  { label: "Asia", href: "/asia" },
  { label: "View All", href: "/viewAll" },

  // Indicators submenu
  { label: "GDP Growth Rates", href: "/indicators/gdpGrowthRates" },
  { label: "Inflation Rates", href: "/indicators/inflationRates" },
  { label: "Unemployment Rates", href: "/indicators/unemploymentRates" },
  { label: "Manufacturing PMI", href: "/indicators/manufacturingPMI" },
  { label: "Central Bank Policy Rates", href: "/indicators/centralBankPolicyRates" },

  // Markets Performance submenu
  { label: "Equity Markets", href: "/marketsPerformance/equityMarkets" },
  { label: "Fixed Income Markets", href: "/marketsPerformance/fixedIncomeMarkets" },
  { label: "Hybrid Asset Class", href: "/marketsPerformance/hybridAssetClasses" },

  // Commodities submenu
  { label: "Gold", href: "/commodities/gold" },
  { label: "Energy Complex", href: "/commodities/energyComplex" },
  { label: "Metals / Agriculture", href: "/commodities/metalsAgriculture" },

  // Analytics / Forecast submenu
  { label: "Country Risk & Sovereign Analysis", href: "/analyticsForecast/countryRiskAndSovereignAnalysis" },
  { label: "Emerging Market Analysis", href: "/analyticsForecast/emergingMarketAnalysis" },
  { label: "Alternative Data & Sentiment Analysis", href: "/analyticsForecast/alternativeDataAndSentimentAnalysis" },
  { label: "Portfolio Construction & Risk Management", href: "/analyticsForecast/portfolioConstructionAndRiskManagement" },

  // Aladdin AI submenu
  { label: "Introduction about the model", href: "/aladdinAI/introductionAboutTheModel" },
  { label: "Wish to Know", href: "/aladdinAI/wishToKnow" },
  { label: "Create Portfolio", href: "/aladdinAI/createPortfolio" },
];
