import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuthStore } from '@/stores/auth.store'

interface UseIdleTimeoutOptions {
  timeoutMs: number
  warningMs: number
  onTimeout: () => void
}

interface UseIdleTimeoutResult {
  warning: boolean
  secondsLeft: number
  stayActive: () => void
}

const ACTIVITY_EVENTS = [
  'mousemove',
  'mousedown',
  'keydown',
  'touchstart',
  'scroll',
] as const

const ACTIVITY_THROTTLE_MS = 1000

export function useIdleTimeout({
  timeoutMs,
  warningMs,
  onTimeout,
}: UseIdleTimeoutOptions): UseIdleTimeoutResult {
  const [warning, setWarning] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(0)

  const warningRef = useRef(false)
  const lastResetRef = useRef(0)
  const warnTimer = useRef<number | null>(null)
  const logoutTimer = useRef<number | null>(null)
  const tick = useRef<number | null>(null)

  const onTimeoutRef = useRef(onTimeout)
  useEffect(() => {
    onTimeoutRef.current = onTimeout
  })

  const setWarn = useCallback((value: boolean) => {
    warningRef.current = value
    setWarning(value)
  }, [])

  const clearTimers = useCallback(() => {
    if (warnTimer.current) clearTimeout(warnTimer.current)
    if (logoutTimer.current) clearTimeout(logoutTimer.current)
    if (tick.current) clearInterval(tick.current)
    warnTimer.current = logoutTimer.current = tick.current = null
  }, [])

  const scheduleRemaining = useCallback(
    (remainingMs: number) => {
      clearTimers()
      const warnInMs = Math.max(remainingMs - warningMs, 0)

      warnTimer.current = window.setTimeout(() => {
        setWarn(true)
        setSecondsLeft(Math.ceil(Math.min(remainingMs, warningMs) / 1000))
        tick.current = window.setInterval(() => {
          setSecondsLeft((s) => (s > 1 ? s - 1 : 0))
        }, 1000)
      }, warnInMs)

      logoutTimer.current = window.setTimeout(
        () => {
          onTimeoutRef.current()
        },
        Math.max(remainingMs, 0),
      )
    },
    [clearTimers, setWarn, warningMs],
  )

  const schedule = useCallback(() => {
    lastResetRef.current = Date.now()
    useAuthStore.getState().touchActivity()
    scheduleRemaining(timeoutMs)
  }, [scheduleRemaining, timeoutMs])

  const stayActive = useCallback(() => {
    setWarn(false)
    schedule()
  }, [setWarn, schedule])

  useEffect(() => {
    const lastActiveAt = useAuthStore.getState().lastActiveAt
    const elapsed = lastActiveAt ? Date.now() - lastActiveAt : 0

    if (elapsed >= timeoutMs) {
      onTimeoutRef.current()
      return
    }

    lastResetRef.current = lastActiveAt ?? Date.now()
    scheduleRemaining(timeoutMs - elapsed)

    const onActivity = () => {
      if (warningRef.current) return
      const now = Date.now()
      if (now - lastResetRef.current < ACTIVITY_THROTTLE_MS) return
      lastResetRef.current = now
      useAuthStore.getState().touchActivity()
      scheduleRemaining(timeoutMs)
    }

    ACTIVITY_EVENTS.forEach((event) =>
      window.addEventListener(event, onActivity, { passive: true }),
    )

    return () => {
      ACTIVITY_EVENTS.forEach((event) =>
        window.removeEventListener(event, onActivity),
      )
      clearTimers()
    }
  }, [timeoutMs, scheduleRemaining, clearTimers])

  return { warning, secondsLeft, stayActive }
}
