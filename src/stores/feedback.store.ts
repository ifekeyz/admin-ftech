import { create } from 'zustand'
import type { ReactNode } from 'react'

export type SuccessVariant = 'default' | 'celebration'

export interface SuccessConfig {
  title: string
  message?: string
  variant?: SuccessVariant
  actionLabel?: string
  onAction?: () => void
  content?: ReactNode
}

interface FeedbackState {
  success: SuccessConfig | null
  showSuccess: (config: SuccessConfig) => void
  dismiss: () => void
}

export const useFeedbackStore = create<FeedbackState>((set) => ({
  success: null,
  showSuccess: (success) => set({ success }),
  dismiss: () => set({ success: null }),
}))
