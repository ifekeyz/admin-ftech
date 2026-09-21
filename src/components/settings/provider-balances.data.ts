import { Landmark, Mail, MessageSquare, ShieldCheck } from 'lucide-react'
import type { ComponentType } from 'react'

export const PROVIDER_ICONS: Record<
  string,
  ComponentType<{ className?: string }>
> = {
  flutterwave: Landmark,
  prembly: ShieldCheck,
  email: Mail,
  sms: MessageSquare,
}

export const DEFAULT_PROVIDER_ICON = Landmark
