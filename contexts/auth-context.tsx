"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { authService, type UserProfile } from "@/services/auth.service"
import { profileService } from "@/services/profile.service"
import { userService } from "@/services/user.service"
import { useIdle } from "@/services/idle.service"

interface AuthContextType {
  isAuthenticated: boolean
  isLoading: boolean
  user: UserProfile | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  error: string | null
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isLoading: true,
  user: null,
  login: async () => {},
  logout: () => {},
  error: null,
})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [user, setUser] = useState<UserProfile | null>(null)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const pathname = usePathname()

  // Initialize idle monitoring
  const idle = useIdle()

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = authService.getAccessToken()
        if (token) {
          // Try to get user profile if we have a token
          const userEmail = authService.getLoggedInUser()
          if (userEmail) {
            try {
              const profile = await profileService.getProfile(userEmail)
              setUser(profile)
              userService.setUserProfile(profile)
              setIsAuthenticated(true)
            } catch (error) {
              console.error("Failed to fetch user profile:", error)
              authService.logout()
              setIsAuthenticated(false)
            }
          } else {
            setIsAuthenticated(true)
          }
        } else {
          setIsAuthenticated(false)
        }
      } catch (error) {
        console.error("Auth check error:", error)
        setIsAuthenticated(false)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  // Redirect unauthenticated users away from protected routes
  useEffect(() => {
    if (!isLoading && !isAuthenticated && !pathname?.startsWith("/auth/")) {
      router.push("/auth/login")
    }
  }, [isAuthenticated, isLoading, pathname, router])

  // Login function
  const login = async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await authService.login({ email, password })

      // Set user info
      authService.setLoggedInUser(email)

      // Fetch user profile
      const profile = await profileService.getProfile(email)
      setUser(profile)
      userService.setUserProfile(profile)
      authService.setUserProfile(profile)
      authService.setRoleCode(profile.rolecode)

      setIsAuthenticated(true)
      router.push("/dashboard")
    } catch (error: any) {
      console.error("Login error:", error)
      setError(error.response?.data?.message || "Login failed. Please check your credentials.")
      setIsAuthenticated(false)
    } finally {
      setIsLoading(false)
    }
  }

  // Logout function
  const logout = () => {
    authService.logout()
    setUser(null)
    setIsAuthenticated(false)
    router.push("/auth/login")
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, user, login, logout, error }}>
      {children}

      {/* Idle timeout modal */}
      {idle.showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Session Timeout Warning</h2>
            <p className="mb-4">{idle.idleState}</p>
            <div className="flex justify-end space-x-4">
              <button onClick={idle.logout} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                Logout
              </button>
              <button
                onClick={idle.continueSession}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Continue Session
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  )
}
