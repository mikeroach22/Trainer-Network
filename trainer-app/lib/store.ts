import { create } from 'zustand'
import { Session } from '@supabase/supabase-js'

interface AppState {
  session: Session | null
  setSession: (session: Session | null) => void
  user: { id: string; email: string; name: string; role: string; phyllo_user_id: string | null } | null
  setUser: (user: AppState['user']) => void
}

export const useAppStore = create<AppState>((set) => ({
  session: null,
  setSession: (session) => set({ session }),
  user: null,
  setUser: (user) => set({ user }),
}))
