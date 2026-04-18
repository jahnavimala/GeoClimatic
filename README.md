# GeoClimatiQ 🌍⚡
### Geospatial Data Analytics & Climate Informatics Platform
**Internship Project · IIIT Sri City**

---

## Overview

GeoClimatiQ is a full-stack, production-grade web application that combines **geospatial data analytics** with **climate informatics** into a single interactive dashboard. It visualises real-time weather data, 14-day climate trends, and global seismic events on a dark-themed interactive map.

Built entirely on **free, open-access APIs** — no API keys required.

---

## Features

| Feature | Description |
|---|---|
| 🗺️ **Interactive Map** | Click anywhere on Earth to load climate data for that location |
| 🌡️ **Real-Time Weather** | Temperature, humidity, wind, precipitation via Open-Meteo |
| 📈 **Climate Trends** | 14-day temperature range, precipitation, wind & humidity charts |
| 🌋 **Seismic Layer** | Global earthquakes (past 7 days, M2.5+) via USGS, colour-coded by magnitude |
| 🔍 **Location Search** | Geocode any city or place via Nominatim / OpenStreetMap |
| 📡 **Live Indicator** | UTC clock + live/fetching status in the navbar |
| 📊 **Summary Stats** | Seismic event totals, M6.0+ count, average depth |

---

## Tech Stack

```
Frontend     Next.js 14 (App Router) + TypeScript + Tailwind CSS
Map          Leaflet + React-Leaflet + CartoDB Dark Matter tiles
Charts       Recharts (AreaChart, BarChart, ComposedChart)
Fonts        Syne (headings) · DM Sans (body) · Space Mono (data)
Deployment   Vercel (zero-config)
```

### Data Sources (all free, no API key needed)

| Source | Data | URL |
|---|---|---|
| Open-Meteo | Weather, climate forecast & hourly | https://open-meteo.com |
| USGS | Global earthquake events | https://earthquake.usgs.gov |
| Nominatim | Geocoding (OpenStreetMap) | https://nominatim.openstreetmap.org |
| CartoDB | Dark map tiles | https://carto.com |

---

## Project Structure

```
geoclimatiq/
├── app/
│   ├── layout.tsx            # Root layout with Google Fonts
│   ├── page.tsx              # Main page (state orchestration)
│   ├── globals.css           # Design tokens & global styles
│   └── api/
│       ├── climate/route.ts  # Open-Meteo proxy (current + 14-day)
│       ├── earthquakes/route.ts  # USGS seismic proxy
│       └── geocode/route.ts  # Nominatim geocoding proxy
│
├── components/
│   ├── Navbar.tsx            # Top bar with live clock & status
│   ├── SearchBar.tsx         # Debounced city search with dropdown
│   ├── StatsCards.tsx        # 4-card weather stats grid
│   ├── MapComponent.tsx      # Leaflet map (client-only, dynamic import)
│   ├── LayerControls.tsx     # Map layer toggle overlay
│   ├── EarthquakePanel.tsx   # Seismic event list + summary stats
│   ├── TemperatureChart.tsx  # 14-day temperature area chart
│   ├── PrecipitationChart.tsx # 14-day precipitation bar chart
│   └── WindHumidityChart.tsx # 72h wind / humidity / rain chart
│
├── lib/
│   ├── types.ts              # TypeScript interfaces
│   ├── api.ts                # Client-side API fetch helpers
│   └── utils.ts              # Weather codes, colours, formatters
│
├── vercel.json               # Vercel deployment config
├── .env.example              # Environment variable reference
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Deploying to Vercel

```bash
# Option A – Vercel CLI
npm install -g vercel
vercel

# Option B – GitHub integration
# Push to GitHub → connect repo in vercel.com → auto-deploy
```

No environment variables are required. The app works out of the box.

---

## How to Use

1. **Map Click** — Click anywhere on the map to fetch real-time climate data for that location
2. **Search** — Type any city name in the search bar on the right panel
3. **Seismic Layer** — Click "SEISMIC" in the layer controls (top-left of map) to overlay earthquake markers
4. **Dashboard** — View temperature trends, precipitation, and wind/humidity charts in the right panel
5. **Seismic Tab** — Switch to the "SEISMIC" tab to see a sorted list of recent global earthquakes

---

## API Routes

| Endpoint | Method | Parameters | Source |
|---|---|---|---|
| `/api/climate` | GET | `lat`, `lng` | Open-Meteo |
| `/api/earthquakes` | GET | — | USGS |
| `/api/geocode` | GET | `q` (search query) | Nominatim |

All routes use Next.js Route Handlers with response caching (`revalidate`).

---

## Design System

The UI uses a **mission-control dark theme** inspired by satellite telemetry dashboards.

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#03080e` | Page background |
| `--bg-card` | `#0b1422` | Cards & panels |
| `--accent-teal` | `#00c9a7` | Primary accent |
| `--accent-amber` | `#f59e0b` | Warnings / seismic |
| `--accent-violet` | `#8b5cf6` | Precipitation |
| `--font-syne` | Syne 800 | Headings / logo |
| `--font-mono` | Space Mono | Data labels / values |
| `--font-dm` | DM Sans | Body text |

---

## Future Enhancements

- [ ] Air quality index (AQI) layer via Open-AQ API
- [ ] Wind direction animated particles overlay
- [ ] Historical climate anomaly detection (30-year baseline)
- [ ] Wildfire risk heatmap (NASA FIRMS API)
- [ ] Offline PWA support
- [ ] CSV export for climate data
- [ ] Multi-location comparison mode

---

## Author

Built for internship at **IIIT Sri City**, Chittoor, Andhra Pradesh.
Domain: Geospatial Data Analytics + Climate Informatics

---

## License

MIT — free to use, modify, and distribute.

---

*Powered by open data. Built with Next.js + Leaflet + Recharts.*
