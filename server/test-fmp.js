import dotenv from 'dotenv';
dotenv.config();
import { fmpFinancialsTool } from './tools/fmpFinancials.js';

async function test() {
  const result = await fmpFinancialsTool.invoke({ ticker: "AAPL" });
  console.log("Result:", result);
}
test();

