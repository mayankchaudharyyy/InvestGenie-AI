import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

// Fix for SELF_SIGNED_CERT_IN_CHAIN in corporate proxy environments
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

import { agent } from './agent/graph.js';

const app = express();
// Enable CORS for the Vite dev server origin
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.post('/api/research', async (req, res) => {
  const { companyName } = req.body;
  
  if (!companyName) {
    return res.status(400).json({ error: 'companyName is required' });
  }

  // Set up SSE headers
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });

  const sendEvent = (event, data) => {
    res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };

  try {
    const stream = await agent.stream({ companyName }, { streamMode: "updates" });
    
    for await (const update of stream) {
      const nodeName = Object.keys(update)[0];
      
      
      // Map node name to user-friendly step message
      const stepMessages = {
        intake: "Resolving company...",
        research_news: "Gathering recent news...",
        research_financials: "Pulling financial metrics...",
        research_competitive: "Assessing competitive position...",
        synthesize: "Forming investment thesis...",
        decide: "Finalizing verdict..."
      };

      if (stepMessages[nodeName]) {
        sendEvent('progress', { step: nodeName, message: stepMessages[nodeName] });
      }

      if (nodeName === 'decide') {
        const result = update[nodeName].finalVerdict;
        sendEvent('result', result);
      }
    }
    
    sendEvent('complete', { status: 'done' });
    res.end();
  } catch (err) {
    console.error('Agent error:', err);
    sendEvent('error', { message: err.message || 'An error occurred during research' });
    res.end();
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

