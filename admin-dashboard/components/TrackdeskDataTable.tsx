'use client'

import { useEffect, useState } from 'react'

interface TrainerCampaign {
  id: string
  trackdesk_affiliate_id: string | null
  tracking_link: string | null
  flat_fee_paid: boolean
  total_earnings: number
  users: { id: string; name: string; email: string }
}

interface TrainerTrackdeskData {
  trainerName: string
  trackingLink: string
  clicks: number
  orders: number
  revenue: number
  commission: number
  paid: boolean
}

export default function TrackdeskDataTable({ trainerCampaigns }: { trainerCampaigns: TrainerCampaign[] }) {
  const [data, setData] = useState<TrainerTrackdeskData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTrackdeskData() {
      const trainersWithTrackdesk = trainerCampaigns.filter((tc) => tc.trackdesk_affiliate_id)
      const results: TrainerTrackdeskData[] = []

      for (const tc of trainersWithTrackdesk) {
        try {
          const res = await fetch(`/api/trackdesk/conversions?affiliateId=${tc.trackdesk_affiliate_id}`)
          const convData = await res.json()

          results.push({
            trainerName: tc.users.name,
            trackingLink: tc.tracking_link || '',
            clicks: convData.click_count || 0,
            orders: convData.conversion_count || 0,
            revenue: convData.revenue_total || 0,
            commission: convData.commission_total || 0,
            paid: tc.flat_fee_paid,
          })
        } catch {
          results.push({
            trainerName: tc.users.name,
            trackingLink: tc.tracking_link || '',
            clicks: 0,
            orders: 0,
            revenue: 0,
            commission: 0,
            paid: tc.flat_fee_paid,
          })
        }
      }

      setData(results)
      setLoading(false)
    }

    fetchTrackdeskData()
  }, [trainerCampaigns])

  if (loading) {
    return <div className="py-8 text-center text-sm text-gray-400">Loading Trackdesk data...</div>
  }

  if (data.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-gray-400">
        No trainers have tracking links yet. Generate links from the Trainer Status tab.
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Trainer</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Tracking Link</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Clicks</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Orders</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Revenue</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Commission</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Payout</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((d, i) => (
            <tr key={i} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm font-medium text-gray-900">{d.trainerName}</td>
              <td className="px-4 py-3">
                <a
                  href={d.trackingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-600 hover:underline break-all"
                >
                  {d.trackingLink.slice(0, 35)}...
                </a>
              </td>
              <td className="px-4 py-3 text-sm text-gray-700">{d.clicks}</td>
              <td className="px-4 py-3 text-sm text-gray-700">{d.orders}</td>
              <td className="px-4 py-3 text-sm text-gray-700">${d.revenue.toFixed(2)}</td>
              <td className="px-4 py-3 text-sm text-gray-700">${d.commission.toFixed(2)}</td>
              <td className="px-4 py-3">
                <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${d.paid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {d.paid ? 'Paid' : 'Pending'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
