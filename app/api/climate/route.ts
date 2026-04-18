import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const lat = searchParams.get('lat')
  const lng = searchParams.get('lng')

  if (!lat || !lng) {
    return NextResponse.json({ error: 'Missing lat/lng parameters' }, { status: 400 })
  }

  const latNum = parseFloat(lat)
  const lngNum = parseFloat(lng)

  if (isNaN(latNum) || isNaN(lngNum)) {
    return NextResponse.json({ error: 'Invalid coordinates' }, { status: 400 })
  }

  try {
    const url = new URL('https://api.open-meteo.com/v1/forecast')
    url.searchParams.set('latitude', String(latNum))
    url.searchParams.set('longitude', String(lngNum))
    url.searchParams.set('current', [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'precipitation',
      'weathercode',
      'windspeed_10m',
      'winddirection_10m',
    ].join(','))
    url.searchParams.set('hourly', [
      'temperature_2m',
      'relative_humidity_2m',
      'precipitation',
      'windspeed_10m',
    ].join(','))
    url.searchParams.set('daily', [
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'windspeed_10m_max',
      'weathercode',
    ].join(','))
    url.searchParams.set('timezone', 'auto')
    url.searchParams.set('past_days', '7')
    url.searchParams.set('forecast_days', '7')

    const res = await fetch(url.toString(), {
      next: { revalidate: 1800 }, // Cache 30 minutes
    })

    if (!res.ok) {
      throw new Error(`Open-Meteo error: ${res.status}`)
    }

    const data = await res.json()

    const climate = {
      current: {
        temperature: data.current.temperature_2m,
        apparentTemp: data.current.apparent_temperature,
        humidity: data.current.relative_humidity_2m,
        windspeed: data.current.windspeed_10m,
        winddirection: data.current.winddirection_10m,
        precipitation: data.current.precipitation,
        weathercode: data.current.weathercode,
        time: data.current.time,
      },
      daily: (data.daily.time as string[]).map((date, i) => ({
        date,
        tempMax: data.daily.temperature_2m_max[i],
        tempMin: data.daily.temperature_2m_min[i],
        precipitation: data.daily.precipitation_sum[i] ?? 0,
        windspeed: data.daily.windspeed_10m_max[i],
        weathercode: data.daily.weathercode[i],
      })),
      hourly: (data.hourly.time as string[]).slice(0, 72).map((time, i) => ({
        time,
        temperature: data.hourly.temperature_2m[i],
        humidity: data.hourly.relative_humidity_2m[i],
        precipitation: data.hourly.precipitation[i] ?? 0,
        windspeed: data.hourly.windspeed_10m[i],
      })),
    }

    return NextResponse.json(climate)
  } catch (error) {
    console.error('[Climate API]', error)
    return NextResponse.json(
      { error: 'Failed to fetch climate data from Open-Meteo' },
      { status: 502 }
    )
  }
}
