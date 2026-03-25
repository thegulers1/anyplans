import { create } from 'zustand';
import { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { User, UserPreferences } from '../types';

interface AuthState {
  session: Session | null;
  supabaseUser: SupabaseUser | null;
  profile: User | null;
  preferences: UserPreferences | null;
  isLoading: boolean;
  isGuest: boolean;

  setSession: (session: Session | null) => void;
  setProfile: (profile: User | null) => void;
  setPreferences: (preferences: UserPreferences | null) => void;
  setLoading: (isLoading: boolean) => void;
  setGuest: (isGuest: boolean) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  supabaseUser: null,
  profile: null,
  preferences: null,
  isLoading: true,
  isGuest: false,

  setSession: (session) =>
    set({ session, supabaseUser: session?.user ?? null }),
  setProfile: (profile) => set({ profile }),
  setPreferences: (preferences) => set({ preferences }),
  setLoading: (isLoading) => set({ isLoading }),
  setGuest: (isGuest) => set({ isGuest }),
  reset: () =>
    set({
      session: null,
      supabaseUser: null,
      profile: null,
      preferences: null,
      isGuest: false,
    }),
}));
