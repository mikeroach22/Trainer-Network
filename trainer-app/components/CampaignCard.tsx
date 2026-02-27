import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Linking,
} from 'react-native'
import { supabase } from '../lib/supabase'
import { createTrainerAffiliate } from '../lib/api'
import { TrainerCampaign } from '../hooks/useCampaigns'

interface Props {
  tc: TrainerCampaign
  onRefresh: () => void
  onNeedPhylloOnboarding: (trainerCampaignId: string) => void
}

export default function CampaignCard({ tc, onRefresh, onNeedPhylloOnboarding }: Props) {
  const [loading, setLoading] = useState(false)
  const campaign = tc.campaigns

  async function handleAccept() {
    setLoading(true)
    try {
      await supabase
        .from('trainer_campaigns')
        .update({ status: 'accepted', accepted_at: new Date().toISOString() })
        .eq('id', tc.id)

      try {
        await createTrainerAffiliate(tc.id)
      } catch {
        // Non-blocking — link can be generated later by admin
      }

      if (!tc.phyllo_account_id) {
        onNeedPhylloOnboarding(tc.id)
      }

      onRefresh()
    } catch (err) {
      Alert.alert('Error', 'Failed to accept campaign')
    } finally {
      setLoading(false)
    }
  }

  async function handleDecline() {
    Alert.alert('Decline Campaign', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Decline',
        style: 'destructive',
        onPress: async () => {
          await supabase
            .from('trainer_campaigns')
            .update({ status: 'declined' })
            .eq('id', tc.id)
          onRefresh()
        },
      },
    ])
  }

  const statusColor = {
    invited: '#3B82F6',
    accepted: '#10B981',
    active: '#10B981',
    completed: '#8B5CF6',
    declined: '#9CA3AF',
    non_compliant: '#EF4444',
  }[tc.status] || '#9CA3AF'

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.brand}>{campaign.brand_name}</Text>
        <View style={[styles.badge, { backgroundColor: statusColor + '20' }]}>
          <Text style={[styles.badgeText, { color: statusColor }]}>
            {tc.status.replace('_', ' ').toUpperCase()}
          </Text>
        </View>
      </View>

      <Text style={styles.product}>{campaign.product_name}</Text>
      <Text style={styles.tier}>{campaign.tier.replace('tier', 'Tier ')}</Text>

      {campaign.description && (
        <Text style={styles.description}>{campaign.description}</Text>
      )}

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Posts Required</Text>
          <Text style={styles.detailValue}>{campaign.required_post_count}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Payout</Text>
          <Text style={styles.detailValue}>${Number(campaign.payout_per_trainer).toFixed(2)}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Commission</Text>
          <Text style={styles.detailValue}>{(Number(campaign.commission_rate) * 100).toFixed(1)}%</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Dates</Text>
          <Text style={styles.detailValue}>{campaign.start_date} → {campaign.end_date}</Text>
        </View>
      </View>

      {tc.tracking_link && (
        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => Linking.openURL(tc.tracking_link!)}
        >
          <Text style={styles.linkText}>Your Tracking Link</Text>
          <Text style={styles.linkUrl} numberOfLines={1}>{tc.tracking_link}</Text>
        </TouchableOpacity>
      )}

      {tc.status === 'invited' && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.button, styles.declineButton]}
            onPress={handleDecline}
            disabled={loading}
          >
            <Text style={styles.declineText}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.acceptButton]}
            onPress={handleAccept}
            disabled={loading}
          >
            <Text style={styles.acceptText}>
              {loading ? 'Accepting...' : 'Accept'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { fontSize: 18, fontWeight: '700', color: '#111827' },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
  badgeText: { fontSize: 11, fontWeight: '600' },
  product: { fontSize: 14, color: '#6B7280', marginTop: 2 },
  tier: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  description: { fontSize: 13, color: '#4B5563', marginTop: 8, lineHeight: 18 },
  details: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  detailLabel: { fontSize: 13, color: '#6B7280' },
  detailValue: { fontSize: 13, fontWeight: '600', color: '#111827' },
  linkButton: {
    marginTop: 12,
    backgroundColor: '#EFF6FF',
    padding: 12,
    borderRadius: 8,
  },
  linkText: { fontSize: 12, fontWeight: '600', color: '#2563EB' },
  linkUrl: { fontSize: 11, color: '#3B82F6', marginTop: 2 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 16 },
  button: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  acceptButton: { backgroundColor: '#2563EB' },
  acceptText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  declineButton: { backgroundColor: '#F3F4F6' },
  declineText: { color: '#6B7280', fontWeight: '600', fontSize: 14 },
})
