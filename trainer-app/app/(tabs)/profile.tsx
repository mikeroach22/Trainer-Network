import React from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native'
import { supabase } from '../../lib/supabase'
import { useAppStore } from '../../lib/store'

export default function ProfileScreen() {
  const user = useAppStore((s) => s.user)

  async function handleSignOut() {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await supabase.auth.signOut()
        },
      },
    ])
  }

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {user?.name?.charAt(0)?.toUpperCase() || '?'}
        </Text>
      </View>

      <Text style={styles.name}>{user?.name || 'Trainer'}</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Role</Text>
          <Text style={styles.infoValue}>{user?.role || 'trainer'}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Phyllo Connected</Text>
          <Text style={[styles.infoValue, { color: user?.phyllo_user_id ? '#10B981' : '#F59E0B' }]}>
            {user?.phyllo_user_id ? 'Yes' : 'Not yet'}
          </Text>
        </View>
      </View>

      {!user?.phyllo_user_id && (
        <TouchableOpacity
          style={styles.connectButton}
          onPress={() => {
            Alert.alert(
              'Connect Social Account',
              'In production, the Phyllo SDK would open here. For the POC, social connection happens during campaign acceptance.'
            )
          }}
        >
          <Text style={styles.connectText}>Connect Social Account</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 24,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  avatarText: { fontSize: 32, fontWeight: '700', color: '#fff' },
  name: { fontSize: 22, fontWeight: '700', color: '#111827', marginTop: 16 },
  email: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  infoCard: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  infoLabel: { fontSize: 14, color: '#6B7280' },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#111827', textTransform: 'capitalize' },
  divider: { height: 1, backgroundColor: '#F3F4F6' },
  connectButton: {
    width: '100%',
    marginTop: 16,
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  connectText: { color: '#2563EB', fontWeight: '600', fontSize: 14 },
  signOutButton: {
    width: '100%',
    marginTop: 16,
    backgroundColor: '#FEF2F2',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  signOutText: { color: '#EF4444', fontWeight: '600', fontSize: 14 },
})
