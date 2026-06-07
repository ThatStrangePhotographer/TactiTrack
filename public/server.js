// ===============================
// airplanes.live Global → UK+Ireland Filter Proxy (Browser Emulation)
// ===============================

const express = require("express");
const app = express();

let fetch;
(async () => {
  const nodeFetch = await import("node-fetch");
  fetch = nodeFetch.default;
})();

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

let lastFetch = 0;
let cachedData = { states: [] };

const ADSB_URL = "https://api.airplanes.live/v2/point/54/-2/250";

// UK + Ireland bounding box
function inUKIreland(ac) {
  return (
    ac.lat >= 48.5 && ac.lat <= 59 &&
    ac.lon >= -11 && ac.lon <= 2
  );
}

app.get("/adsb", async (req, res) => {
  const now = Date.now();

  if (now - lastFetch < 2000) {
    return res.json(cachedData);
  }

  try {
    const response = await fetch(ADSB_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept": "application/json,text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-GB,en-US;q=0.9,en;q=0.8",
        "Cache-Control": "no-cache",
        "Pragma": "no-cache",
        "DNT": "1",
        "Connection": "keep-alive",
        "Upgrade-Insecure-Requests": "1"
      }
    });

    if (!response.ok) {
      console.log("airplanes.live error:", response.status);
      return res.json(cachedData);
    }

    const data = await response.json();

    const filtered = (data.aircraft || []).filter(inUKIreland);

    const converted = filtered.map(ac => [
      ac.hex || null,
      ac.flight || null,
      ac.r || null,
      null,
      null,
      ac.lon || null,
      ac.lat || null,
      ac.alt_baro || null,
      ac.ground || false,
      ac.gs || null,
      ac.track || null,
      ac.vert_rate || null,
      null,
      ac.alt_geom || null,
      ac.squawk || null,
      ac.alert || false,
      0
    ]);

    cachedData = {
      time: now,
      states: converted
    };

    lastFetch = now;
    res.json(cachedData);

  } catch (err) {
    console.log("Backend error:", err.message);
    res.json(cachedData);
  }
});

app.listen(3000, () => {
  console.log("🚀 airplanes.live UK+Ireland Proxy running on http://localhost:3000");
  console.log("🌍 Using global /v2/aircraft feed with full browser emulation");
});
