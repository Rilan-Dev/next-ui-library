"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

// Constants
const IDLE_TIMEOUT = 900 // 15 minutes in seconds
const COUNTDOWN_DURATION = 90 // 90 seconds countdown before logout

interface IdleState {
  isIdle: boolean
  isTimedOut: boolean
  countdown: number
  idleState: string
  lastActivity: Date
}

class IdleService {
  private timers: {
    idle: NodeJS.Timeout | null
    countdown: NodeJS.Timeout | null
    keepalive: NodeJS.Timeout | null
  } = {
    idle: null,
    countdown: null,
    keepalive: null,
  }

  private events: string[] = ["mousedown", "mousemove", "keypress", "scroll", "touchstart", "click", "keydown", "load"]

  private callbacks: {
    onIdle?: () => void
    onActive?: () => void
    onTimeout?: () => void
    onCountdown?: (countdown: number) => void
  } = {}

  constructor() {
    if (typeof window !== "undefined") {
      this.setupActivityDetection()
    }
  }

  private setupActivityDetection(): void {
    // Add event listeners for user activity
    this.events.forEach((event) => {
      window.addEventListener(event, this.resetTimer.bind(this), { passive: true })
    })
  }

  private cleanupActivityDetection(): void {
    // Remove event listeners
    this.events.forEach((event) => {
      window.removeEventListener(event, this.resetTimer.bind(this))
    })
  }

  private resetTimer(): void {
    // Clear existing timers
    if (this.timers.idle) {
      clearTimeout(this.timers.idle)
      this.timers.idle = null
    }

    if (this.timers.countdown) {
      clearTimeout(this.timers.countdown)
      this.timers.countdown = null
    }

    // If user was idle, notify they're active again
    if (this.callbacks.onActive) {
      this.callbacks.onActive()
    }

    // Set new idle timer
    this.timers.idle = setTimeout(() => {
      // User is now idle
      if (this.callbacks.onIdle) {
        this.callbacks.onIdle()
      }

      // Start countdown timer
      let countdown = COUNTDOWN_DURATION
      if (this.callbacks.onCountdown) {
        this.callbacks.onCountdown(countdown)
      }

      this.timers.countdown = setInterval(() => {
        countdown -= 1

        if (countdown <= 0) {
          // Time's up, log the user out
          if (this.timers.countdown) {
            clearInterval(this.timers.countdown)
            this.timers.countdown = null
          }

          if (this.callbacks.onTimeout) {
            this.callbacks.onTimeout()
          }
        } else if (this.callbacks.onCountdown) {
          this.callbacks.onCountdown(countdown)
        }
      }, 1000)
    }, IDLE_TIMEOUT * 1000)
  }

  // Start monitoring for idle time
  public start(callbacks: {
    onIdle?: () => void
    onActive?: () => void
    onTimeout?: () => void
    onCountdown?: (countdown: number) => void
  }): void {
    this.callbacks = callbacks
    this.resetTimer()

    // Setup keepalive ping
    this.timers.keepalive = setInterval(() => {
      // Ping to keep session alive (if needed)
      // This could be a lightweight API call
    }, 15000) // 15 seconds
  }

  // Stop monitoring for idle time
  public stop(): void {
    if (this.timers.idle) {
      clearTimeout(this.timers.idle)
      this.timers.idle = null
    }

    if (this.timers.countdown) {
      clearInterval(this.timers.countdown)
      this.timers.countdown = null
    }

    if (this.timers.keepalive) {
      clearInterval(this.timers.keepalive)
      this.timers.keepalive = null
    }

    this.cleanupActivityDetection()
  }
}

// Export a singleton instance
export const idleService = new IdleService()

// React hook for using idle service
export function useIdle() {
  const router = useRouter()
  const [state, setState] = useState<IdleState>({
    isIdle: false,
    isTimedOut: false,
    countdown: COUNTDOWN_DURATION,
    idleState: "Active",
    lastActivity: new Date(),
  })
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    // Setup idle service
    idleService.start({
      onIdle: () => {
        setState((prev) => ({
          ...prev,
          isIdle: true,
          idleState: "You've gone idle!",
        }))
        setShowModal(true)
      },
      onActive: () => {
        setState((prev) => ({
          ...prev,
          isIdle: false,
          idleState: "No longer idle.",
          lastActivity: new Date(),
        }))
        setShowModal(false)
      },
      onTimeout: () => {
        setState((prev) => ({
          ...prev,
          isTimedOut: true,
          idleState: "Timed out!",
        }))

        // Logout the user
        logout()
      },
      onCountdown: (countdown) => {
        setState((prev) => ({
          ...prev,
          countdown,
          idleState: `You will time out in ${countdown} seconds!`,
        }))
      },
    })

    // Cleanup on unmount
    return () => {
      idleService.stop()
    }
  }, [router])

  // Logout function
  const logout = () => {
    if (typeof window !== "undefined") {
      sessionStorage.clear()
      localStorage.removeItem("loggedInUser")
      localStorage.removeItem("rolecode")
      router.push("/auth/login")
      setShowModal(false)
    }
  }

  // Continue session function
  const continueSession = () => {
    setState((prev) => ({
      ...prev,
      isIdle: false,
      idleState: "Session continued.",
      lastActivity: new Date(),
    }))
    setShowModal(false)
  }

  return {
    ...state,
    showModal,
    logout,
    continueSession,
  }
}
