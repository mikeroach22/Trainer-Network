import CampaignTable from '@/components/CampaignTable'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

async function getCampaigns() {
  const { supabaseAdmin } = await import('@/lib/supabase')
  const { data, error } = await supabaseAdmin
    .from('campaigns')
    .select('*, trainer_campaigns(count)')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export default async function CampaignsPage() {
  const campaigns = await getCampaigns()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campaigns</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage brand campaigns and trainer assignments.
          </p>
        </div>
        <Link
          href="/campaigns/new"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
        >
          + New Campaign
        </Link>
      </div>
      <CampaignTable campaigns={campaigns} />
    </div>
  )
}
