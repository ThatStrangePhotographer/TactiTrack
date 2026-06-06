import { map } from "./map.js";

// =========================
// AIRPORT ICONS (VFR STYLE)
// =========================

const airportIcons = {
  fuel: L.icon({
    iconUrl: "icons/AirportIcons/airport_fuel.svg",
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  }),
  nofuel: L.icon({
    iconUrl: "icons/AirportIcons/airport_no_fuel.svg",
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  }),
  heli: L.icon({
    iconUrl: "icons/AirportIcons/heliport.svg",
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  }),
  mil: L.icon({
    iconUrl: "icons/AirportIcons/military_aerodrome.svg",
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  })
};

// =========================
// UK + NI AIRPORT DATA
// =========================

export const airports = [

  // =========================
  // INTERNATIONAL AIRPORTS (UK)
  // =========================

  {
    icao: "EGLL",
    iata: "LHR",
    name: "London Heathrow",
    lat: 51.4706,
    lon: -0.4619,
    type: "fuel",
    elevation: 83,
    runways: [
      { dir: "09L/27R", len: 3902 },
      { dir: "09R/27L", len: 3658 }
    ],
    freqs: [
      { name: "TWR", freq: "118.700" }
    ]
  },

  {
    icao: "EGKK",
    iata: "LGW",
    name: "London Gatwick",
    lat: 51.1537,
    lon: -0.1821,
    type: "fuel",
    elevation: 202,
    runways: [
      { dir: "08R/26L", len: 3316 }
    ],
    freqs: [
      { name: "TWR", freq: "124.225" }
    ]
  },

  {
    icao: "EGCC",
    iata: "MAN",
    name: "Manchester",
    lat: 53.3537,
    lon: -2.2750,
    type: "fuel",
    elevation: 257,
    runways: [
      { dir: "05L/23R", len: 3048 },
      { dir: "05R/23L", len: 3048 }
    ],
    freqs: [
      { name: "TWR", freq: "118.625" }
    ]
  },

  {
    icao: "EGPH",
    iata: "EDI",
    name: "Edinburgh",
    lat: 55.9500,
    lon: -3.3725,
    type: "fuel",
    elevation: 136,
    runways: [
      { dir: "06/24", len: 2556 }
    ],
    freqs: [
      { name: "TWR", freq: "118.700" }
    ]
  },

  {
    icao: "EGPF",
    iata: "GLA",
    name: "Glasgow",
    lat: 55.8719,
    lon: -4.4331,
    type: "fuel",
    elevation: 26,
    runways: [
      { dir: "05/23", len: 2633 }
    ],
    freqs: [
      { name: "TWR", freq: "118.800" }
    ]
  },

  {
    icao: "EGNT",
    iata: "NCL",
    name: "Newcastle",
    lat: 55.0375,
    lon: -1.6917,
    type: "fuel",
    elevation: 266,
    runways: [
      { dir: "07/25", len: 2329 }
    ],
    freqs: [
      { name: "TWR", freq: "119.700" }
    ]
  },

  {
    icao: "EGSS",
    iata: "STN",
    name: "London Stansted",
    lat: 51.8850,
    lon: 0.2350,
    type: "fuel",
    elevation: 348,
    runways: [
      { dir: "04/22", len: 3048 }
    ],
    freqs: [
      { name: "TWR", freq: "123.800" }
    ]
  },

  {
    icao: "EGGW",
    iata: "LTN",
    name: "London Luton",
    lat: 51.8747,
    lon: -0.3683,
    type: "fuel",
    elevation: 526,
    runways: [
      { dir: "07/25", len: 2160 }
    ],
    freqs: [
      { name: "TWR", freq: "132.550" }
    ]
  },

  {
    icao: "EGHI",
    iata: "SOU",
    name: "Southampton",
    lat: 50.9503,
    lon: -1.3568,
    type: "fuel",
    elevation: 44,
    runways: [
      { dir: "02/20", len: 1723 }
    ],
    freqs: [
      { name: "TWR", freq: "118.200" }
    ]
  },

  {
    icao: "EGMC",
    iata: "SEN",
    name: "Southend",
    lat: 51.5714,
    lon: 0.6956,
    type: "fuel",
    elevation: 49,
    runways: [
      { dir: "05/23", len: 1856 }
    ],
    freqs: [
      { name: "TWR", freq: "127.730" }
    ]
  },

  // =========================
  // NORTHERN IRELAND
  // =========================

  {
    icao: "EGAA",
    iata: "BFS",
    name: "Belfast International",
    lat: 54.6575,
    lon: -6.2158,
    type: "fuel",
    elevation: 268,
    runways: [
      { dir: "07/25", len: 2780 }
    ],
    freqs: [
      { name: "TWR", freq: "118.600" }
    ]
  },

  {
    icao: "EGAC",
    iata: "BHD",
    name: "Belfast City",
    lat: 54.6181,
    lon: -5.8725,
    type: "fuel",
    elevation: 15,
    runways: [
      { dir: "04/22", len: 1829 }
    ],
    freqs: [
      { name: "TWR", freq: "130.850" }
    ]
  },

  {
    icao: "EGAE",
    iata: "LDY",
    name: "City of Derry",
    lat: 55.0428,
    lon: -7.1611,
    type: "fuel",
    elevation: 22,
    runways: [
      { dir: "08/26", len: 1999 }
    ],
    freqs: [
      { name: "TWR", freq: "130.500" }
    ]
  },

  // =========================
  // RAF BASES ONLY
  // =========================

  {
    icao: "EGVN",
    iata: "",
    name: "RAF Brize Norton",
    lat: 51.7499,
    lon: -1.5836,
    type: "mil",
    elevation: 288,
    runways: [
      { dir: "07/25", len: 3051 }
    ],
    freqs: []
  },

  {
    icao: "EGVA",
    iata: "",
    name: "RAF Fairford",
    lat: 51.6822,
    lon: -1.7900,
    type: "mil",
    elevation: 286,
    runways: [
      { dir: "09/27", len: 3046 }
    ],
    freqs: []
  },

  {
    icao: "EGUL",
    iata: "",
    name: "RAF Lakenheath",
    lat: 52.4093,
    lon: 0.5600,
    type: "mil",
    elevation: 32,
    runways: [
      { dir: "09/27", len: 2744 }
    ],
    freqs: []
  },

  {
    icao: "EGUN",
    iata: "",
    name: "RAF Mildenhall",
    lat: 52.3619,
    lon: 0.4864,
    type: "mil",
    elevation: 33,
    runways: [
      { dir: "11/29", len: 2813 }
    ],
    freqs: []
  },

  {
    icao: "EGQS",
    iata: "",
    name: "RAF Lossiemouth",
    lat: 57.7052,
    lon: -3.3392,
    type: "mil",
    elevation: 42,
    runways: [
      { dir: "05/23", len: 2786 },
      { dir: "10/28", len: 1892 }
    ],
    freqs: []
  },

  {
    icao: "EGOV",
    iata: "",
    name: "RAF Valley",
    lat: 53.2481,
    lon: -4.5353,
    type: "mil",
    elevation: 37,
    runways: [
      { dir: "13/31", len: 2291 }
    ],
    freqs: []
  },

  // =========================
  // HELIPORTS (UK)
  // =========================

  {
    icao: "EGLW",
    iata: "",
    name: "London Heliport (Battersea)",
    lat: 51.4697,
    lon: -0.1794,
    type: "heli",
    elevation: 16,
    runways: [],
    freqs: [
      { name: "TWR", freq: "122.900" }
    ]
  },

  {
    icao: "EGFH",
    iata: "",
    name: "Swansea Heliport",
    lat: 51.6053,
    lon: -3.9644,
    type: "heli",
    elevation: 299,
    runways: [],
    freqs: []
  },
  {
  icao: "EGDY",
  iata: "",
  name: "RNAS Yeovilton (HMS Heron)",
  lat: 51.0094,
  lon: -2.6388,
  type: "mil",
  elevation: 75,
  runways: [
    { dir: "09/27", len: 2442 }
  ],
  freqs: []
},

{
  icao: "EGHC",
  iata: "",
  name: "RNAS Culdrose (HMS Seahawk)",
  lat: 50.0850,
  lon: -5.2557,
  type: "mil",
  elevation: 267,
  runways: [
    { dir: "12/30", len: 1828 }
  ],
  freqs: []
},

{
  icao: "EGQS",
  iata: "",
  name: "RNAS Prestwick (Detachment)",
  lat: 55.5094,
  lon: -4.5867,
  type: "mil",
  elevation: 65,
  runways: [
    { dir: "12/30", len: 2986 }
  ],
  freqs: []
 },
 {
  icao: "EGXU",
  iata: "",
  name: "AAC Middle Wallop",
  lat: 51.1522,
  lon: -1.5683,
  type: "mil",
  elevation: 290,
  runways: [
    { dir: "05/23", len: 1830 }
  ],
  freqs: []
},

{
  icao: "EGXT",
  iata: "",
  name: "AAC Wattisham",
  lat: 52.1273,
  lon: 0.9563,
  type: "mil",
  elevation: 284,
  runways: [
    { dir: "05/23", len: 2439 }
  ],
  freqs: []
},

{
  icao: "EGYD",
  iata: "",
  name: "AAC Dishforth",
  lat: 54.1372,
  lon: -1.4200,
  type: "mil",
  elevation: 117,
  runways: [
    { dir: "10/28", len: 1828 }
  ],
  freqs: []
},

{
  icao: "EGXH",
  iata: "",
  name: "AAC Woodbridge",
  lat: 52.0894,
  lon: 1.4053,
  type: "mil",
  elevation: 105,
  runways: [
    { dir: "08/26", len: 2744 }
  ],
  freqs: []
},

{
  icao: "EGXP",
  iata: "",
  name: "AAC Barkston Heath",
  lat: 52.9622,
  lon: -0.5614,
  type: "mil",
  elevation: 367,
  runways: [
    { dir: "06/24", len: 1828 }
  ],
  freqs: []
 }


];
// =========================
// ADD AIRPORT MARKERS
// =========================

export const airportMarkers = {};

airports.forEach(a => {
  const icon = airportIcons[a.type] || airportIcons.nofuel;

  const marker = L.marker([a.lat, a.lon], {
    icon
  }).addTo(map);

  const runwayText = (a.runways && a.runways.length)
    ? a.runways.map(r => `${r.dir} — ${r.len} m`).join("<br>")
    : "—";

  const freqText = (a.freqs && a.freqs.length)
    ? a.freqs.map(f => `${f.name}: ${f.freq}`).join("<br>")
    : "—";

  marker.bindTooltip(
    `
    <b>${a.name}</b><br>
    ICAO: ${a.icao}<br>
    IATA: ${a.iata || "—"}<br>
    Type: ${a.type}<br>
    Elev: ${a.elevation || "?"} ft<br>
    <br>
    <u>Runways</u><br>
    ${runwayText}<br>
    <br>
    <u>Frequencies</u><br>
    ${freqText}
    `,
    {
      direction: "top",
      sticky: false
    }
  );

  airportMarkers[a.icao] = marker;
});
