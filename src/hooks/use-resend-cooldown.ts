import { useEffect, useState } from 'react'
import { OTP_RESEND_COOLDOWN_SECONDS } from '@/lib/constants'

export function useResendCooldown(): {
  remaining: number
  restart: () => void
} {
  const [availableAt, setAvailableAt] = useState(
    () => Date.now() + OTP_RESEND_COOLDOWN_SECONDS * 1000,
  )
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return {
    remaining: Math.max(0, Math.ceil((availableAt - now) / 1000)),
    restart: () => {
      const start = Date.now()
      setNow(start)
      setAvailableAt(start + OTP_RESEND_COOLDOWN_SECONDS * 1000)
    },
  }
}
