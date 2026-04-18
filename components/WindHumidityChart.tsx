'use client'

import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts'
import { format, parseISO } from 'date-fns'
import { HourlyData } from '@/lib/types'

interface WindHumidityChartProps {
  data: HourlyData[]
  isLoading: boolean
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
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
        {payload.map((p: { name: string; value: number; color: string }, i: number) => (
          <div key={i} style={{ color: p.color, marginTop: i > 0 ? 2 : 0 }}>
            {p.name}: {p.value?.toFixed(1)}
            {p.name === 'Wind' ? ' km/h' : p.name === 'Humidity' ? '%' : ' mm'}
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function WindHumidityChart({ data, isLoading }: WindHumidityChartProps) {
  // Sample every 3 hours → 24 data points over 72h
  const chartData = data
    .filter((_, i) => i % 3 === 0)
    .slice(0, 24)
    .map((d) => ({
      time: format(parseISO(d.time), 'HH:mm'),
      Wind: d.windspeed,
      Humidity: d.humidity,
      Rain: d.precipitation,
    }))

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
          WIND · HUMIDITY · RAIN — 72H HOURLY
        </span>
      </div>

      {isLoading ? (
        <div className="skeleton" style={{ height: 140 }} />
      ) : data.length === 0 ? (
        <div
          style={{
            height: 140,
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
        <ResponsiveContainer width="100%" height={140}>
          <ComposedChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -22 }}>
            <defs>
              <linearGradient id="gradWind" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00c9a7" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#00c9a7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: 'var(--text-muted)', fontSize: 9, fontFamily: 'var(--font-mono)' }}
              axisLine={false}
              tickLine={false}
              interval={3}
            />
            <YAxis
              yAxisId="left"
              tick={{ fill: 'var(--text-muted)', fontSize: 9, fontFamily: 'var(--font-mono)' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: 'var(--text-muted)', fontSize: 9, fontFamily: 'var(--font-mono)' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              yAxisId="left"
              dataKey="Rain"
              fill="#8b5cf6"
              fillOpacity={0.5}
              radius={[2, 2, 0, 0]}
              maxBarSize={10}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="Wind"
              stroke="#00c9a7"
              strokeWidth={1.8}
              dot={false}
              activeDot={{ r: 3, fill: '#00c9a7', stroke: 'var(--bg-card)', strokeWidth: 2 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="Humidity"
              stroke="#3b82f6"
              strokeWidth={1.8}
              dot={false}
              strokeDasharray="5 3"
              activeDot={{ r: 3, fill: '#3b82f6', stroke: 'var(--bg-card)', strokeWidth: 2 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      )}

      {/* Legend */}
      <div
        style={{
          marginTop: 10,
          display: 'flex',
          gap: 14,
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
          color: 'var(--text-muted)',
        }}
      >
        <span>
          <span style={{ color: '#00c9a7' }}>── </span>Wind (km/h)
        </span>
        <span>
          <span style={{ color: '#3b82f6' }}>╌╌ </span>Humidity (%)
        </span>
        <span>
          <span style={{ color: '#8b5cf6' }}>■ </span>Rain (mm)
        </span>
      </div>
    </div>
  )
}
