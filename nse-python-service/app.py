from flask import Flask, jsonify
import cloudscraper
import time

app = Flask(__name__)

scraper = cloudscraper.create_scraper(
    browser={
        "browser": "chrome",
        "platform": "windows",
        "mobile": False
    }
)

BASE_URL = "https://www.nseindia.com"


@app.route("/earnings")
def get_earnings():
    try:
        print("🔄 Fetching from NSE...")

        # Warmup
        scraper.get(BASE_URL)
        time.sleep(1)

        scraper.get(f"{BASE_URL}/api/marketStatus")
        time.sleep(1)

        # Main request
        url = f"{BASE_URL}/api/corporates-financial-results?index=equities"
        response = scraper.get(url)

        print("STATUS CODE:", response.status_code)
        print("RAW TEXT:", response.text[:300])

        data = response.json()

        if "data" in data:
            print("✅ Earnings count:", len(data["data"]))
            return jsonify(data["data"])
        else:
            print("⚠️ No 'data' field found")
            return jsonify([])

    except Exception as e:
        print("❌ ERROR:", str(e))
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(port=8000)
