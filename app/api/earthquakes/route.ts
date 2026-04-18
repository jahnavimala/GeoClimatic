import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const now = new Date()
    const sevenDaysAgo = new Date(now)
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    const startTime = sevenDaysAgo.toISOString().split('T')[0]
    const endTime = now.toISOString().split('T')[0]

    const url = new URL('https://earthquake.usgs.gov/fdsnws/event/1/query')
    url.searchParams.set('format', 'geojson')
    url.searchParams.set('starttime', startTime)
    url.searchParams.set('endtime', endTime)
    url.searchParams.set('minmagnitude', '2.5')
    url.searchParams.set('limit', '150')
    url.searchParams.set('orderby', 'magnitude')

    const res = await fetch(url.toString(), {
      next: { revalidate: 3600 }, // Cache 1 hour
    })

    if (!res.ok) {
      throw new Error(`USGS error: ${res.status}`)
    }

    const data = await res.json()

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const earthquakes = data.features.map((feature: any) => ({
      id: feature.id,
      magnitude: feature.properties.mag,
      place: feature.properties.place,
      time: feature.properties.time,
      lat: feature.geometry.coordinates[1],
      lng: feature.geometry.coordinates[0],
      depth: feature.geometry.coordinates[2],
      url: feature.properties.url,
    }))

    return NextResponse.json(earthquakes)
  } catch (error) {
    console.error('[Earthquakes API]', error)
    return NextResponse.json(
      { error: 'Failed to fetch seismic data from USGS' },
      { status: 502 }
    )
  }
}
