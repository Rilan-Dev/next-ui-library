"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { authService } from "@/services/auth.service"
import { profileService } from "@/services/profile.service"
import { userService } from "@/services/user.service"
import type { AuthState } from "@/models/auth"

interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refreshToken: () => Promise<boolean>
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  loading: true,
  error: null,
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(initialState)
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  // Set isClient to true when component mounts
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Check if user is already authenticated on mount
  useEffect(() => {
    if (!isClient) return // Skip server-side execution

    const checkAuth = async () => {
      try {
        const token = authService.getAccessToken()
        console.log("Token check on init:", !!token)

        if (token) {
          const loggedInUser = authService.getLoggedInUser()
          if (loggedInUser) {
            try {
              const userProfile = await profileService.getProfile(loggedInUser)
              userService.setUserProfile(userProfile)
              setState({
                isAuthenticated: true,
                user: userProfile,
                loading: false,
                error: null,
              })
            } catch (error) {
              console.error("Failed to fetch user profile:", error)
              await logout()
            }
          } else {
            await logout()
          }
        } else {
          setState({ ...initialState, loading: false })
        }
      } catch (error) {
        console.error("Auth check error:", error)
        setState({
          isAuthenticated: false,
          user: null,
          loading: false,
          error: "Authentication check failed",
        })
      }
    }

    checkAuth()
  }, [isClient])

  const login = async (username: string, password: string) => {
    setState({ ...state, loading: true, error: null })
    try {
      const response = await authService.login({ username, password })

      // Store tokens and response
      authService.setTokens(response.token.access, response.token.refresh)
      authService.setResponse(response)
      authService.setLoggedInUser(username)

      // Fetch user profile
      const userProfile = await profileService.getProfile(username)
      userService.setUserProfile(userProfile)
      authService.setRoleCode(userProfile.rolecode)

      setState({
        isAuthenticated: true,
        user: userProfile,
        loading: false,
        error: null,
      })

      return
    } catch (error: any) {
      console.error("Login error:", error)
      const errorMessage = error.response?.data?.msg || "Login failed"
      setState({
        ...state,
        loading: false,
        error: errorMessage,
      })
      throw new Error(errorMessage)
    }
  }

  const logout = async () => {
    setState({ ...state, loading: true })
    try {
      await authService.logout()
      userService.clearUserProfile()
      setState({
        isAuthenticated: false,
        user: null,
        loading: false,
        error: null,
      })
      router.push("/")
    } catch (error) {
      console.error("Logout error:", error)
      setState({
        ...state,
        loading: false,
        error: "Logout failed",
      })
    }
  }

  const refreshToken = async (): Promise<boolean> => {
    try {
      const refreshToken = authService.getRefreshToken()
      if (!refreshToken) {
        await logout()
        return false
      }

      const response = await authService.refreshToken(refreshToken)
      authService.setTokens(response.token.access, response.token.refresh)
      return true
    } catch (error) {
      console.error("Token refresh failed:", error)
      await logout()
      return false
    }
  }

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        refreshToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
