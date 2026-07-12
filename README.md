#  Host Link: [http://15.207.85.116/](http://15.207.85.116/)
#  GitHub Link: [InvestGenie-AI](https://github.com/mayankchaudharyyy/InvestGenie-AI)

## Overview — what it does

InvestGenie-AI is an AI-powered Investment Research Agent that takes a company name as input, conducts systematic market research, and decides whether to invest, pass, or watch. It acts as an automated financial analyst by resolving the company ticker, gathering company profiles, fetching real-time news sentiment, parsing financial metrics, and assessing the competitive landscape. Finally, it synthesizes this vast amount of data to produce a structured, data-driven investment thesis complete with key positives, risks, and confidence scores.

## How to run it — setup and run steps (plus any keys / env needed)

### Prerequisites
- Node.js (v18 or higher recommended)

### Environment Variables
Create a `.env` file in the `server` directory and paste your API keys below:
```env
GEMINI_API_KEY=AQ.Ab8RN6KmkIpQsI1igtE4ma0_rCNAHGb9Swwr4Va_I1i_eUYbkA
TAVILY_API_KEY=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
FMP_API_KEY=PBuH0XX1JGgbQpJ5d1WQBYT2WOJVPEbz
GEMINI_PROFILE_API_KEY=AQ.Ab8RN6Jvmk4k7eduF4jer6_0Mtg4qZMEffnkQHBVZGpLnz3gFQ
```
*(Optional) Create a `.env` file in the `client` directory for local development:*
```env
VITE_API_URL=http://localhost:3000
```

### Setup Steps
1. **Clone the repository:**
   ```bash
   git clone https://github.com/mayankchaudharyyy/InvestGenie-AI.git
   cd InvestGenie-AI
   ```
2. **Start the Server (Backend):**
   ```bash
   cd server
   npm install
   npm start
   ```
   *The backend will run on port 3000.*

3. **Start the Client (Frontend):**
   ```bash
   cd ../client
   npm install
   npm run dev
   ```
   *The frontend will run on port 5173.*

## How it works — your approach and architecture

### Architecture Diagram
```mermaid
flowchart TD

    A["React + Vite<br/>(Frontend)"]

    B["Node.js + Express<br/>(Backend API)"]

    C["LangGraph Agent"]

    D["Gemini LLM"]

    E["Tavily API<br/>(News & Web Search)"]

    F["Financial Modeling Prep API<br/>(Stock & Financial Data)"]

    G["Investment Decision Engine"]

    H["JSON Verdict<br/>Research Report"]

    A <-->|"SSE / REST API<br/>Progress Updates"| B

    B --> C

    C --> D
    C --> E
    C --> F

    D --> G
    E --> G
    F --> G

    G --> H

    H --> B

    B -->|"Streams Final Report"| A
```

### Approach
- **Frontend**: Built with React and Vite. It utilizes Server-Sent Events (SSE) to display real-time status updates and progress to the user while the agent is running in the background. It also leverages Chart.js for data visualization.
- **Backend**: A Node.js and Express server that manages API keys, acts as a secure intermediary, and coordinates the LangGraph execution pipeline.
- **AI Core (LangGraph)**: The research agent operates using a LangGraph-based Directed Acyclic Graph (DAG) state machine.
  - **Intake**: Employs Gemini to perform entity resolution, determining the exact official company name and public stock ticker.
  - **Research Profile**: Fetches essential corporate information (CEO, sector, industry, headquarters).
  - **Research News**: Uses Tavily Search to aggregate the most recent news, market sentiment, and macroeconomic events affecting the company.
  - **Research Financials**: Calls the Financial Modeling Prep (FMP) API to extract quantitative data, including key financial ratios, revenue, and market capitalization.
  - **Research Competitive**: Queries Tavily to evaluate the company's market position, economic moat, and direct competitors.
  - **Synthesize**: Gemini processes all aggregated raw data to generate a comprehensive intermediate analysis, evaluating strengths and risks.
  - **Decide**: Uses Gemini's structured output (Zod schema) to generate a decisive final verdict (INVEST, PASS, or WATCH), synthesizing the research into a clear, readable JSON structure.

## Key decisions & trade-offs — what you chose and why, and what you left out

### Key Decisions
- **LangGraph over ReAct Agent**: I used LangGraph to run the research steps in a specific order so the AI doesn't get confused or stuck in loops.
- **Gemini 3.1 Flash Lite**: I chose Gemini because it is very fast and cheap, making the app quick to respond.
- **Live Updates (SSE)**: I added a live loading stream (SSE) so users can see exactly what the AI is doing instead of just staring at a loading spinner.
- **Tavily for Search**: I chose Tavily because it is specifically built for AI agents to get reliable, up-to-date web answers quickly.
- **FMP API for Financials**: I used Financial Modeling Prep (FMP) to get accurate, structured financial data without the hassle of web scraping.

### What was left out (Trade-offs)

- **No Login or Database**: I focused purely on the AI agent, so I didn't add user login or a database to save past searches.
- **No Stock Charts**: I left out stock price charts to keep the focus strictly on the AI's research and final verdict.

## Example runs — your agent’s output on a few companies of your choice

```
(Add your example runs here)
```
