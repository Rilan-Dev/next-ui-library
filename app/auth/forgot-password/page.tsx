"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"
import { apiService } from "@/services/api.service"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Set mounted state to true after component mounts to avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      // Call password reset API
      await apiService.post("/auth/forgot-password", { email })
      setIsSubmitted(true)
    } catch (error: any) {
      console.error("Password reset error:", error)
      setError(error.response?.data?.message || "Failed to send password reset email. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  // Determine if we're in dark mode
  const isDarkMode = mounted && (resolvedTheme === "dark" || theme === "dark")

  // Determine if we're using a gradient theme
  const isGradientTheme = mounted && (theme === "royal-blue" || theme === "sky-blue-dark")

  return (
    <div className={cn("min-h-screen flex items-center justify-center p-4", isDarkMode ? "bg-gray-900" : "bg-gray-50")}>
      <div
        className={cn(
          "w-full max-w-md rounded-xl shadow-lg p-8 min-h-[400px]",
          isDarkMode ? "bg-gray-800" : "bg-white",
        )}
      >
        <h1 className={cn("text-2xl font-bold text-center mb-2", isDarkMode ? "text-white" : "text-gray-900")}>
          Reset Password
        </h1>
        <p className={cn("text-center mb-8", isDarkMode ? "text-gray-300" : "text-gray-500")}>
          Enter your email address and we'll send you instructions to reset your password.
        </p>

        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">{error}</div>}

        {isSubmitted ? (
          <div className="text-center space-y-6">
            <div
              className={cn(
                "p-4 rounded-md",
                isDarkMode ? "bg-green-900/30 text-green-400" : "bg-green-50 text-green-700",
              )}
            >
              Password reset instructions have been sent to your email.
            </div>
            <Link href="/auth/login">
              <button
                className={cn(
                  "w-full py-3.5 font-medium rounded-md transition-all duration-300",
                  "shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
                  {
                    // Royal Blue gradient theme
                    "bg-gradient-to-r from-[#0288d1] to-[#01579b] hover:from-[#039be5] hover:to-[#0277bd] text-white":
                      isGradientTheme && theme === "royal-blue",

                    // Sky Blue Dark gradient theme
                    "bg-gradient-to-r from-[#90CAF9] to-[#82B1FF] hover:from-[#82B1FF] hover:to-[#90CAF9] text-[#0f2027]":
                      isGradientTheme && theme === "sky-blue-dark",

                    // Dark mode (non-gradient)
                    "bg-blue-600 hover:bg-blue-700 text-white": isDarkMode && !isGradientTheme,

                    // Light mode (non-gradient)
                    "bg-primary hover:bg-primary/90 text-primary-foreground": !isDarkMode && !isGradientTheme,
                  },
                )}
              >
                Back to Login
              </button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Mail className={cn("h-5 w-5", isDarkMode ? "text-gray-400" : "text-gray-400")} />
              </div>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={cn(
                  "w-full pl-10 pr-3 py-3.5 rounded-md transition-all duration-300",
                  "focus:outline-none focus:ring-2 focus:border-transparent",
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-500"
                    : "bg-white border-gray-300 text-gray-900 focus:ring-blue-500",
                  isGradientTheme && "focus:ring-[#0288d1]",
                )}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                "w-full py-3.5 font-medium rounded-md transition-all duration-300",
                "shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
                {
                  // Royal Blue gradient theme
                  "bg-gradient-to-r from-[#0288d1] to-[#01579b] hover:from-[#039be5] hover:to-[#0277bd] text-white":
                    isGradientTheme && theme === "royal-blue",

                  // Sky Blue Dark gradient theme
                  "bg-gradient-to-r from-[#90CAF9] to-[#82B1FF] hover:from-[#82B1FF] hover:to-[#90CAF9] text-[#0f2027]":
                    isGradientTheme && theme === "sky-blue-dark",

                  // Dark mode (non-gradient)
                  "bg-blue-600 hover:bg-blue-700 text-white": isDarkMode && !isGradientTheme,

                  // Light mode (non-gradient)
                  "bg-primary hover:bg-primary/90 text-primary-foreground": !isDarkMode && !isGradientTheme,
                },
              )}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Sending...
                </div>
              ) : (
                "Reset Password"
              )}
            </button>

            <div className="text-center">
              <Link
                href="/auth/login"
                className={cn(
                  "text-sm hover:underline",
                  isDarkMode ? "text-blue-400 hover:text-blue-300" : "text-blue-500 hover:text-blue-700",
                )}
              >
                Back to Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
