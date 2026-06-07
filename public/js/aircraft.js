import { map } from "./map.js";

// ICONS
export const icons = {
  military: L.icon({ iconUrl: "icons/AircraftIcons/hostile.svg", iconSize: [24, 24] }),
  civil: L.icon({ iconUrl: "icons/AircraftIcons/friendly.svg", iconSize: [24, 24] }),
  ga: L.icon({ iconUrl: "icons/AircraftIcons/neutral.svg", iconSize: [24, 24] }),
  unknown: L.icon({ iconUrl: "icons/AircraftIcons/unknown.svg", iconSize: [24, 24] })
};

// CLASSIFIER
export function classifyAircraft(ac) {
  const icao = ac[0]?.toUpperCase() || "";
  const callsign = ac[1]?.trim().toUpperCase() || "";

  if (icao.startsWith("AE") || icao.startsWith("43C") || icao.startsWith("39") ||
      icao.startsWith("3F") || icao.startsWith("4A")) return "military";

  const milPrefixes = ["RFR", "RRR", "ASCOT", "TARTAN", "REACH", "PAT", "ROMA", "BISON", "CTM", "FNY", "NATO"];
  if (milPrefixes.some(p => callsign.startsWith(p))) return "military";

  if (callsign.startsWith("G-") || (callsign.startsWith("N") && callsign.length <= 6)) return "ga";

  if (callsign.match(/[A-Z]{2,3}\d+/)) return "civil";

  return "unknown";
}

// LIVE FETCH
let aircraftMarkers = {};

export async function fetchAircraft() {
  try {
    const res = await fetch("http://localhost:3000/adsb");

    if (!res.ok) {
      console.warn("proxy offline:", res.status);
      return;
    }

    const data = await res.json();
    if (!data || !data.states) return;

    // Clear old markers
    for (let hex in aircraftMarkers) {
      map.removeLayer(aircraftMarkers[hex]);
    }
    aircraftMarkers = {};

    // Draw new markers
    data.states.forEach(ac => {
      const icao = ac[0];
      const callsign = ac[1] || "N/A";
      const lon = ac[5];
      const lat = ac[6];
      const speed = ac[9];
      const altitude = ac[13];

      if (!lat || !lon) return;

      const type = classifyAircraft(ac);

      const marker = L.marker([lat, lon], {
        icon: icons[type]
      }).addTo(map);

      marker.bindTooltip(`
        <b>${callsign}</b><br>
        ICAO: ${icao}<br>
        Alt: ${altitude ?? "?"} m<br>
        Spd: ${speed ?? "?"} m/s
      `);

      aircraftMarkers[icao] = marker;
    });

  } catch (err) {
    console.warn("fetch error:", err);
  }
}

setInterval(fetchAircraft, 5000);
fetchAircraft();
