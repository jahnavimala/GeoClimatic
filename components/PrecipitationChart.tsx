'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from 'recharts'
import { format, parseISO, isToday } from 'date-fns'
import { DailyData } from '@/lib/types'

interface PrecipitationChartProps {
  data: DailyData[]
  isLoading: boolean
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const value = payload[0]?.value ?? 0
    const intensity =
      value === 0 ? 'None'
      : value < 1  ? 'Trace'
      : value < 5  ? 'Light'
      : value < 20 ? 'Moderate'
      : value < 50 ? 'Heavy'
      : 'Extreme'

    return (
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          padding: '8px 12px',
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        }}
      >
        <div style={{ color: 'var(--text-muted)', marginBottom: 5, fontSize: 10 }}>{label}</div>
        <div style={{ color: '#8b5cf6' }}>{value.toFixed(2)} mm</div>
        <div style={{ color: 'var(--text-muted)', fontSize: 10, marginTop: 3 }}>{intensity}</div>
      </div>
    )
  }
  return null
}

export default function PrecipitationChart({ data, isLoading }: PrecipitationChartProps) {
  const chartData = data.map((d) => ({
    date: format(parseISO(d.date), 'MMM d'),
    rawDate: d.date,
    precipitation: d.precipitation ?? 0,
  }))

  const maxPrecip = Math.max(...chartData.map((d) => d.precipitation), 0.01)

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        padding: '14px 16px',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--text-muted)',
            letterSpacing: '0.16em',
          }}
        >
          PRECIPITATION — 14-DAY SUM
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#8b5cf6' }}>
          mm / day
        </span>
      </div>

      {isLoading ? (
        <div className="skeleton" style={{ height: 120 }} />
      ) : data.length === 0 ? (
        <div
          style={{
            height: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--text-muted)',
          }}
        >
          No data — select a location
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -22 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border-subtle)"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fill: 'var(--text-muted)', fontSize: 9, fontFamily: 'var(--font-mono)' }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fill: 'var(--text-muted)', fontSize: 9, fontFamily: 'var(--font-mono)' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(139,92,246,0.06)' }} />
            <Bar dataKey="precipitation" radius={[3, 3, 0, 0]} maxBarSize={28}>
              {chartData.map((entry, i) => {
                const opacity = 0.35 + 0.65 * (entry.precipitation / maxPrecip)
                const isCurrentDay = isToday(parseISO(entry.rawDate))
                return (
                  <Cell
                    key={i}
                    fill={isCurrentDay ? '#00c9a7' : '#8b5cf6'}
                    fillOpacity={isCurrentDay ? 0.9 : opacity}
                  />
                )
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}

      {/* Legend note */}
      <div
        style={{
          marginTop: 8,
          display: 'flex',
          gap: 12,
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
          color: 'var(--text-muted)',
        }}
      >
        <span style={{ color: '#00c9a7' }}>■</span> Today
        <span style={{ color: '#8b5cf6' }}>■</span> Other days
        <span style={{ marginLeft: 'auto' }}>
          Total: {chartData.reduce((s, d) => s + d.precipitation, 0).toFixed(1)} mm
        </span>
      </div>
    </div>
  )
}
