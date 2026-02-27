'use client'

import Link from 'next/link'

interface Campaign {
  id: string
  brand_name: string
  product_name: string
  tier: string
  status: string
  start_date: string
  end_date: string
  payout_per_trainer: number
  reach_target: number | null
  trainer_campaigns: { count: number }[]
}

export default function CampaignTable({ campaigns }: { campaigns: Campaign[] }) {
  const statusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'draft': return 'bg-yellow-100 text-yellow-800'
      case 'closed': return 'bg-gray-100 text-gray-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Brand / Product</th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Tier</th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Trainers</th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Reach Target</th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Dates</th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {campaigns.length === 0 && (
            <tr>
              <td colSpan={7} className="px-6 py-12 text-center text-sm text-gray-400">
                No campaigns yet. Create your first one.
              </td>
            </tr>
          )}
          {campaigns.map((c) => (
            <tr key={c.id} className="hover:bg-gray-50">
              <td className="px-6 py-4">
                <div className="text-sm font-medium text-gray-900">{c.brand_name}</div>
                <div className="text-sm text-gray-500">{c.product_name}</div>
              </td>
              <td className="px-6 py-4 text-sm text-gray-700 capitalize">{c.tier.replace('tier', 'Tier ')}</td>
              <td className="px-6 py-4">
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusColor(c.status)}`}>
                  {c.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-700">{c.trainer_campaigns?.[0]?.count ?? 0}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{c.reach_target?.toLocaleString() ?? '—'}</td>
              <td className="px-6 py-4 text-sm text-gray-500">
                {c.start_date} → {c.end_date}
              </td>
              <td className="px-6 py-4 text-right">
                <Link
                  href={`/campaigns/${c.id}`}
                  className="text-sm font-medium text-blue-600 hover:text-blue-800"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
