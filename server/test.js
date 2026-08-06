import dotenv from 'dotenv';
dotenv.config();
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
import { agent } from './agent/graph.js';

async function run() {
  console.log("Starting graph...");
  const stream = await agent.stream({ companyName: "InsideIIM" }, { streamMode: "updates" });
  for await (const update of stream) {
    const nodeName = Object.keys(update)[0];
    console.log("Finished node:", nodeName);
    if (update[nodeName].error) {
      console.log("Error in node:", update[nodeName].error);
    }
  }
  console.log("Graph finished");
}

run().catch(console.error);

