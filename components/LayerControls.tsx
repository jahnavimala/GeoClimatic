'use client'

import { Layers, Activity, MousePointerClick } from 'lucide-react'
import { MapLayer } from '@/lib/types'

interface LayerControlsProps {
  activeLayer: MapLayer
  onLayerChange: (layer: MapLayer) => void
  earthquakeCount: number
}

const LAYERS: {
  key: MapLayer
  label: string
  icon: React.ElementType
  color: string
  description: string
}[] = [
  {
    key: 'none',
    label: 'BASE MAP',
    icon: Layers,
    color: '#8ba3bd',
    description: 'Standard view',
  },
  {
    key: 'earthquakes',
    label: 'SEISMIC',
    icon: Activity,
    color: '#f59e0b',
    description: 'Global quakes (7d)',
  },
]

export default function LayerControls({
  activeLayer,
  onLayerChange,
  earthquakeCount,
}: LayerControlsProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 16,
        left: 16,
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      {/* Click hint */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          padding: '6px 12px',
          borderRadius: 7,
          background: 'rgba(3,8,14,0.88)',
          border: '1px solid var(--border)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <MousePointerClick size={11} style={{ color: 'var(--accent-teal)' }} />
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--text-muted)',
            letterSpacing: '0.14em',
          }}
        >
          CLICK MAP TO ANALYSE
        </span>
      </div>

      {/* Layer toggles */}
      <div
        style={{
          borderRadius: 9,
          overflow: 'hidden',
          background: 'rgba(7,13,24,0.90)',
          border: '1px solid var(--border)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {LAYERS.map((layer, i) => {
          const active = activeLayer === layer.key
          return (
            <button
              key={layer.key}
              onClick={() => onLayerChange(layer.key)}
              title={layer.description}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                width: '100%',
                padding: '9px 13px',
                background: active ? `${layer.color}15` : 'transparent',
                borderLeft: `2px solid ${active ? layer.color : 'transparent'}`,
                borderBottom: i < LAYERS.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              <layer.icon size={12} style={{ color: active ? layer.color : 'var(--text-muted)' }} />
              <div style={{ textAlign: 'left' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: active ? layer.color : 'var(--text-muted)',
                    letterSpacing: '0.12em',
                    lineHeight: 1,
                  }}
                >
                  {layer.label}
                  {layer.key === 'earthquakes' && earthquakeCount > 0 && (
                    <span
                      style={{
                        marginLeft: 5,
                        padding: '1px 4px',
                        borderRadius: 3,
                        background: '#f59e0b22',
                        color: '#f59e0b',
                        fontSize: 8,
                      }}
                    >
                      {earthquakeCount}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 8,
                    color: 'var(--text-muted)',
                    marginTop: 2,
                    letterSpacing: '0.08em',
                  }}
                >
                  {layer.description}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
