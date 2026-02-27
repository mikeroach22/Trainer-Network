import { supabaseAdmin } from '@/lib/supabase'
import { createAffiliate, buildTrackingLink } from '@/lib/trackdesk'
import { NextResponse } from 'next/server'

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const { data: tc, error: tcError } = await supabaseAdmin
    .from('trainer_campaigns')
    .select('*, campaigns(*), users(name, email)')
    .eq('id', id)
    .single()

  if (tcError || !tc) {
    return NextResponse.json(
      { error: 'Trainer campaign record not found.' },
      { status: 404 }
    )
  }

  if (tc.trackdesk_affiliate_id && tc.tracking_link) {
    return NextResponse.json({
      affiliateId: tc.trackdesk_affiliate_id,
      trackingLink: tc.tracking_link,
    })
  }

  try {
    const affiliateId = await createAffiliate({
      name: tc.users.name,
      email: tc.users.email,
      trainerId: tc.trainer_id,
    })

    const trackingLink = await buildTrackingLink(
      affiliateId,
      tc.campaigns.trackdesk_offer_id
    )

    await supabaseAdmin
      .from('trainer_campaigns')
      .update({
        trackdesk_affiliate_id: affiliateId,
        tracking_link: trackingLink,
      })
      .eq('id', id)

    return NextResponse.json({ affiliateId, trackingLink })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Trackdesk integration failed'
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
