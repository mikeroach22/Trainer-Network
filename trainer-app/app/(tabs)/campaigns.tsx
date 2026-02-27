import React, { useState } from 'react'
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Modal,
  TouchableOpacity,
  Alert,
} from 'react-native'
import { useCampaigns } from '../../hooks/useCampaigns'
import CampaignCard from '../../components/CampaignCard'
import { supabase } from '../../lib/supabase'

export default function CampaignsScreen() {
  const { campaigns, loading, refetch } = useCampaigns()
  const [onboardingVisible, setOnboardingVisible] = useState(false)
  const [onboardingTcId, setOnboardingTcId] = useState<string | null>(null)

  function handleNeedPhylloOnboarding(trainerCampaignId: string) {
    setOnboardingTcId(trainerCampaignId)
    setOnboardingVisible(true)
  }

  async function handleFtcAcknowledge() {
    if (!onboardingTcId) return
    await supabase
      .from('trainer_campaigns')
      .update({ ftc_acknowledged: true })
      .eq('id', onboardingTcId)

    // Phyllo SDK would be initialized here in production
    // For POC, show a placeholder message
    Alert.alert(
      'Social Connection',
      'In production, the Phyllo SDK would open here to connect your Instagram/TikTok account. For the POC, this step is simulated.',
      [{ text: 'OK', onPress: () => setOnboardingVisible(false) }]
    )
    refetch()
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    )
  }

  const invited = campaigns.filter((tc) => tc.status === 'invited')
  const active = campaigns.filter((tc) => tc.status !== 'invited' && tc.status !== 'declined')

  return (
    <View style={styles.container}>
      <FlatList
        data={[...invited, ...active]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CampaignCard
            tc={item}
            onRefresh={refetch}
            onNeedPhylloOnboarding={handleNeedPhylloOnboarding}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.empty}>No campaign invites yet.</Text>
            <Text style={styles.emptySub}>
              When a brand campaign is available, it will appear here.
            </Text>
          </View>
        }
        ListHeaderComponent={
          invited.length > 0 ? (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                {invited.length} New Invite{invited.length > 1 ? 's' : ''}
              </Text>
            </View>
          ) : null
        }
      />

      {/* FTC / Onboarding Modal */}
      <Modal visible={onboardingVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Campaign Onboarding</Text>

            <Text style={styles.modalSection}>FTC Disclosure Requirement</Text>
            <Text style={styles.modalText}>
              By participating in brand campaigns, you agree to include the required
              disclosure language (e.g., #ad or #sponsored) in all social media posts
              related to the campaign. This is a legal requirement under FTC guidelines.
            </Text>

            <Text style={styles.modalSection}>Connect Social Account</Text>
            <Text style={styles.modalText}>
              After acknowledging FTC requirements, you will be prompted to connect
              your Instagram or TikTok account so we can track post performance.
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setOnboardingVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalAccept}
                onPress={handleFtcAcknowledge}
              >
                <Text style={styles.modalAcceptText}>
                  I Acknowledge &amp; Continue
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  list: { padding: 16 },
  empty: { fontSize: 16, fontWeight: '600', color: '#6B7280' },
  emptySub: { fontSize: 13, color: '#9CA3AF', marginTop: 4, textAlign: 'center' },
  sectionHeader: { marginBottom: 8 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#2563EB', textTransform: 'uppercase' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    paddingBottom: 40,
  },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#111827' },
  modalSection: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginTop: 20,
  },
  modalText: { fontSize: 13, color: '#4B5563', marginTop: 6, lineHeight: 20 },
  modalActions: { flexDirection: 'row', gap: 8, marginTop: 24 },
  modalCancel: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  modalCancelText: { color: '#6B7280', fontWeight: '600' },
  modalAccept: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: '#2563EB',
    alignItems: 'center',
  },
  modalAcceptText: { color: '#fff', fontWeight: '600' },
})
