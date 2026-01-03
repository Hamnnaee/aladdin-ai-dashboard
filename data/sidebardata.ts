// sidebarData.ts

export interface SubMenuItem {
  title: string;
  slug: string;
}

export interface MenuItem {
  title: string;
  slug: string;
  subMenu?: SubMenuItem[];
}

export const menuItems: MenuItem[] = [
  { title: "Countries", slug: "countries" },
  {
    title: "Indicators",
    slug: "indicators",
    subMenu: [
      { title: "GDP Growth Rates", slug: "gdpGrowthRates" },
      { title: "Inflation Rates", slug: "inflationRates" },
      { title: "Unemployment Rates", slug: "unemploymentRates" },
      { title: "Manufacturing PMI", slug: "manufacturingPMI" },
      { title: "Central Bank Policy Rates", slug: "centralBankPolicyRates" },
    ],
  },
  {
    title: "Markets Performance",
    slug: "marketsPerformance",
    subMenu: [
      { title: "Equity Markets", slug: "equityMarkets" },
      { title: "Fixed Income Markets", slug: "fixedIncomeMarkets" },
      { title: "Hybrid Asset Classes", slug: "hybridAssetClasses" },
    ],
  },
  {
    title: "Commodities",
    slug: "commodities",
    subMenu: [
      { title: "Gold", slug: "gold" },
      { title: "Energy Complex", slug: "energyComplex" },
      { title: "Metals / Agriculture", slug: "metalsAgriculture" },
    ],
  },
  {
    title: "Analytics / Forecast",
    slug: "analyticsForecast",
    subMenu: [
      { title: "Country Risk & Sovereign Analysis", slug: "countryRiskAndSovereignAnalysis" },
      { title: "Emerging Market Analysis", slug: "emergingMarketAnalysis" },
      { title: "Alternative Data & Sentiment Analysis", slug: "alternativeDataAndSentimentAnalysis" },
      { title: "Portfolio Construction & Risk Management", slug: "portfolioConstructionAndRiskManagement" },
    ],
  },
  {
    title: "Aladdin AI",
    slug: "aladdinAI",
    subMenu: [
      { title: "Introduction about the model", slug: "introductionAboutTheModel" },
      { title: "Wish to Know", slug: "wishToKnow" },
      { title: "Create Portfolio", slug: "createPortfolio" },
    ],
  },
];
