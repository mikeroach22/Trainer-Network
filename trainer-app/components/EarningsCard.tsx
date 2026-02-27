import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { TrainerCampaign } from '../hooks/useCampaigns'

interface Props {
  campaigns: TrainerCampaign[]
}

export default function EarningsCard({ campaigns }: Props) {
  const activeCampaigns = campaigns.filter(
    (tc) => tc.status === 'accepted' || tc.status === 'active' || tc.status === 'completed'
  )

  const totalEarnings = activeCampaigns.reduce(
    (sum, tc) => sum + Number(tc.total_earnings),
    0
  )
  const totalPotential = activeCampaigns.reduce(
    (sum, tc) => sum + Number(tc.campaigns.payout_per_trainer),
    0
  )
  const paidCount = activeCampaigns.filter((tc) => tc.flat_fee_paid).length

  return (
    <View style={styles.container}>
      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Earnings</Text>
        <Text style={styles.totalAmount}>${totalEarnings.toFixed(2)}</Text>
        <Text style={styles.totalSub}>
          ${totalPotential.toFixed(2)} potential across {activeCampaigns.length} campaigns
        </Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{activeCampaigns.length}</Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{paidCount}</Text>
          <Text style={styles.statLabel}>Paid</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{activeCampaigns.length - paidCount}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
      </View>

      {activeCampaigns.map((tc) => (
        <View key={tc.id} style={styles.earningRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.earningBrand}>{tc.campaigns.brand_name}</Text>
            <Text style={styles.earningProduct}>{tc.campaigns.product_name}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.earningAmount}>
              ${Number(tc.total_earnings).toFixed(2)}
            </Text>
            <Text style={[styles.earningStatus, { color: tc.flat_fee_paid ? '#10B981' : '#F59E0B' }]}>
              {tc.flat_fee_paid ? 'Paid' : 'Pending'}
            </Text>
          </View>
        </View>
      ))}

      {activeCampaigns.length === 0 && (
        <Text style={styles.empty}>
          No earnings yet. Accept a campaign to get started.
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: 12 },
  totalCard: {
    backgroundColor: '#2563EB',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  totalLabel: { fontSize: 13, color: '#BFDBFE', fontWeight: '500' },
  totalAmount: { fontSize: 36, fontWeight: '800', color: '#fff', marginTop: 4 },
  totalSub: { fontSize: 12, color: '#93C5FD', marginTop: 4 },
  statsRow: { flexDirection: 'row', gap: 8 },
  stat: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  statValue: { fontSize: 20, fontWeight: '700', color: '#111827' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  earningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  earningBrand: { fontSize: 14, fontWeight: '600', color: '#111827' },
  earningProduct: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  earningAmount: { fontSize: 16, fontWeight: '700', color: '#111827' },
  earningStatus: { fontSize: 11, fontWeight: '600', marginTop: 2 },
  empty: { textAlign: 'center', color: '#9CA3AF', fontSize: 14, marginTop: 20 },
})
