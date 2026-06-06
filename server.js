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

app.get("/opensky", async (req, res) => {
  const now = Date.now();

  // HARD RATE LIMIT: 11 seconds
  if (now - lastFetch < 11000) {
    return res.json(cachedData);
  }

  const url = "https://opensky-network.org/api/states/all";

  try {
    const response = await fetch(url, {
      headers: { "Authorization": "" } // force anonymous mode
    });

    // If OpenSky rate-limits us, serve cached data
    if (response.status === 429) {
      console.log("OpenSky 429 — serving cached data");
      return res.json(cachedData);
    }

    if (!response.ok) {
      console.log("OpenSky error", response.status);
      return res.json(cachedData);
    }

    const data = await response.json();

    // Filter to UK + Ireland + small France
    const filtered = {
      time: data.time,
      states: data.states.filter(s => {
        const lat = s[6];
        const lon = s[5];
        return (
          lat >= 48.5 && lat <= 59.0 &&
          lon >= -11.0 && lon <= 2.0
        );
      })
    };

    cachedData = filtered;
    lastFetch = now;

    res.json(filtered);

  } catch (err) {
    console.log("Backend error:", err.message);
    res.json(cachedData);
  }
});

app.listen(3000, () => {
  console.log("Proxy running on http://localhost:3000");
  console.log("🌍 Scope: Global (filtered to UK + Ireland)");
  console.log("Filtered count:", filtered.states.length);

});
