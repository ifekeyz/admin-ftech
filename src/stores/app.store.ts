import { create } from 'zustand'

// ---- App-level client state ----
// Use Zustand for true client-only state (sidebar open, theme, etc.).
// Server state lives in TanStack Query.

export interface PageHeader {
  title: string
  subtitle?: string
}

interface AppState {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void
  pageHeader: PageHeader | null
  setPageHeader: (header: PageHeader | null) => void
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: false,
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  pageHeader: null,
  setPageHeader: (pageHeader) => set({ pageHeader }),
}))
