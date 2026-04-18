import { ClimateData, Earthquake, GeocodedLocation } from './types'

// ─── Climate Data ─────────────────────────────────────────────────────────────
export async function fetchClimateData(lat: number, lng: number): Promise<ClimateData> {
  const res = await fetch(`/api/climate?lat=${lat}&lng=${lng}`)
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'Failed to fetch climate data')
  }
  return res.json()
}

// ─── Earthquake Data ──────────────────────────────────────────────────────────
export async function fetchEarthquakes(): Promise<Earthquake[]> {
  const res = await fetch('/api/earthquakes')
  if (!res.ok) throw new Error('Failed to fetch seismic data')
  return res.json()
}

// ─── Geocoding ────────────────────────────────────────────────────────────────
export async function geocodeLocation(query: string): Promise<GeocodedLocation[]> {
  const res = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error('Failed to geocode location')
  return res.json()
}
