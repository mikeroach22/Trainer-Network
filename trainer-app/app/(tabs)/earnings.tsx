import React from 'react'
import { View, ScrollView, StyleSheet, ActivityIndicator } from 'react-native'
import { useCampaigns } from '../../hooks/useCampaigns'
import EarningsCard from '../../components/EarningsCard'

export default function EarningsScreen() {
  const { campaigns, loading } = useCampaigns()

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <EarningsCard campaigns={campaigns} />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  content: { padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
})
