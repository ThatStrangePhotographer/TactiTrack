// =========================
// MAP INITIALISATION
// =========================

export const map = L.map('map', {
  zoomControl: false,
  attributionControl: false,
  minZoom: 6.5,
  maxZoom: 12,
  maxBoundsViscosity: 0
}).setView([55, -3], 6);

const bounds = L.latLngBounds(
  [62.5, -15.0],
  [47.0, 5.0]
);

map.setMaxBounds(bounds);

// =========================
// LOAD UK COASTLINES
// =========================

fetch("uk-region.geo.json")
  .then(res => res.json())
  .then(world => {
    L.geoJSON(world, {
      style: {
        color: "#00ff88",
        weight: 1.5,
        opacity: 0.9
      }
    }).addTo(map);
  });
