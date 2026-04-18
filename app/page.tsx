'use client'

import { useState, useEffect, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { Loader2 } from 'lucide-react'

import Navbar from '@/components/Navbar'
import SearchBar from '@/components/SearchBar'
import StatsCards from '@/components/StatsCards'
import TemperatureChart from '@/components/TemperatureChart'
import PrecipitationChart from '@/components/PrecipitationChart'
import WindHumidityChart from '@/components/WindHumidityChart'
import LayerControls from '@/components/LayerControls'
import EarthquakePanel from '@/components/EarthquakePanel'

import { Location, ClimateData, Earthquake, MapLayer, ActiveTab } from '@/lib/types'
import { fetchClimateData, fetchEarthquakes } from '@/lib/api'
import { formatCoords } from '@/lib/utils'

// ─── Dynamic Map (no SSR — Leaflet requires browser APIs) ─────────────────────
const GeoMap = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => <MapPlaceholder />,
})

function MapPlaceholder() {
  return (
    <div
      className="dot-grid"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        gap: 14,
        background: 'var(--bg-primary)',
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          border: '2px solid var(--accent-teal)',
          borderTopColor: 'transparent',
          animation: 'spin 0.9s linear infinite',
        }}
      />
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: 'var(--text-muted)',
          letterSpacing: '0.18em',
        }}
      >
        INITIALISING MAP ENGINE
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

