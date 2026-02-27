import { supabaseAdmin } from '@/lib/supabase'
import { createPhylloUser, getPhylloSdkToken } from '@/lib/phyllo'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { userId, userName } = await req.json()

  try {
    const { id: phylloUserId } = await createPhylloUser(userName, userId)

    const { sdk_token } = await getPhylloSdkToken(phylloUserId)

    await supabaseAdmin
      .from('users')
      .update({ phyllo_user_id: phylloUserId })
      .eq('id', userId)

    return NextResponse.json({ phylloUserId, sdkToken: sdk_token })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Phyllo SDK token failed'
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
