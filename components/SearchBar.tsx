'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, MapPin, X, Loader2 } from 'lucide-react'
import { Location } from '@/lib/types'

interface SearchBarProps {
  onSelect: (location: Location) => void
}

interface SearchResult {
  name: string
  lat: number
  lng: number
  country: string
  city: string
}

export default function SearchBar({ onSelect }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const search = useCallback(async (q: string) => {
    if (q.length < 2) {
      setResults([])
      setIsOpen(false)
      return
    }
    setIsSearching(true)
    try {
      const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`)
      const data: SearchResult[] = await res.json()
      setResults(data.slice(0, 5))
      setIsOpen(true)
    } catch {
      setResults([])
    } finally {
      setIsSearching(false)
    }
  }, [])

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => search(query), 420)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [query, search])

  const handleSelect = (result: SearchResult) => {
    const displayName = result.city || result.name.split(',')[0].trim()
    const location: Location = {
      lat: result.lat,
      lng: result.lng,
      name: displayName,
      country: result.country,
    }
    onSelect(location)
    setQuery(displayName)
    setIsOpen(false)
  }

  const handleClear = () => {
    setQuery('')
    setResults([])
    setIsOpen(false)
  }

  return (
    <div ref={wrapperRef} className="relative">
      {/* Input */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '9px 12px',
          borderRadius: 9,
          background: 'var(--bg-primary)',
          border: `1px solid ${isOpen ? 'rgba(0,201,167,0.4)' : 'var(--border)'}`,
          transition: 'border-color 0.2s',
        }}
      >
        <Search size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any city or location…"
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            fontFamily: 'var(--font-dm)',
            fontSize: 13,
            color: 'var(--text-primary)',
          }}
        />
        {isSearching && (
          <Loader2 size={13} style={{ color: 'var(--accent-teal)', flexShrink: 0 }} className="animate-spin" />
        )}
        {query && !isSearching && (
          <button onClick={handleClear} style={{ lineHeight: 0 }}>
            <X size={13} style={{ color: 'var(--text-muted)' }} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {isOpen && results.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            overflow: 'hidden',
            boxShadow: '0 12px 40px rgba(0,0,0,0.7)',
            zIndex: 9999,
          }}
        >
          {results.map((result, i) => (
            <button
              key={i}
              onClick={() => handleSelect(result)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                padding: '10px 14px',
                borderBottom: i < results.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = 'var(--bg-card-hover)')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = 'transparent')
              }
            >
              <MapPin
                size={11}
                style={{ color: 'var(--accent-teal)', marginTop: 3, flexShrink: 0 }}
              />
              <div style={{ overflow: 'hidden' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-dm)',
                    fontSize: 12,
                    color: 'var(--text-primary)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {result.name.split(',').slice(0, 3).join(', ')}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: 'var(--text-muted)',
                    marginTop: 2,
                  }}
                >
                  {result.lat.toFixed(4)}°, {result.lng.toFixed(4)}°
                  {result.country ? ` · ${result.country}` : ''}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {isOpen && results.length === 0 && !isSearching && query.length >= 2 && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: '12px 14px',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--text-muted)',
            zIndex: 9999,
          }}
        >
          No results found for &quot;{query}&quot;
        </div>
      )}
    </div>
  )
}