// ─── Default: IIIT Sri City, Andhra Pradesh ───────────────────────────────────
const DEFAULT_LOCATION: Location = {
  lat: 13.647,
  lng: 79.401,
  name: 'IIIT Sri City',
  country: 'India',
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [selectedLocation, setSelectedLocation] = useState<Location>(DEFAULT_LOCATION)
  const [climateData, setClimateData] = useState<ClimateData | null>(null)
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([])
  const [activeLayer, setActiveLayer] = useState<MapLayer>('none')
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard')
  const [isLoadingClimate, setIsLoadingClimate] = useState(false)
  const [isLoadingEq, setIsLoadingEq] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // ── Load climate for a location ──────────────────────────────────────────
  const loadClimate = useCallback(async (location: Location) => {
    setIsLoadingClimate(true)
    setError(null)
    try {
      const data = await fetchClimateData(location.lat, location.lng)
      setClimateData(data)
    } catch {
      setError('Could not load climate data. Check your connection and try again.')
    } finally {
      setIsLoadingClimate(false)
    }
  }, [])

  // ── Load global earthquake data ───────────────────────────────────────────
  const loadEarthquakes = useCallback(async () => {
    setIsLoadingEq(true)
    try {
      const data = await fetchEarthquakes()
      setEarthquakes(data)
    } catch {
      console.warn('Earthquake data unavailable')
    } finally {
      setIsLoadingEq(false)
    }
  }, [])

  // ── Initial load ──────────────────────────────────────────────────────────
  useEffect(() => {
    loadClimate(DEFAULT_LOCATION)
    loadEarthquakes()
  }, [loadClimate, loadEarthquakes])

  // ── Map click → pick new location ─────────────────────────────────────────
  const handleMapClick = useCallback(
    (lat: number, lng: number) => {
      const location: Location = {
        lat,
        lng,
        name: formatCoords(lat, lng),
      }
      setSelectedLocation(location)
      loadClimate(location)
    },
    [loadClimate]
  )

  // ── Search result → pick new location ────────────────────────────────────
  const handleSearchSelect = useCallback(
    (location: Location) => {
      setSelectedLocation(location)
      loadClimate(location)
    },
    [loadClimate]
  )

  // ── Seismic layer toggle helper ───────────────────────────────────────────
  const handleLayerChange = useCallback((layer: MapLayer) => {
    setActiveLayer(layer)
    if (layer === 'earthquakes') setActiveTab('seismic')
  }, [])

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
      }}
    >
      {/* ── Navbar ────────────────────────────────────────────────────────── */}
      <Navbar location={selectedLocation} isLoading={isLoadingClimate} />

      {/* ── Main Content ──────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* ── MAP AREA ──────────────────────────────────────────────────── */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <GeoMap
            selectedLocation={selectedLocation}
            earthquakes={earthquakes}
            activeLayer={activeLayer}
            onLocationSelect={handleMapClick}
          />

          {/* Layer controls overlay */}
          <LayerControls
            activeLayer={activeLayer}
            onLayerChange={handleLayerChange}
            earthquakeCount={earthquakes.length}
          />

          {/* Bottom-left coordinates bar */}
          <div
            style={{
              position: 'absolute',
              bottom: 30,
              left: 16,
              zIndex: 1000,
              padding: '5px 12px',
              borderRadius: 6,
              background: 'rgba(3,8,14,0.88)',
              border: '1px solid var(--border)',
              backdropFilter: 'blur(10px)',
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              color: 'var(--text-muted)',
              letterSpacing: '0.08em',
            }}
          >
            {formatCoords(selectedLocation.lat, selectedLocation.lng)}
            {selectedLocation.country && (
              <span style={{ color: 'var(--accent-teal)', marginLeft: 8 }}>
                {selectedLocation.country}
              </span>
            )}
          </div>
        </div>

        {/* ── SIDEBAR ───────────────────────────────────────────────────── */}
        <div
          style={{
            width: 388,
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            borderLeft: '1px solid var(--border)',
            background: 'var(--bg-secondary)',
            overflow: 'hidden',
          }}
        >
          {/* Search */}
          <div
            style={{
              padding: '14px 16px',
              borderBottom: '1px solid var(--border)',
              flexShrink: 0,
            }}
          >
            <SearchBar onSelect={handleSearchSelect} />
          </div>

          {/* Tabs */}
          <div
            style={{
              display: 'flex',
              borderBottom: '1px solid var(--border)',
              flexShrink: 0,
            }}
          >
            {(
              [
                { key: 'dashboard', label: 'CLIMATE DATA', activeColor: 'var(--accent-teal)' },
                {
                  key: 'seismic',
                  label: `SEISMIC (${earthquakes.length})`,
                  activeColor: 'var(--accent-amber)',
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  flex: 1,
                  padding: '11px 8px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  letterSpacing: '0.12em',
                  color: activeTab === tab.key ? tab.activeColor : 'var(--text-muted)',
                  borderBottom: `2px solid ${activeTab === tab.key ? tab.activeColor : 'transparent'}`,
                  background: 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.18s',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Panel content */}
          <div
            className="custom-scrollbar"
            style={{ flex: 1, overflowY: 'auto' }}
          >
            {activeTab === 'dashboard' ? (
              <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>

                {/* Error banner */}
                {error && (
                  <div
                    style={{
                      padding: '10px 14px',
                      borderRadius: 8,
                      background: 'rgba(239,68,68,0.08)',
                      border: '1px solid rgba(239,68,68,0.25)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: '#ef4444',
                    }}
                  >
                    ⚠ {error}
                  </div>
                )}

                <StatsCards data={climateData} isLoading={isLoadingClimate} />

                <TemperatureChart
                  data={climateData?.daily ?? []}
                  isLoading={isLoadingClimate}
                />

                <PrecipitationChart
                  data={climateData?.daily ?? []}
                  isLoading={isLoadingClimate}
                />

                <WindHumidityChart
                  data={climateData?.hourly ?? []}
                  isLoading={isLoadingClimate}
                />

                {/* Data source credits */}
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: 8,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 8,
                      color: 'var(--text-muted)',
                      letterSpacing: '0.12em',
                      marginBottom: 6,
                    }}
                  >
                    DATA SOURCES
                  </div>
                  {[
                    { label: 'Weather/Climate', source: 'Open-Meteo API', url: 'https://open-meteo.com' },
                    { label: 'Seismic Events', source: 'USGS Earthquake API', url: 'https://earthquake.usgs.gov' },
                    { label: 'Geocoding', source: 'Nominatim / OSM', url: 'https://nominatim.openstreetmap.org' },
                    { label: 'Map Tiles', source: 'CartoDB Dark Matter', url: 'https://carto.com' },
                  ].map((d) => (
                    <div key={d.label} style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)' }}>
                        {d.label}
                      </span>
                      <a
                        href={d.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 9,
                          color: 'var(--accent-teal)',
                          textDecoration: 'none',
                        }}
                      >
                        {d.source}
                      </a>
                    </div>
                  ))}
                </div>

              </div>
            ) : (
              <EarthquakePanel
                earthquakes={earthquakes}
                isLoading={isLoadingEq}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
