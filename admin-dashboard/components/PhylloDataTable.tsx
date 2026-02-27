'use client'

import { useEffect, useState } from 'react'

interface TrainerCampaign {
  id: string
  phyllo_account_id: string | null
  users: { id: string; name: string; email: string }
}

interface PhylloAccount {
  id: string
  work_platform: { name: string }
  status: string
  follower_count?: number
}

interface PhylloContent {
  id: string
  type: string
  url: string
  published_at: string
  engagement: {
    like_count: number
    comment_count: number
    share_count: number
    view_count: number
    reach: number
    impressions: number
  }
}

interface TrainerPhylloData {
  trainerName: string
  platform: string
  followers: number
  posts: PhylloContent[]
  totalReach: number
  totalImpressions: number
  engagementRate: string
}

export default function PhylloDataTable({ trainerCampaigns }: { trainerCampaigns: TrainerCampaign[] }) {
  const [data, setData] = useState<TrainerPhylloData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPhylloData() {
      const trainersWithPhyllo = trainerCampaigns.filter((tc) => tc.phyllo_account_id)
      const results: TrainerPhylloData[] = []

      for (const tc of trainersWithPhyllo) {
        try {
          const contentRes = await fetch(`/api/phyllo/content?accountId=${tc.phyllo_account_id}`)
          const contentData = await contentRes.json()
          const posts: PhylloContent[] = contentData.data || []

          const totalReach = posts.reduce((sum, p) => sum + (p.engagement?.reach || 0), 0)
          const totalImpressions = posts.reduce((sum, p) => sum + (p.engagement?.impressions || 0), 0)
          const totalEngagement = posts.reduce(
            (sum, p) => sum + (p.engagement?.like_count || 0) + (p.engagement?.comment_count || 0) + (p.engagement?.share_count || 0),
            0
          )

          results.push({
            trainerName: tc.users.name,
            platform: 'Instagram',
            followers: 0,
            posts,
            totalReach,
            totalImpressions,
            engagementRate: totalReach > 0 ? ((totalEngagement / totalReach) * 100).toFixed(2) : '0.00',
          })
        } catch {
          // skip trainers with failed Phyllo calls
        }
      }

      setData(results)
      setLoading(false)
    }

    fetchPhylloData()
  }, [trainerCampaigns])

  if (loading) {
    return <div className="py-8 text-center text-sm text-gray-400">Loading Phyllo data...</div>
  }

  if (data.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-gray-400">
        No trainers have connected their social accounts yet.
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Trainer</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Platform</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Followers</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Posts</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Reach</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Impressions</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Eng. Rate</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((d, i) => (
            <tr key={i} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm font-medium text-gray-900">{d.trainerName}</td>
              <td className="px-4 py-3 text-sm text-gray-700">{d.platform}</td>
              <td className="px-4 py-3 text-sm text-gray-700">{d.followers.toLocaleString()}</td>
              <td className="px-4 py-3 text-sm text-gray-700">{d.posts.length}</td>
              <td className="px-4 py-3 text-sm text-gray-700">{d.totalReach.toLocaleString()}</td>
              <td className="px-4 py-3 text-sm text-gray-700">{d.totalImpressions.toLocaleString()}</td>
              <td className="px-4 py-3 text-sm text-gray-700">{d.engagementRate}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
