'use client'

import { Globe2, Satellite, Clock } from 'lucide-react'
import { Location } from '@/lib/types'
import { formatCoords } from '@/lib/utils'
import { useEffect, useState } from 'react'

interface NavbarProps {
  location: Location | null
  isLoading: boolean
}

export default function Navbar({ location, isLoading }: NavbarProps) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toUTCString().replace('GMT', 'UTC').slice(0, 25)
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header
      style={{
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border)',
        flexShrink: 0,
      }}
    >
      <div className="flex items-center justify-between px-5 py-3">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              background: 'var(--accent-teal-dim)',
              border: '1px solid rgba(0,201,167,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Globe2 size={16} style={{ color: 'var(--accent-teal)' }} />
          </div>

          <div>
            <div
              style={{
                fontFamily: 'var(--font-syne)',
                fontWeight: 800,
                fontSize: 17,
                color: 'var(--text-primary)',
                letterSpacing: '0.03em',
                lineHeight: 1,
              }}
            >
              GeoClimati
              <span style={{ color: 'var(--accent-teal)' }}>Q</span>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                color: 'var(--text-muted)',
                letterSpacing: '0.18em',
                marginTop: 2,
              }}
            >
              GEOSPATIAL · CLIMATE INTELLIGENCE
            </div>
          </div>
        </div>

        {/* Center - Active Location */}
        <div className="hidden md:flex items-center gap-2">
          <Satellite size={11} style={{ color: 'var(--accent-teal)' }} />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'var(--text-secondary)',
              letterSpacing: '0.05em',
            }}
          >
            {location
              ? `${location.name} · ${formatCoords(location.lat, location.lng)}`
              : 'No location selected'}
          </span>
        </div>

        {/* Right - Status */}
        <div className="flex items-center gap-5">
          {/* Live indicator */}
          <div className="flex items-center gap-2">
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: isLoading ? 'var(--accent-amber)' : 'var(--accent-teal)',
                animation: isLoading ? 'none' : 'pulse-ring 2.5s infinite',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: isLoading ? 'var(--accent-amber)' : 'var(--accent-teal)',
                letterSpacing: '0.15em',
              }}
            >
              {isLoading ? 'FETCHING' : 'LIVE'}
            </span>
          </div>

          {/* UTC Clock */}
          <div className="hidden lg:flex items-center gap-1.5">
            <Clock size={10} style={{ color: 'var(--text-muted)' }} />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--text-muted)',
                letterSpacing: '0.06em',
              }}
            >
              {time}
            </span>
          </div>

          {/* IIIT Badge */}
          <div
            style={{
              padding: '3px 10px',
              borderRadius: 6,
              background: 'var(--accent-teal-dim)',
              border: '1px solid rgba(0,201,167,0.25)',
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: 'var(--accent-teal)',
              letterSpacing: '0.12em',
              whiteSpace: 'nowrap',
            }}
          >
            IIIT SRI CITY
          </div>
        </div>
      </div>
    </header>
  )
}
