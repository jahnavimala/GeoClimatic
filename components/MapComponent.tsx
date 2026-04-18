'use client'

import { useEffect, useRef } from 'react'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMapEvents,
  ZoomControl,
  useMap,
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import { Location, Earthquake, MapLayer } from '@/lib/types'
import { getMagnitudeColor, getMagnitudeLabel, formatCoords } from '@/lib/utils'

// Fix Leaflet default icon broken in Webpack / Next.js
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// ─── Sub-components ───────────────────────────────────────────────────────────

function MapClickHandler({
  onLocationSelect,
}: {
  onLocationSelect: (lat: number, lng: number) => void
}) {
  useMapEvents({
    click: (e) => {
      onLocationSelect(e.latlng.lat, e.latlng.lng)
    },
  })
  return null
}

function FlyToLocation({ location }: { location: Location | null }) {
  const map = useMap()
  const prevRef = useRef<Location | null>(null)

  useEffect(() => {
    if (!location) return
    if (
      prevRef.current?.lat === location.lat &&
      prevRef.current?.lng === location.lng
    )
      return
    prevRef.current = location
    map.flyTo([location.lat, location.lng], Math.max(map.getZoom(), 7), {
      duration: 1.4,
    })
  }, [location, map])

  return null
}

// ─── Popup content renderer ───────────────────────────────────────────────────
function locationPopupHTML(loc: Location): string {
  return `
    <div style="font-family:Space Mono,monospace;padding:10px 14px;min-width:160px">
      <div style="color:#00c9a7;font-size:12px;font-weight:700;margin-bottom:6px">
        📍 ${loc.name}
      </div>
      <div style="color:#8ba3bd;font-size:10px;letter-spacing:0.06em">
        ${loc.lat.toFixed(5)}°, ${loc.lng.toFixed(5)}°
      </div>
      <div style="margin-top:8px;padding-top:8px;border-top:1px solid #1a2d45;color:#3f5870;font-size:9px;letter-spacing:0.1em">
        CLIMATE DATA LOADED →
      </div>
    </div>
  `
}

function earthquakePopupHTML(eq: Earthquake): string {
  const color = getMagnitudeColor(eq.magnitude)
  return `
    <div style="font-family:Space Mono,monospace;padding:10px 14px;min-width:180px">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
        <span style="color:${color};font-size:16px;font-weight:700">M${eq.magnitude.toFixed(1)}</span>
        <span style="color:${color};font-size:9px;letter-spacing:0.1em">${getMagnitudeLabel(eq.magnitude)}</span>
      </div>
      <div style="color:#dde6f0;font-size:11px;margin-bottom:6px">${eq.place}</div>
      <div style="color:#8ba3bd;font-size:9px">Depth: ${eq.depth.toFixed(0)} km</div>
      <div style="color:#3f5870;font-size:9px;margin-top:4px">
        ${new Date(eq.time).toLocaleString('en-GB')}
      </div>
      <div style="margin-top:8px;padding-top:8px;border-top:1px solid #1a2d45">
        <div style="color:#3f5870;font-size:9px;letter-spacing:0.08em">
          ${eq.lat.toFixed(3)}°, ${eq.lng.toFixed(3)}°
        </div>
      </div>
    </div>
  `
}

// ─── Main Component ───────────────────────────────────────────────────────────

interface MapComponentProps {
  selectedLocation: Location | null
  earthquakes: Earthquake[]
  activeLayer: MapLayer
  onLocationSelect: (lat: number, lng: number) => void
}

export default function MapComponent({
  selectedLocation,
  earthquakes,
  activeLayer,
  onLocationSelect,
}: MapComponentProps) {
  return (
    <MapContainer
      center={[13.647, 79.401]}
      zoom={5}
      style={{ height: '100%', width: '100%' }}
      zoomControl={false}
    >
      {/* CartoDB Dark Matter tiles */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        subdomains="abcd"
        maxZoom={20}
      />

      <ZoomControl position="bottomright" />
      <MapClickHandler onLocationSelect={onLocationSelect} />
      <FlyToLocation location={selectedLocation} />

      {/* Selected location marker */}
      {selectedLocation && (
        <CircleMarker
          center={[selectedLocation.lat, selectedLocation.lng]}
          radius={10}
          pathOptions={{
            color: '#00c9a7',
            fillColor: '#00c9a7',
            fillOpacity: 0.25,
            weight: 2,
          }}
        >
          <Popup
            className="geo-popup"
            closeButton={false}
          >
            <div
              dangerouslySetInnerHTML={{ __html: locationPopupHTML(selectedLocation) }}
            />
          </Popup>
        </CircleMarker>
      )}

      {/* Pulse ring for selected location */}
      {selectedLocation && (
        <CircleMarker
          center={[selectedLocation.lat, selectedLocation.lng]}
          radius={18}
          pathOptions={{
            color: '#00c9a7',
            fillColor: 'transparent',
            fillOpacity: 0,
            weight: 1,
            opacity: 0.35,
            dashArray: '4 6',
          }}
          interactive={false}
        />
      )}

      {/* Earthquake markers */}
      {activeLayer === 'earthquakes' &&
        earthquakes.map((eq) => {
          const color = getMagnitudeColor(eq.magnitude)
          const radius = Math.max(5, eq.magnitude * 2.2)
          return (
            <CircleMarker
              key={eq.id}
              center={[eq.lat, eq.lng]}
              radius={radius}
              pathOptions={{
                color: color,
                fillColor: color,
                fillOpacity: 0.55,
                weight: 1,
              }}
            >
              <Popup className="geo-popup" closeButton={false}>
                <div
                  dangerouslySetInnerHTML={{ __html: earthquakePopupHTML(eq) }}
                />
              </Popup>
            </CircleMarker>
          )
        })}
    </MapContainer>
  )
}
