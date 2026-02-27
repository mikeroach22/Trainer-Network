import { getConversions } from '@/lib/trackdesk'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const affiliateId = req.nextUrl.searchParams.get('affiliateId')
  if (!affiliateId) {
    return NextResponse.json({ error: 'affiliateId is required' }, { status: 400 })
  }

  try {
    const data = await getConversions(affiliateId)
    return NextResponse.json(data)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Trackdesk conversions fetch failed'
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
