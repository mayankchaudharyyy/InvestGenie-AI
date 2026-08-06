import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { tavily } from "@tavily/core";

export const tavilySearchTool = tool(
  async ({ query }) => {
    try {
      const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
      const response = await tvly.search(query, {
        searchDepth: "advanced",
        maxResults: 5,
      });
      // Extract just the useful parts to avoid overwhelming the LLM
      const results = response.results.map(r => ({
        title: r.title,
        url: r.url,
        content: r.content,
      }));
      return JSON.stringify(results);
    } catch (e) {
      return `Search failed: ${e.message}`;
    }
  },
  {
    name: "tavily_search",
    description: "Search the web for recent news, market position, and competitors of a company. Returns titles, urls, and content snippets.",
    schema: z.object({
      query: z.string().describe("The search query to look up"),
    }),
  }
);

