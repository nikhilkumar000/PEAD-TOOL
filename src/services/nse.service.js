import { nseClient } from "../utils/nseClient.js";

export const warmUpNSE = async () => {
    // 1️⃣ Homepage
    await nseClient.get("/");
    await new Promise((r) => setTimeout(r, 1200));
  
    // 2️⃣ Corporate results page (HTML page matters!)
    await nseClient.get(
      "/companies-listing/corporate-filings-financial-results"
    );
    await new Promise((r) => setTimeout(r, 1200));
  
    // 3️⃣ Market status
    await nseClient.get("/api/marketStatus");
    await new Promise((r) => setTimeout(r, 1200));
  };
  

export const fetchEarningsFromNSE = async () => {
  await warmUpNSE();

  const res = await nseClient.get(
    "/api/corporates-financial-results?index=equities",
    { timeout: 15000 }
  );

  
  console.log("🔎 RAW NSE RESPONSE TYPE:", typeof res.data);
  console.log("🔎 RAW NSE RESPONSE:", res.data);

  // 🔥 SAFETY CHECK
  if (!res.data || !Array.isArray(res.data.data)) {
    console.error("⚠️ Unexpected NSE response:", res.data);
    return []; // ALWAYS return array
  }

  return res.data.data;
};
