'use client'

import { useState } from 'react'

interface TrainerCampaign {
  id: string
  trainer_id: string
  status: string
  tracking_link: string | null
  trackdesk_affiliate_id: string | null
  phyllo_account_id: string | null
  ftc_acknowledged: boolean
  contract_signed: boolean
  post_compliant: boolean
  flat_fee_paid: boolean
  total_earnings: number
  users: { id: string; name: string; email: string }
}

interface Props {
  trainerCampaigns: TrainerCampaign[]
  campaignId: string
  onRefresh: () => void
}

export default function TrainerStatusTable({ trainerCampaigns, campaignId, onRefresh }: Props) {
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviting, setInviting] = useState(false)
  const [generatingLink, setGeneratingLink] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const statusColor = (status: string) => {
    switch (status) {
      case 'accepted':
      case 'active': return 'bg-green-100 text-green-800'
      case 'invited': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-purple-100 text-purple-800'
      case 'declined': return 'bg-gray-100 text-gray-600'
      case 'non_compliant': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setInviting(true)
    try {
      const res = await fetch('/api/trainers/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trainerEmail: inviteEmail, campaignId }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setInviteEmail('')
      onRefresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to invite trainer')
    } finally {
      setInviting(false)
    }
  }

  async function handleGenerateLink(trainerCampaignId: string) {
    setError(null)
    setGeneratingLink(trainerCampaignId)
    try {
      const res = await fetch(`/api/trainers/${trainerCampaignId}/create-affiliate`, {
        method: 'POST',
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      onRefresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate link')
    } finally {
      setGeneratingLink(null)
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleInvite} className="flex items-end gap-3">
        <div className="flex-1">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Invite Trainer by Email
          </label>
          <input
            id="email"
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="trainer@example.com"
            required
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          disabled={inviting}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:opacity-50"
        >
          {inviting ? 'Inviting...' : 'Invite'}
        </button>
      </form>

      {error && (
        <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Trainer</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Tracking Link</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">FTC</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Post</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Paid</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Earnings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {trainerCampaigns.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-sm text-gray-400">
                  No trainers invited yet.
                </td>
              </tr>
            )}
            {trainerCampaigns.map((tc) => (
              <tr key={tc.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="text-sm font-medium text-gray-900">{tc.users.name}</div>
                  <div className="text-xs text-gray-500">{tc.users.email}</div>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize ${statusColor(tc.status)}`}>
                    {tc.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {tc.tracking_link ? (
                    <a
                      href={tc.tracking_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 hover:underline break-all"
                    >
                      {tc.tracking_link.slice(0, 40)}...
                    </a>
                  ) : (
                    <button
                      onClick={() => handleGenerateLink(tc.id)}
                      disabled={generatingLink === tc.id}
                      className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-200 disabled:opacity-50"
                    >
                      {generatingLink === tc.id ? 'Generating...' : 'Generate Link'}
                    </button>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs ${tc.ftc_acknowledged ? 'text-green-600' : 'text-gray-400'}`}>
                    {tc.ftc_acknowledged ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs ${tc.post_compliant ? 'text-green-600' : 'text-gray-400'}`}>
                    {tc.post_compliant ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs ${tc.flat_fee_paid ? 'text-green-600' : 'text-gray-400'}`}>
                    {tc.flat_fee_paid ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">
                  ${Number(tc.total_earnings).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
