const ADMIN_API_URL = process.env.EXPO_PUBLIC_SUPABASE_URL
  ? process.env.EXPO_PUBLIC_SUPABASE_URL.replace('.supabase.co', '')
  : ''

// For POC, Phyllo and Trackdesk calls go through the admin dashboard API routes.
// Set this to the URL where the admin dashboard is running.
const ADMIN_DASHBOARD_URL = __DEV__
  ? 'http://localhost:3000'
  : 'https://your-admin-dashboard.vercel.app'

export async function fetchPhylloSdkToken(userId: string, userName: string) {
  const res = await fetch(`${ADMIN_DASHBOARD_URL}/api/phyllo/sdk-token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, userName }),
  })
  if (!res.ok) throw new Error('Failed to get Phyllo SDK token')
  return res.json() as Promise<{ phylloUserId: string; sdkToken: string }>
}

export async function createTrainerAffiliate(trainerCampaignId: string) {
  const res = await fetch(
    `${ADMIN_DASHBOARD_URL}/api/trainers/${trainerCampaignId}/create-affiliate`,
    { method: 'POST' }
  )
  if (!res.ok) throw new Error('Failed to create affiliate link')
  return res.json() as Promise<{ affiliateId: string; trackingLink: string }>
}
