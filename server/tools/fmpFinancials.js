import { tool } from "@langchain/core/tools";
import { z } from "zod";

const fetchFMP = async (endpoint, ticker, extraParams = 'limit=1') => {
  const apiKey = process.env.FMP_API_KEY;
  const url = `https://financialmodelingprep.com/api/v3/${endpoint}/${ticker}?${extraParams}&apikey=${apiKey}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`FMP API error: ${response.statusText}`);
  }
  return response.json();
};

export const fmpFinancialsTool = tool(
  async ({ ticker }) => {
    try {
      const [profile, keyMetrics, incomeStatement] = await Promise.all([
        fetchFMP("profile", ticker),
        fetchFMP("key-metrics", ticker),
        fetchFMP("income-statement", ticker)
      ]);
      
      const p = profile && profile.length > 0 ? profile[0] : null;
      const k = keyMetrics && keyMetrics.length > 0 ? keyMetrics[0] : null;
      const i = incomeStatement && incomeStatement.length > 0 ? incomeStatement[0] : null;
      
      if (!p) {
        return `Could not find financial profile for ticker: ${ticker}`;
      }
      
      return JSON.stringify({
        companyName: p.companyName,
        ceo: p.ceo,
        website: p.website,
        sector: p.sector,
        industry: p.industry,
        description: p.description,
        marketCap: p.mktCap,
        price: p.price,
        metrics: k ? {
          peRatio: k.peRatio,
          pbRatio: k.pbRatio,
          debtToEquity: k.debtToEquity,
          roe: k.roe,
          dividendYield: k.dividendYield
        } : null,
        income: i ? {
          revenue: i.revenue,
          netIncome: i.netIncome,
          eps: i.eps,
          grossProfitRatio: i.grossProfitRatio
        } : null
      });
    } catch (e) {
      return `Failed to fetch financial data: ${e.message}`;
    }
  },
  {
    name: "fmp_financials",
    description: "Fetch core financial metrics, company profile, and income statement for a given company ticker symbol.",
    schema: z.object({
      ticker: z.string().describe("The stock ticker symbol of the company (e.g. AAPL, NVDA)"),
    }),
  }
);

