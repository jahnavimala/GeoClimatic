'use client'

import { Thermometer, Droplets, Wind, CloudRain, Navigation } from 'lucide-react'
import { ClimateData } from '@/lib/types'
import { getWeatherDescription, getWeatherIcon, getWindDirection } from '@/lib/utils'

interface StatsCardsProps {
  data: ClimateData | null
  isLoading: boolean
}

interface StatCardProps {
  label: string
  value: number | undefined | null
  unit: string
  accentColor: string
  icon: React.ElementType
  decimals?: number
  sub?: string
}

function StatCard({ label, value, unit, accentColor, icon: Icon, decimals = 1, sub }: StatCardProps) {
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        padding: '12px 14px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at top right, ${accentColor}18, transparent 65%)`,
          pointerEvents: 'none',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--text-muted)',
            letterSpacing: '0.16em',
          }}
        >
          {label}
        </span>
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: 6,
            background: `${accentColor}18`,
            border: `1px solid ${accentColor}30`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon size={11} style={{ color: accentColor }} />
        </div>
      </div>

      {value == null ? (
        <div className="skeleton" style={{ height: 28, width: '70%' }} />
      ) : (
        <>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 22,
              fontWeight: 700,
              color: 'var(--text-primary)',
              lineHeight: 1,
            }}
          >
            {value.toFixed(decimals)}
            <span style={{ fontSize: 12, color: accentColor, marginLeft: 3, fontWeight: 400 }}>
              {unit}
            </span>
          </div>
          {sub && (
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                color: 'var(--text-muted)',
                marginTop: 5,
                letterSpacing: '0.08em',
              }}
            >
              {sub}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default function StatsCards({ data, isLoading }: StatsCardsProps) {
  const cur = data?.current

  return (
    <div>
      {/* Weather Condition Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 14px',
          marginBottom: 12,
          borderRadius: 10,
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
        }}
      >
        {isLoading ? (
          <>
            <div className="skeleton" style={{ width: 28, height: 28, borderRadius: 6, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div className="skeleton" style={{ height: 13, width: '60%', marginBottom: 6 }} />
              <div className="skeleton" style={{ height: 10, width: '40%' }} />
            </div>
          </>
        ) : cur ? (
          <>
            <span style={{ fontSize: 26, lineHeight: 1 }}>{getWeatherIcon(cur.weathercode)}</span>
            <div>
              <div style={{ fontFamily: 'var(--font-dm)', fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>
                {getWeatherDescription(cur.weathercode)}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>
                Feels like {cur.apparentTemp?.toFixed(1)}°C
                {cur.winddirection != null && ` · Wind ${getWindDirection(cur.winddirection)}`}
              </div>
            </div>
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9,
                  color: 'var(--text-muted)',
                  letterSpacing: '0.12em',
                }}
              >
                UPDATED
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent-teal)', marginTop: 2 }}>
                {cur.time ? new Date(cur.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}
              </div>
            </div>
          </>
        ) : (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
            Click on the map to load climate data
          </span>
        )}
      </div>

      {/* 2×2 Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <StatCard
          label="TEMPERATURE"
          icon={Thermometer}
          accentColor="#f59e0b"
          unit="°C"
          value={isLoading ? null : cur?.temperature}
          sub={cur ? `APPARENT ${cur.apparentTemp?.toFixed(1)}°C` : undefined}
        />
        <StatCard
          label="HUMIDITY"
          icon={Droplets}
          accentColor="#3b82f6"
          unit="%"
          value={isLoading ? null : cur?.humidity}
          decimals={0}
          sub={cur ? (cur.humidity > 70 ? 'HIGH MOISTURE' : cur.humidity < 30 ? 'DRY AIR' : 'COMFORTABLE') : undefined}
        />
        <StatCard
          label="WIND SPEED"
          icon={Wind}
          accentColor="#00c9a7"
          unit="km/h"
          value={isLoading ? null : cur?.windspeed}
          sub={cur?.winddirection != null ? `DIR ${getWindDirection(cur.winddirection)} · ${cur.winddirection.toFixed(0)}°` : undefined}
        />
        <StatCard
          label="PRECIPITATION"
          icon={CloudRain}
          accentColor="#8b5cf6"
          unit="mm"
          value={isLoading ? null : cur?.precipitation}
          sub={cur ? (cur.precipitation > 0 ? 'ACTIVE RAINFALL' : 'NO RAIN') : undefined}
        />
      </div>
    </div>
  )
}
