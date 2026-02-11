
import axios from "axios";
import { CookieJar } from "tough-cookie";
import { wrapper } from "axios-cookiejar-support";

const jar = new CookieJar();

export const nseClient = wrapper(
  axios.create({
    baseURL: "https://www.nseindia.com",
    jar,
    withCredentials: true,
    timeout: 30000,
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",

      "Accept": "application/json, text/plain, */*",
      "Accept-Language": "en-IN,en;q=0.9",
      "Accept-Encoding": "gzip, deflate, br",

      "Referer": "https://www.nseindia.com/companies-listing/corporate-filings-financial-results",
      "Origin": "https://www.nseindia.com",

      "Connection": "keep-alive",
      "DNT": "1",

      // 🚨 THESE MATTER A LOT NOW
      "Sec-Fetch-Dest": "empty",
      "Sec-Fetch-Mode": "cors",
      "Sec-Fetch-Site": "same-origin"
    }
  })
);
