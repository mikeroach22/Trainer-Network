export const PHYLLO_BASE = process.env.NEXT_PUBLIC_PHYLLO_ENV === 'sandbox'
  ? 'https://api.sandbox.getphyllo.com/v1'
  : 'https://api.getphyllo.com/v1'

export const phylloAuth = () => ({
  Authorization: `Basic ${Buffer.from(
    `${process.env.PHYLLO_CLIENT_ID}:${process.env.PHYLLO_CLIENT_SECRET}`
  ).toString('base64')}`,
  'Content-Type': 'application/json',
})

export async function createPhylloUser(name: string, externalId: string) {
  const res = await fetch(`${PHYLLO_BASE}/users`, {
    method: 'POST',
    headers: phylloAuth(),
    body: JSON.stringify({ name, external_id: externalId }),
  })
  if (!res.ok) throw new Error(`Phyllo create user failed: ${res.status}`)
  return res.json()
}

export async function getPhylloSdkToken(phylloUserId: string) {
  const res = await fetch(`${PHYLLO_BASE}/sdk-tokens`, {
    method: 'POST',
    headers: phylloAuth(),
    body: JSON.stringify({
      user_id: phylloUserId,
      products: ['IDENTITY', 'IDENTITY.AUDIENCE', 'ENGAGEMENT'],
    }),
  })
  if (!res.ok) throw new Error(`Phyllo SDK token failed: ${res.status}`)
  return res.json()
}

export async function getPhylloAccounts(phylloUserId: string) {
  const res = await fetch(`${PHYLLO_BASE}/accounts?user_id=${phylloUserId}`, {
    headers: phylloAuth(),
  })
  if (!res.ok) throw new Error(`Phyllo get accounts failed: ${res.status}`)
  return res.json()
}

export async function getPhylloContent(accountId: string) {
  const res = await fetch(
    `${PHYLLO_BASE}/social/contents?account_id=${accountId}&limit=20`,
    { headers: phylloAuth() }
  )
  if (!res.ok) throw new Error(`Phyllo get content failed: ${res.status}`)
  return res.json()
}
