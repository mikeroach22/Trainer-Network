import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAppStore } from '../lib/store'

export interface TrainerCampaign {
  id: string
  trainer_id: string
  campaign_id: string
  status: string
  tracking_link: string | null
  trackdesk_affiliate_id: string | null
  phyllo_account_id: string | null
  ftc_acknowledged: boolean
  contract_signed: boolean
  flat_fee_paid: boolean
  total_earnings: number
  accepted_at: string | null
  campaigns: {
    id: string
    brand_name: string
    product_name: string
    tier: string
    description: string | null
    required_post_count: number
    start_date: string
    end_date: string
    payout_per_trainer: number
    commission_rate: number
    status: string
  }
}

export function useCampaigns() {
  const session = useAppStore((s) => s.session)
  const [campaigns, setCampaigns] = useState<TrainerCampaign[]>([])
  const [loading, setLoading] = useState(true)

  const fetchCampaigns = useCallback(async () => {
    if (!session?.user.id) return
    const { data } = await supabase
      .from('trainer_campaigns')
      .select('*, campaigns(*)')
      .eq('trainer_id', session.user.id)
      .order('updated_at', { ascending: false })

    setCampaigns((data as TrainerCampaign[]) || [])
    setLoading(false)
  }, [session?.user.id])

  useEffect(() => {
    fetchCampaigns()
  }, [fetchCampaigns])

  // Realtime subscription
  useEffect(() => {
    if (!session?.user.id) return

    const channel = supabase
      .channel('trainer_campaigns_realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'trainer_campaigns',
          filter: `trainer_id=eq.${session.user.id}`,
        },
        () => {
          fetchCampaigns()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [session?.user.id, fetchCampaigns])

  return { campaigns, loading, refetch: fetchCampaigns }
}
