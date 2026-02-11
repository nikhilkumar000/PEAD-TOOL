import cron from "node-cron";
import Earnings from "../models/Earnings.js";
import { fetchEarningsFromNSE } from "../services/nse.service.js";

cron.schedule("*/15 * * * *", async () => {
  console.log("⏳ Fetching NSE earnings...");

  try {
    const earnings = await fetchEarningsFromNSE();

    if (!earnings.length) {
      console.log("⚠️ No earnings received from NSE");
      return;
    }
    
    console.log("📦 NSE earnings length:", earnings.length);
    

    for (const e of earnings) {
      await Earnings.updateOne(
        { symbol: e.symbol, period: e.period },
        {
          $setOnInsert: {
            symbol: e.symbol,
            companyName: e.companyName,
            period: e.period,
            resultType: e.resultType,
            announcementDate: new Date(e.date),
            pdfLink: e.attachments?.[0]?.fileName
          }
        },
        { upsert: true }
      );
    }

    console.log(`✅ Earnings updated (${earnings.length})`);
  } catch (err) {
    console.error("❌ NSE Fetch Error", err.message);
  }
});
