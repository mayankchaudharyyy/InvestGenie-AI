import dotenv from 'dotenv';
dotenv.config();

const fetchFMP = async (endpoint, ticker) => {
  const apiKey = process.env.FMP_API_KEY;
  const url = `https://financialmodelingprep.com/api/v3/${endpoint}/${ticker}?limit=1&apikey=${apiKey}`;
  const response = await fetch(url);
  if (!response.ok) {
    console.log(endpoint, "Failed:", response.statusText);
  } else {
    console.log(endpoint, "Success");
  }
};

async function test() {
  await fetchFMP("profile", "AAPL");
  await fetchFMP("key-metrics", "AAPL");
  await fetchFMP("income-statement", "AAPL");
}
test();

