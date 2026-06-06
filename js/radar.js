import { map } from "./map.js";

// =========================
// RADAR ICON
// =========================

export function createRadarIcon() {
  return L.icon({
    iconUrl: "icons/radar.svg",
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });
}

export const radars = [
  { name: "Brizlee Wood", lat: 55.421, lon: -1.676, height: 315 },
  { name: "Buchan", lat: 57.513, lon: -1.819, height: 120 },
  { name: "Benbecula", lat: 57.473, lon: -7.369, height: 25 },
  { name: "Staxton Wold", lat: 54.200, lon: -0.460, height: 150 },
  { name: "Portreath", lat: 50.260, lon: -5.260, height: 230 },
  { name: "Trimingham", lat: 52.882, lon: 1.434, height: 70 },
  { name: "Saxa Vord", lat: 60.825, lon: -0.802, height: 285 }
];


export const radarMarkers = {};

radars.forEach(r => {
  radarMarkers[r.name] = L.marker([r.lat, r.lon], {
    icon: createRadarIcon()
  }).addTo(map);
});

// =========================
// SWEEP + RANGE RINGS
// =========================

let activeSweep = null;
let sweepInterval = null;
let activeRings = [];
let currentRadar = null;

function clearRangeRings() {
  activeRings.forEach(r => map.removeLayer(r));
  activeRings = [];
}

export function showRadarSweep(lat, lon) {
  if (activeSweep) {
    map.removeLayer(activeSweep.beam);
    clearInterval(sweepInterval);
    activeSweep = null;
  }

  const rangeMeters = 463000;

  const beam = L.polyline([], {
    color: "#00ff88",
    weight: 2,
    opacity: 0.9
  }).addTo(map);

  activeSweep = { beam, lat, lon, rangeMeters };

  let angle = 0;

  sweepInterval = setInterval(() => {
    angle = (angle + 2) % 360;

    const rad = angle * Math.PI / 180;

    const endLat = lat + (rangeMeters / 111320) * Math.cos(rad);
    const endLon = lon + (rangeMeters / (111320 * Math.cos(lat * Math.PI / 180))) * Math.sin(rad);

    beam.setLatLngs([
      [lat, lon],
      [endLat, endLon]
    ]);
  }, 30);
}

export function showRangeRings(lat, lon, maxRangeMeters = 463000, stepMeters = 92600) {
  clearRangeRings();

  const ringCount = Math.floor(maxRangeMeters / stepMeters);

  for (let i = 1; i <= ringCount; i++) {
    const radius = i * stepMeters;

    const ring = L.circle([lat, lon], {
      radius,
      color: "#00ff88",
      weight: 1,
      opacity: 0.4,
      fillOpacity: 0
    }).addTo(map);

    activeRings.push(ring);

    const km = Math.round(radius / 1000);

    const labelLat = lat + (radius / 111320);
    const labelLon = lon;

    const label = L.marker([labelLat, labelLon], {
      icon: L.divIcon({
        className: "range-label",
        html: `<span>${km} km</span>`
      })
    }).addTo(map);

    activeRings.push(label);
  }
}

// =========================
// RADAR COVERAGE CIRCLES
// =========================

export function showRadarCoverage(lat, lon, radarHeightMeters) {

  // Remove old coverage if needed
  if (window.lowCircle) map.removeLayer(window.lowCircle);
  if (window.highCircle) map.removeLayer(window.highCircle);

  // Radar horizon (surface target)
  const lowKm = 4.12 * Math.sqrt(radarHeightMeters);
  const lowMeters = lowKm * 1000;

  // Radar horizon (airborne target at 30,000 ft)
  const targetHeight = 9144; // 30,000 ft in metres
  const highKm = 4.12 * (Math.sqrt(radarHeightMeters) + Math.sqrt(targetHeight));
  const highMeters = highKm * 1000;

  // Low-level coverage circle
  window.lowCircle = L.circle([lat, lon], {
    radius: lowMeters,
    color: "#00ff88",
    weight: 1,
    opacity: 0.3,
    fillOpacity: 0.02
  }).addTo(map);

  // High-level coverage circle
  window.highCircle = L.circle([lat, lon], {
    radius: highMeters,
    color: "#00ff88",
    weight: 1,
    dashArray: "6 6",
    opacity: 0.4,
    fillOpacity: 0.01
  }).addTo(map);
}

export function clearRadarCoverage() {
  if (window.lowCircle) {
    map.removeLayer(window.lowCircle);
    window.lowCircle = null;
  }
  if (window.highCircle) {
    map.removeLayer(window.highCircle);
    window.highCircle = null;
  }
}


// =========================
// EVENT HANDLERS
// =========================


// radarState:
// 0 = off
// 1 = sweep
// 2 = sweep + rings

let radarState = 0;

radars.forEach(r => {
  const marker = radarMarkers[r.name];

  // -------------------------
  // SINGLE CLICK
  // -------------------------
  marker.on("click", () => {

    // If selecting a NEW radar → reset everything
    if (currentRadar !== r.name) {
      currentRadar = r.name;
      radarState = 0;

      clearRangeRings();
      clearRadarCoverage();

      if (activeSweep) {
        map.removeLayer(activeSweep.beam);
        clearInterval(sweepInterval);
        activeSweep = null;
      }
    }

    // Advance state
    radarState++;

    // STATE 1 → Sweep only
    if (radarState === 1) {
        clearRangeRings();
        showRadarSweep(r.lat, r.lon);
        showRadarCoverage(r.lat, r.lon, r.height);
        return;
    }


    // STATE 2 → Sweep + Range Rings
    if (radarState === 2) {
      showRangeRings(r.lat, r.lon);
      return;
    }

    // STATE 3 → Reset back to off
    radarState = 0;
  });

  // -------------------------
  // DOUBLE CLICK → DESELECT
  // -------------------------
  marker.on("dblclick", () => {

    radarState = 0;
    currentRadar = null;

    clearRangeRings();

    if (activeSweep) {
      map.removeLayer(activeSweep.beam);
      clearRadarCoverage();
      clearInterval(sweepInterval);
      activeSweep = null;
    }
  });
});