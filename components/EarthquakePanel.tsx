'use client'

import { Activity, ExternalLink, TrendingUp } from 'lucide-react'
import { Earthquake } from '@/lib/types'
import { getMagnitudeColor, getMagnitudeLabel, hexToRgb } from '@/lib/utils'

interface EarthquakePanelProps {
  earthquakes: Earthquake[]
  isLoading: boolean
}

function MagnitudeBadge({ magnitude }: { magnitude: number }) {
  const color = getMagnitudeColor(magnitude)
  return (
    <div
      style={{
        width: 46,
        height: 46,
        borderRadius: 10,
        background: `rgba(${hexToRgb(color)}, 0.12)`,
        border: `1px solid rgba(${hexToRgb(color)}, 0.35)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color, lineHeight: 1 }}>
        {magnitude.toFixed(1)}
      </span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 7, color, marginTop: 2, letterSpacing: '0.08em' }}>
        M
      </span>
    </div>
  )
}

// Summary stats row
function SummaryStats({ earthquakes }: { earthquakes: Earthquake[] }) {
  const major = earthquakes.filter((e) => e.magnitude >= 6).length
  const moderate = earthquakes.filter((e) => e.magnitude >= 4 && e.magnitude < 6).length
  const avgDepth =
    earthquakes.length > 0
      ? earthquakes.reduce((s, e) => s + e.depth, 0) / earthquakes.length
      : 0

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 8,
        marginBottom: 14,
      }}
    >
      {[
        { label: 'TOTAL', value: earthquakes.length, color: 'var(--text-primary)' },
        { label: 'M6.0+', value: major, color: '#ef4444' },
        { label: 'AVG DEPTH', value: `${avgDepth.toFixed(0)}km`, color: '#8b5cf6' },
      ].map((s) => (
        <div
          key={s.label}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '8px 10px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: s.color }}>
            {s.value}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-muted)', marginTop: 3, letterSpacing: '0.12em' }}>
            {s.label}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function EarthquakePanel({ earthquakes, isLoading }: EarthquakePanelProps) {
  const sorted = [...earthquakes].sort((a, b) => b.magnitude - a.magnitude)

  return (
    <div style={{ padding: 16 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 7,
            background: 'var(--accent-amber-dim)',
            border: '1px solid rgba(245,158,11,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Activity size={13} style={{ color: 'var(--accent-amber)' }} />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-secondary)', letterSpacing: '0.14em' }}>
            GLOBAL SEISMIC EVENTS
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>
            Past 7 days · M2.5+ · USGS
          </div>
        </div>
      </div>

      {/* Magnitude legend */}
      <div
        style={{
          display: 'flex',
          gap: 10,
          marginBottom: 14,
          flexWrap: 'wrap',
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
        }}
      >
        {[
          { color: '#10b981', label: 'Minor (<3)' },
          { color: '#f59e0b', label: 'Light (3–5)' },
          { color: '#ef4444', label: 'Moderate (5–7)' },
          { color: '#7c3aed', label: 'Major (7+)' },
        ].map((l) => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: l.color }} />
            {l.label}
          </div>
        ))}
      </div>

      {/* Loading */}
      {isLoading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[...Array(8)].map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 60, borderRadius: 10 }} />
          ))}
        </div>
      ) : earthquakes.length === 0 ? (
        <div
          style={{
            padding: 24,
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            color: 'var(--text-muted)',
          }}
        >
          <TrendingUp size={28} style={{ margin: '0 auto 10px', color: 'var(--border)' }} />
          <div>No seismic events found</div>
          <div style={{ fontSize: 10, marginTop: 5 }}>or data is still loading</div>
        </div>
      ) : (
        <>
          <SummaryStats earthquakes={earthquakes} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {sorted.map((eq) => (
              <div
                key={eq.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                }}
              >
                <MagnitudeBadge magnitude={eq.magnitude} />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-dm)',
                      fontSize: 11,
                      color: 'var(--text-primary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      fontWeight: 500,
                    }}
                  >
                    {eq.place}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 9,
                      color: 'var(--text-muted)',
                      marginTop: 3,
                      display: 'flex',
                      gap: 8,
                    }}
                  >
                    <span>{new Date(eq.time).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</span>
                    <span>·</span>
                    <span>{eq.depth.toFixed(0)}km depth</span>
                    <span>·</span>
                    <span style={{ color: getMagnitudeColor(eq.magnitude) }}>
                      {getMagnitudeLabel(eq.magnitude)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
