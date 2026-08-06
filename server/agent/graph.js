import { StateGraph, START, END, Annotation } from "@langchain/langgraph";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { tavilySearchTool } from "../tools/tavilySearch.js";
import { fmpFinancialsTool } from "../tools/fmpFinancials.js";
import { z } from "zod";

const getModel = () => new ChatGoogleGenerativeAI({
  model: "gemini-3.1-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.2,
});

const getJsonModel = () => new ChatGoogleGenerativeAI({
  model: "gemini-3.1-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.2,
});

// Graph State
export const GraphState = Annotation.Root({
  companyName: Annotation(),
  ticker: Annotation(),
  newsData: Annotation(),
  financialData: Annotation(),
  competitiveData: Annotation(),
  synthesis: Annotation(),
  finalVerdict: Annotation(),
  error: Annotation(),
  companyProfileData: Annotation(),
});

// Node: Intake
const intakeNode = async (state) => {
  const model = getModel().withStructuredOutput(z.object({
    ticker: z.string().describe("The stock ticker symbol of the company, e.g. NVDA, AAPL. If unknown, leave blank."),
    resolvedName: z.string().describe("The official name of the company.")
  }), { name: "intake" });
  
  try {
    const res = await model.invoke([
      ["system", "You are a financial entity resolution expert. Given a company name, output its official name and its stock ticker if it is a publicly traded company. If you cannot find a ticker, try to resolve the name anyway."],
      ["user", `Company Name: ${state.companyName}`]
    ]);
    return { ticker: res.ticker, companyName: res.resolvedName };
  } catch (e) {
    return { error: `Intake failed: ${e.message}` };
  }
};

// Node: Research Profile (Bypass FMP API using Gemini)
const researchProfileNode = async (state) => {
  if (state.error) return {};
  
  const profileModel = new ChatGoogleGenerativeAI({
    model: "gemini-3.1-flash-lite",
    apiKey: process.env.GEMINI_PROFILE_API_KEY, // Dedicated API key
    temperature: 0.1,
  }).withStructuredOutput(z.object({
    ceo: z.string(),
    founder: z.string(),
    sector: z.string(),
    industry: z.string(),
    description: z.string(),
    headquarters: z.string()
  }), { name: "companyProfile" });

  try {
    const res = await profileModel.invoke([
      ["system", "You are an expert financial researcher. Provide accurate, up-to-date details about the given company. If you do not know a specific detail, return 'N/A'."],
      ["user", `Provide details for ${state.companyName}`]
    ]);
    return { companyProfileData: JSON.stringify(res) };
  } catch (e) {
    return { companyProfileData: "{}" };
  }
};

// Node: Research News
const researchNewsNode = async (state) => {
  if (state.error) return {};
  try {
    const res = await tavilySearchTool.invoke({ query: `latest news and sentiment about ${state.companyName} stock company` });
    return { newsData: res };
  } catch (e) {
    return { error: `News research failed: ${e.message}` };
  }
};

// Node: Research Financials
const researchFinancialsNode = async (state) => {
  if (state.error || !state.ticker) {
    return { financialData: "No ticker available or error occurred." };
  }
  try {
    const res = await fmpFinancialsTool.invoke({ ticker: state.ticker });
    return { financialData: res };
  } catch (e) {
    return { error: `Financial research failed: ${e.message}` };
  }
};

// Node: Research Competitive
const researchCompetitiveNode = async (state) => {
  if (state.error) return {};
  try {
    const res = await tavilySearchTool.invoke({ query: `${state.companyName} market position, moat, and competitors` });
    return { competitiveData: res };
  } catch (e) {
    return { error: `Competitive research failed: ${e.message}` };
  }
};

// Node: Synthesize
const synthesizeNode = async (state) => {
  if (state.error) return {};
  const model = getModel();
  
  const prompt = `You are a senior financial analyst. Synthesize the following research data into a comprehensive intermediate analysis for ${state.companyName} (Ticker: ${state.ticker || "N/A"}).
  
  News Data: ${state.newsData}
  Financial Data: ${state.financialData}
  Competitive Data: ${state.competitiveData}
  
  Provide a detailed assessment of strengths, risks, valuation view, and market sentiment. Do not provide a final verdict.`;
  
  try {
    const res = await model.invoke(prompt);
    return { synthesis: res.content };
  } catch (e) {
    return { error: `Synthesis failed: ${e.message}` };
  }
};

