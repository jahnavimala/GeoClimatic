import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')

  if (!q) {
    return NextResponse.json({ error: 'Missing query parameter' }, { status: 400 })
  }

  try {
    const url = new URL('https://nominatim.openstreetmap.org/search')
    url.searchParams.set('q', q)
    url.searchParams.set('format', 'json')
    url.searchParams.set('limit', '6')
    url.searchParams.set('addressdetails', '1')

    const res = await fetch(url.toString(), {
      headers: {
        'User-Agent': 'GeoClimatiQ/1.0 (IIIT Sri City Internship Project)',
        'Accept-Language': 'en',
      },
      next: { revalidate: 86400 }, // Cache 24 hours
    })

    if (!res.ok) {
      throw new Error(`Nominatim error: ${res.status}`)
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any[] = await res.json()

    const results = data.map((item) => ({
      name: item.display_name,
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
      country: item.address?.country ?? '',
      city:
        item.address?.city ||
        item.address?.town ||
        item.address?.village ||
        item.address?.county ||
        '',
      type: item.type,
    }))

    return NextResponse.json(results)
  } catch (error) {
    console.error('[Geocode API]', error)
    return NextResponse.json(
      { error: 'Failed to geocode location' },
      { status: 502 }
    )
  }
}
