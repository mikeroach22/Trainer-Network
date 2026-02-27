'use client'

import { useEffect, useState, useCallback } from 'react'
import { useParams } from 'next/navigation'
import TrainerStatusTable from '@/components/TrainerStatusTable'
import PhylloDataTable from '@/components/PhylloDataTable'
import TrackdeskDataTable from '@/components/TrackdeskDataTable'

interface Campaign {
  id: string
  brand_name: string
  product_name: string
  tier: string
  status: string
  description: string | null
  messaging_guidelines: string | null
  required_post_count: number
  start_date: string
  end_date: string
  payout_per_trainer: number
  commission_rate: number
  reach_target: number | null
  trackdesk_offer_id: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  trainer_campaigns: any[]
}

type Tab = 'trainers' | 'phyllo' | 'trackdesk'

export default function CampaignDetailPage() {
  const params = useParams()
  const [campaign, setCampaign] = useState<Campaign | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<Tab>('trainers')
  const [updating, setUpdating] = useState(false)

  const fetchCampaign = useCallback(async () => {
    const res = await fetch(`/api/campaigns/${params.id}`)
    const data = await res.json()
    setCampaign(data)
    setLoading(false)
  }, [params.id])

  useEffect(() => {
    fetchCampaign()
  }, [fetchCampaign])

  async function toggleStatus() {
    if (!campaign) return
    setUpdating(true)
    const newStatus = campaign.status === 'draft' ? 'active' : campaign.status === 'active' ? 'closed' : 'draft'
    await fetch(`/api/campaigns/${campaign.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    })
    await fetchCampaign()
    setUpdating(false)
  }

  if (loading) {
    return <div className="py-12 text-center text-sm text-gray-400">Loading campaign...</div>
  }

  if (!campaign) {
    return <div className="py-12 text-center text-sm text-red-500">Campaign not found.</div>
  }

  const tc = campaign.trainer_campaigns || []
  const accepted = tc.filter((t) => t.status !== 'invited' && t.status !== 'declined').length
  const totalReach = 0
  const statusLabel = campaign.status === 'draft' ? 'Activate' : campaign.status === 'active' ? 'Close' : 'Reopen'

  const tabs: { key: Tab; label: string }[] = [
    { key: 'trainers', label: 'Trainer Status' },
    { key: 'phyllo', label: 'Phyllo: Post Tracking' },
    { key: 'trackdesk', label: 'Trackdesk: Sales' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {campaign.brand_name} — {campaign.product_name}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {campaign.tier.replace('tier', 'Tier ')} &middot; {campaign.start_date} → {campaign.end_date}
          </p>
        </div>
        <button
          onClick={toggleStatus}
          disabled={updating}
          className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 disabled:opacity-50"
        >
          {updating ? 'Updating...' : statusLabel}
        </button>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Trainers', value: `${accepted} / ${tc.length}` },
          { label: 'Status', value: campaign.status },
          { label: 'Reach Target', value: campaign.reach_target?.toLocaleString() || '—' },
          { label: 'Payout/Trainer', value: `$${Number(campaign.payout_per_trainer).toFixed(2)}` },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="text-xs font-medium uppercase tracking-wider text-gray-500">{kpi.label}</div>
            <div className="mt-1 text-xl font-bold text-gray-900 capitalize">{kpi.value}</div>
          </div>
        ))}
      </div>

      {campaign.description && (
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <h3 className="text-sm font-medium text-gray-700">Description</h3>
          <p className="mt-1 text-sm text-gray-600">{campaign.description}</p>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`border-b-2 pb-3 text-sm font-medium ${
                activeTab === tab.key
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'trainers' && (
        <TrainerStatusTable
          trainerCampaigns={tc}
          campaignId={campaign.id}
          onRefresh={fetchCampaign}
        />
      )}
      {activeTab === 'phyllo' && <PhylloDataTable trainerCampaigns={tc} />}
      {activeTab === 'trackdesk' && <TrackdeskDataTable trainerCampaigns={tc} />}
    </div>
  )
}
