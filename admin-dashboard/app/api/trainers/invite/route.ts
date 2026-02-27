import { supabaseAdmin } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { trainerEmail, campaignId } = await req.json()

  const { data: user, error: userError } = await supabaseAdmin
    .from('users')
    .select('id')
    .eq('email', trainerEmail)
    .single()

  if (userError || !user) {
    return NextResponse.json(
      { error: 'Trainer not found. They must register an account first.' },
      { status: 404 }
    )
  }

  const { data: existing } = await supabaseAdmin
    .from('trainer_campaigns')
    .select('id')
    .eq('trainer_id', user.id)
    .eq('campaign_id', campaignId)
    .single()

  if (existing) {
    return NextResponse.json(
      { error: 'Trainer is already invited to this campaign.' },
      { status: 409 }
    )
  }

  const { data, error } = await supabaseAdmin
    .from('trainer_campaigns')
    .insert({
      trainer_id: user.id,
      campaign_id: campaignId,
      status: 'invited',
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
