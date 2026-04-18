// ─── Location ─────────────────────────────────────────────────────────────────
export interface Location {
  lat: number
  lng: number
  name: string
  country?: string
}

// ─── Weather / Climate ────────────────────────────────────────────────────────
export interface CurrentWeather {
  temperature: number
  apparentTemp: number
  humidity: number
  windspeed: number
  winddirection: number
  precipitation: number
  weathercode: number
  time: string
}

export interface DailyData {
  date: string
  tempMax: number
  tempMin: number
  precipitation: number
  windspeed: number
  weathercode: number
}

export interface HourlyData {
  time: string
  temperature: number
  humidity: number
  windspeed: number
  precipitation: number
}

export interface ClimateData {
  current: CurrentWeather
  daily: DailyData[]
  hourly: HourlyData[]
}

// ─── Geospatial Events ────────────────────────────────────────────────────────
export interface Earthquake {
  id: string
  magnitude: number
  place: string
  time: number
  lat: number
  lng: number
  depth: number
}

export interface GeocodedLocation {
  name: string
  lat: number
  lng: number
  country?: string
  city?: string
}

// ─── Map Layers ───────────────────────────────────────────────────────────────
export type MapLayer = 'none' | 'earthquakes'

export type ActiveTab = 'dashboard' | 'seismic'