// Node: Decide
const decideNode = async (state) => {
  if (state.error) {
    // If there is a fatal error, return a fallback verdict
    return {
      finalVerdict: {
        company: state.companyName,
        verdict: "WATCH",
        confidence: 0,
        thesis: `Analysis halted due to error: ${state.error}. Please try again or clarify the company name.`,
        keyPositives: [],
        keyRisks: [],
        metrics: [],
        sources: []
      }
    };
  }

  const model = getJsonModel().withStructuredOutput(z.object({
    company: z.string(),
    verdict: z.enum(["INVEST", "PASS", "WATCH"]),
    confidence: z.number().min(0).max(100),
    thesis: z.string(),
    keyPositives: z.array(z.string()),
    keyRisks: z.array(z.string()),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
      sentiment: z.enum(["positive", "negative", "neutral"]).optional()
    })),
    sources: z.array(z.object({
      title: z.string(),
      url: z.string()
    }))
  }), { name: "verdict" });
  
  const prompt = `You are a Chief Investment Officer. Based on the following synthesis and raw data, provide a final investment verdict for ${state.companyName}.
  
  Synthesis: ${state.synthesis}
  Financials (Raw): ${state.financialData}
  News/Competitive (Raw Context): ${state.newsData} | ${state.competitiveData}
  
  Output the structured JSON result as requested.
  - Verdict must be exactly INVEST, PASS, or WATCH.
  - Provide a 2-3 sentence thesis in plain language.
  - Include key positives and risks.
  - Include a few key financial metrics (e.g. Latest Market Cap, TTM Revenue, Latest P/E) with a sentiment.
  - Include sources if available from the news/competitive data.`;

  try {
    const res = await model.invoke(prompt);
    
    // Manually attach reliable raw data to avoid LLM mapping failures
    try {
      const profileParsed = JSON.parse(state.companyProfileData || "{}");
      res.companyProfile = {
        ceo: profileParsed.ceo || "N/A",
        founder: profileParsed.founder || "N/A",
        sector: profileParsed.sector || "N/A",
        industry: profileParsed.industry || "N/A",
        description: profileParsed.description || "No description available.",
        headquarters: profileParsed.headquarters || "N/A"
      };
    } catch (e) {
      res.companyProfile = null;
    }

    try {
      const newsParsed = JSON.parse(state.newsData);
      res.recentNews = newsParsed.slice(0, 3).map(n => ({
        headline: n.title,
        url: n.url,
        snippet: (n.content || "").substring(0, 150) + "..."
      }));
    } catch (e) {
      res.recentNews = [];
    }
    
    return { finalVerdict: res };
  } catch (e) {
    return { 
      error: `Decide failed: ${e.message}`,
      finalVerdict: {
        company: state.companyName,
        verdict: "WATCH",
        confidence: 0,
        thesis: `Failed to generate structured decision: ${e.message}`,
        keyPositives: [],
        keyRisks: [],
        metrics: [],
        sources: []
      }
    };
  }
};

// Build Graph
const builder = new StateGraph(GraphState)
  .addNode("intake", intakeNode)
  .addNode("research_profile", researchProfileNode)
  .addNode("research_news", researchNewsNode)
  .addNode("research_financials", researchFinancialsNode)
  .addNode("research_competitive", researchCompetitiveNode)
  .addNode("synthesize", synthesizeNode)
  .addNode("decide", decideNode)
  .addEdge(START, "intake")
  .addEdge("intake", "research_profile")
  .addEdge("research_profile", "research_news")
  .addEdge("research_news", "research_financials")
  .addEdge("research_financials", "research_competitive")
  .addEdge("research_competitive", "synthesize")
  .addEdge("synthesize", "decide")
  .addEdge("decide", END);

export const agent = builder.compile();

