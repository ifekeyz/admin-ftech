import { useCallback, useEffect, useRef, useState } from 'react'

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

  const schedule = useCallback(() => {
    clearTimers()
    warnTimer.current = window.setTimeout(() => {
      setWarn(true)
      setSecondsLeft(Math.ceil(warningMs / 1000))
      tick.current = window.setInterval(() => {
        setSecondsLeft((s) => (s > 1 ? s - 1 : 0))
      }, 1000)
    }, Math.max(timeoutMs - warningMs, 0))
    logoutTimer.current = window.setTimeout(() => {
      onTimeoutRef.current()
    }, timeoutMs)
  }, [clearTimers, setWarn, timeoutMs, warningMs])

  const stayActive = useCallback(() => {
    setWarn(false)
    lastResetRef.current = Date.now()
    schedule()
  }, [setWarn, schedule])

  useEffect(() => {
    schedule()

    const onActivity = () => {
      if (warningRef.current) return
      const now = Date.now()
      if (now - lastResetRef.current < ACTIVITY_THROTTLE_MS) return
      lastResetRef.current = now
      schedule()
    }

    ACTIVITY_EVENTS.forEach((event) =>
      window.addEventListener(event, onActivity, { passive: true })
    )

    return () => {
      ACTIVITY_EVENTS.forEach((event) =>
        window.removeEventListener(event, onActivity)
      )
      clearTimers()
    }
  }, [schedule, clearTimers])

  return { warning, secondsLeft, stayActive }
}
