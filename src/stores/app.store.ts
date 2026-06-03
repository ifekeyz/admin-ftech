import { create } from 'zustand'

// ---- App-level client state ----
// Use Zustand for true client-only state (sidebar open, theme, etc.).
// Server state lives in TanStack Query.

interface AppState {}

export const useAppStore = create<AppState>((set) => ({}))
