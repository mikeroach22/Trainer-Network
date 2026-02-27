import { getPhylloAccounts } from '@/lib/phyllo'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const phylloUserId = req.nextUrl.searchParams.get('phylloUserId')
  if (!phylloUserId) {
    return NextResponse.json({ error: 'phylloUserId is required' }, { status: 400 })
  }

  try {
    const data = await getPhylloAccounts(phylloUserId)
    return NextResponse.json(data)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Phyllo accounts fetch failed'
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
