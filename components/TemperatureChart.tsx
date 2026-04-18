'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from 'recharts'
import { format, parseISO } from 'date-fns'
import { DailyData } from '@/lib/types'

interface TemperatureChartProps {
  data: DailyData[]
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
        {payload[0] && (
          <div style={{ color: '#f59e0b' }}>
            ↑ Max: {payload[0].value?.toFixed(1)}°C
          </div>
        )}
        {payload[1] && (
          <div style={{ color: '#3b82f6', marginTop: 2 }}>
            ↓ Min: {payload[1].value?.toFixed(1)}°C
          </div>
        )}
        {payload[0] && payload[1] && (
          <div style={{ color: 'var(--text-muted)', marginTop: 4, fontSize: 10, borderTop: '1px solid var(--border)', paddingTop: 4 }}>
            Range: {(payload[0].value - payload[1].value).toFixed(1)}°C
          </div>
        )}
      </div>
    )
  }
  return null
}

export default function TemperatureChart({ data, isLoading }: TemperatureChartProps) {
  const chartData = data.map((d) => ({
    date: format(parseISO(d.date), 'MMM d'),
    max: d.tempMax,
    min: d.tempMin,
  }))

  // Average max for reference line
  const avgMax =
    data.length > 0
      ? data.reduce((s, d) => s + (d.tempMax ?? 0), 0) / data.length
      : null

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
          TEMPERATURE — 14-DAY RANGE
        </span>
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            { color: '#f59e0b', label: 'MAX' },
            { color: '#3b82f6', label: 'MIN' },
          ].map((l) => (
            <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div
                style={{
                  width: 8,
                  height: 3,
                  borderRadius: 2,
                  background: l.color,
                }}
              />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)' }}>
                {l.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Chart */}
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
          <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -22 }}>
            <defs>
              <linearGradient id="gradMax" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gradMin" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border-subtle)"
              vertical={false}
            />
            {avgMax !== null && (
              <ReferenceLine
                y={avgMax}
                stroke="#f59e0b"
                strokeDasharray="4 4"
                strokeOpacity={0.3}
              />
            )}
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
              tickFormatter={(v) => `${v}°`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="max"
              stroke="#f59e0b"
              strokeWidth={1.8}
              fill="url(#gradMax)"
              dot={false}
              activeDot={{ r: 4, fill: '#f59e0b', stroke: 'var(--bg-card)', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="min"
              stroke="#3b82f6"
              strokeWidth={1.8}
              fill="url(#gradMin)"
              dot={false}
              activeDot={{ r: 4, fill: '#3b82f6', stroke: 'var(--bg-card)', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
