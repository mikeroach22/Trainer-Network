const TRACKDESK_BASE = 'https://api.trackdesk.com'

const authHeader = () => ({
  Authorization: `Bearer ${process.env.TRACKDESK_API_TOKEN}`,
  'Content-Type': 'application/json',
})

export async function createAffiliate(trainer: {
  name: string
  email: string
  trainerId: string
}) {
  const res = await fetch(
    `${TRACKDESK_BASE}/api/node/affiliates/v1/register-with-user`,
    {
      method: 'POST',
      headers: authHeader(),
      body: JSON.stringify({
        email: trainer.email,
        name: trainer.name,
        password: crypto.randomUUID(),
        publicId: trainer.trainerId,
        status: 'ACCOUNT_STATUS_ENABLED',
        shouldSendWelcomeEmail: false,
      }),
    }
  )
  if (!res.ok) throw new Error(`Trackdesk create affiliate failed: ${res.status}`)
  const data = await res.json()
  return data.id as string
}

export async function buildTrackingLink(affiliateId: string, offerId: string) {
  const res = await fetch(
    `${TRACKDESK_BASE}/api/node/tracking-links/v1/build`,
    {
      method: 'POST',
      headers: authHeader(),
      body: JSON.stringify({
        sourceId: affiliateId,
        offerId,
        target: 'direct',
      }),
    }
  )
  if (!res.ok) throw new Error(`Trackdesk build link failed: ${res.status}`)
  const data = await res.json()
  return data.linkUrl as string
}

export async function getConversions(affiliateId: string) {
  const res = await fetch(
    `${TRACKDESK_BASE}/api/node/reporting/v1/conversions?affiliateId=${affiliateId}`,
    { headers: authHeader() }
  )
  if (!res.ok) throw new Error(`Trackdesk get conversions failed: ${res.status}`)
  return res.json()
}
