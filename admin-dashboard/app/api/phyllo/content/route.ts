import { getPhylloContent } from '@/lib/phyllo'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const accountId = req.nextUrl.searchParams.get('accountId')
  if (!accountId) {
    return NextResponse.json({ error: 'accountId is required' }, { status: 400 })
  }

  try {
    const data = await getPhylloContent(accountId)
    return NextResponse.json(data)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Phyllo content fetch failed'
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
