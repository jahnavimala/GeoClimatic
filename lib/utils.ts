// ─── Weather Code Descriptions ────────────────────────────────────────────────
const WMO_CODES: Record<number, { label: string; icon: string }> = {
  0:  { label: 'Clear Sky',              icon: '☀️' },
  1:  { label: 'Mainly Clear',           icon: '🌤️' },
  2:  { label: 'Partly Cloudy',          icon: '⛅' },
  3:  { label: 'Overcast',              icon: '☁️' },
  45: { label: 'Foggy',                 icon: '🌫️' },
  48: { label: 'Rime Fog',              icon: '🌫️' },
  51: { label: 'Light Drizzle',         icon: '🌦️' },
  53: { label: 'Moderate Drizzle',      icon: '🌦️' },
  55: { label: 'Dense Drizzle',         icon: '🌧️' },
  61: { label: 'Slight Rain',           icon: '🌧️' },
  63: { label: 'Moderate Rain',         icon: '🌧️' },
  65: { label: 'Heavy Rain',            icon: '🌧️' },
  71: { label: 'Slight Snow',           icon: '🌨️' },
  73: { label: 'Moderate Snow',         icon: '❄️' },
  75: { label: 'Heavy Snow',            icon: '❄️' },
  77: { label: 'Snow Grains',           icon: '🌨️' },
  80: { label: 'Rain Showers',          icon: '🌦️' },
  81: { label: 'Moderate Showers',      icon: '🌦️' },
  82: { label: 'Violent Showers',       icon: '⛈️' },
  85: { label: 'Slight Snow Showers',   icon: '🌨️' },
  86: { label: 'Heavy Snow Showers',    icon: '🌨️' },
  95: { label: 'Thunderstorm',          icon: '⛈️' },
  96: { label: 'Thunderstorm + Hail',   icon: '⛈️' },
  99: { label: 'Thunderstorm + Heavy Hail', icon: '⛈️' },
}

export function getWeatherDescription(code: number): string {
  return WMO_CODES[code]?.label ?? 'Unknown Condition'
}

export function getWeatherIcon(code: number): string {
  return WMO_CODES[code]?.icon ?? '🌡️'
}

// ─── Earthquake Magnitude Color ───────────────────────────────────────────────
export function getMagnitudeColor(magnitude: number): string {
  if (magnitude < 3.0) return '#10b981' // green  – minor
  if (magnitude < 5.0) return '#f59e0b' // amber  – light
  if (magnitude < 7.0) return '#ef4444' // red    – moderate–strong
  return '#7c3aed'                       // purple – major+
}

export function getMagnitudeLabel(magnitude: number): string {
  if (magnitude < 3.0) return 'MINOR'
  if (magnitude < 5.0) return 'LIGHT'
  if (magnitude < 7.0) return magnitude < 6.0 ? 'MODERATE' : 'STRONG'
  if (magnitude < 8.0) return 'MAJOR'
  return 'GREAT'
}

// ─── Wind Direction Arrow ─────────────────────────────────────────────────────
export function getWindDirection(degrees: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  return dirs[Math.round(degrees / 45) % 8]
}

// ─── Number Formatting ────────────────────────────────────────────────────────
export function formatTemp(temp: number | undefined | null): string {
  if (temp == null) return '—'
  return `${temp.toFixed(1)}°C`
}

export function formatNumber(n: number | undefined | null, decimals = 1): string {
  if (n == null) return '—'
  return n.toFixed(decimals)
}

// ─── HEX → RGB (for CSS rgba) ────────────────────────────────────────────────
export function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r},${g},${b}`
}

// ─── Coordinate Formatting ────────────────────────────────────────────────────
export function formatCoords(lat: number, lng: number): string {
  const latStr = `${Math.abs(lat).toFixed(3)}°${lat >= 0 ? 'N' : 'S'}`
  const lngStr = `${Math.abs(lng).toFixed(3)}°${lng >= 0 ? 'E' : 'W'}`
  return `${latStr}, ${lngStr}`
}
