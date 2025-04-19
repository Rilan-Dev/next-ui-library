"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { authService } from "./auth.service"

// Constants
const IDLE_TIMEOUT = 900 * 1000 // 15 minutes in milliseconds
const WARNING_TIMEOUT = 90 * 1000 // 90 seconds warning before timeout

export function useIdleTimer() {
  const router = useRouter()
  const [isIdle, setIsIdle] = useState(false)
  const [showWarning, setShowWarning] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null)
  const warningTimerRef = useRef<NodeJS.Timeout | null>(null)
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const resetTimer = () => {
    setIsIdle(false)
    setShowWarning(false)

    // Clear existing timers
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    if (warningTimerRef.current) clearTimeout(warningTimerRef.current)
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current)

    // Set new idle timer
    idleTimerRef.current = setTimeout(() => {
      setIsIdle(true)
      startWarningCountdown()
    }, IDLE_TIMEOUT - WARNING_TIMEOUT)
  }

  const startWarningCountdown = () => {
    setShowWarning(true)
    setCountdown(Math.floor(WARNING_TIMEOUT / 1000))

    // Start countdown
    countdownIntervalRef.current = setInterval(() => {
      setCountdown((prevCount) => {
        if (prevCount <= 1) {
          // Time's up, logout
          logout()
          return 0
        }
        return prevCount - 1
      })
    }, 1000)

    // Set final timeout
    warningTimerRef.current = setTimeout(logout, WARNING_TIMEOUT)
  }

  const logout = () => {
    // Clear all timers
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    if (warningTimerRef.current) clearTimeout(warningTimerRef.current)
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current)

    // Logout and redirect
    authService.logout()
    router.push("/")
  }

  // Set up event listeners
  useEffect(() => {
    const events = ["mousedown", "mousemove", "keydown", "scroll", "touchstart", "wheel"]

    // Add event listeners
    const resetTimerBound = resetTimer
    events.forEach((event) => {
      window.addEventListener(event, resetTimerBound)
    })

    // Initial timer setup
    resetTimer()

    // Cleanup
    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, resetTimerBound)
      })

      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
      if (warningTimerRef.current) clearTimeout(warningTimerRef.current)
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current)
    }
  }, [])

  return {
    isIdle,
    showWarning,
    countdown,
    resetTimer,
    logout,
  }
}
