"use client"

import { BehaviorSubject, type Observable } from "rxjs"
import { apiService } from "./api.service"
import { useRouter } from "next/navigation"

// Define interfaces
export interface LoginResponse {
  access: string
  refresh: string
  user: any
}

export interface UserProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  rolecode: number
  [key: string]: any
}

class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false)
  private userProfileSubject = new BehaviorSubject<UserProfile | null>(null)
  private authSecretKey = "Bearer Token"

  constructor() {
    // Initialize authentication state from storage
    if (typeof window !== "undefined") {
      const isAuthenticated = !!sessionStorage.getItem("access")
      this.isAuthenticatedSubject.next(isAuthenticated)

      // Try to load user profile from session storage
      const userProfileStr = sessionStorage.getItem("userProfile")
      if (userProfileStr) {
        try {
          const userProfile = JSON.parse(userProfileStr)
          this.userProfileSubject.next(userProfile)
        } catch (e) {
          console.error("Failed to parse user profile from session storage", e)
        }
      }
    }
  }

  // Login method
  async login(credentials: { email: string; password: string }): Promise<LoginResponse> {
    try {
      const response = await apiService.post<LoginResponse>("/auth/login", credentials)

      // Store tokens and user data
      this.setTokens(response.access, response.refresh)
      this.setResponse(response)
      this.updateAuthenticationStatus(true)

      return response
    } catch (error) {
      this.updateAuthenticationStatus(false)
      throw error
    }
  }

  // Logout method
  logout(): void {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("access")
      sessionStorage.removeItem("refresh")
      sessionStorage.removeItem("setresponse")
      sessionStorage.removeItem("userProfile")
      localStorage.removeItem(this.authSecretKey)
      localStorage.removeItem("loggedInUser")
      localStorage.removeItem("rolecode")

      this.updateAuthenticationStatus(false)
      this.userProfileSubject.next(null)
    }
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return typeof window !== "undefined" ? !!sessionStorage.getItem("access") : false
  }

  // Get authentication state as observable
  isAuthenticated(): Observable<boolean> {
    return this.isAuthenticatedSubject.asObservable()
  }

  // Update authentication state
  updateAuthenticationStatus(isAuthenticated: boolean): void {
    this.isAuthenticatedSubject.next(isAuthenticated)
  }

  // Get access token
  getAccessToken(): string | null {
    return typeof window !== "undefined" ? sessionStorage.getItem("access") : null
  }

  // Get refresh token
  getRefreshToken(): string | null {
    return typeof window !== "undefined" ? sessionStorage.getItem("refresh") : null
  }

  // Set tokens
  setTokens(accessToken: string, refreshToken: string): void {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("access", accessToken)
      sessionStorage.setItem("refresh", refreshToken)
      localStorage.setItem(this.authSecretKey, accessToken)
    }
  }

  // Set response data
  setResponse(response: any): void {
    if (typeof window !== "undefined") {
      const responseString = JSON.stringify(response)
      sessionStorage.setItem("setresponse", responseString)
    }
  }

  // Get response data
  getResponse(): any {
    if (typeof window !== "undefined") {
      const responseString = sessionStorage.getItem("setresponse")
      return responseString ? JSON.parse(responseString) : null
    }
    return null
  }

  // Set logged in user
  setLoggedInUser(user: string): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("loggedInUser", user)
    }
  }

  // Get logged in user
  getLoggedInUser(): string | null {
    return typeof window !== "undefined" ? localStorage.getItem("loggedInUser") : null
  }

  // Set role code
  setRoleCode(id: any): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("rolecode", id)
    }
  }

  // Get role code
  getRoleCode(): any {
    return typeof window !== "undefined" ? localStorage.getItem("rolecode") : null
  }

  // Set user profile
  setUserProfile(profile: UserProfile): void {
    this.userProfileSubject.next(profile)
    if (typeof window !== "undefined") {
      sessionStorage.setItem("userProfile", JSON.stringify(profile))
    }
  }

  // Get user profile as observable
  getUserProfile(): Observable<UserProfile | null> {
    return this.userProfileSubject.asObservable()
  }

  // Get current user profile value
  getCurrentUserProfile(): UserProfile | null {
    return this.userProfileSubject.value
  }

  // Check if user has specific role
  hasRole(roleCode: number): boolean {
    const profile = this.userProfileSubject.value
    return profile ? profile.rolecode === roleCode : false
  }
}

// Export a singleton instance
export const authService = new AuthService()

// React hook for using auth service
export function useAuth() {
  const router = useRouter()

  return {
    login: authService.login.bind(authService),
    logout: () => {
      authService.logout()
      router.push("/auth/login")
    },
    isLoggedIn: authService.isLoggedIn.bind(authService),
    isAuthenticated: authService.isAuthenticated.bind(authService),
    getAccessToken: authService.getAccessToken.bind(authService),
    getRefreshToken: authService.getRefreshToken.bind(authService),
    setTokens: authService.setTokens.bind(authService),
    setResponse: authService.setResponse.bind(authService),
    getResponse: authService.getResponse.bind(authService),
    setLoggedInUser: authService.setLoggedInUser.bind(authService),
    getLoggedInUser: authService.getLoggedInUser.bind(authService),
    setRoleCode: authService.setRoleCode.bind(authService),
    getRoleCode: authService.getRoleCode.bind(authService),
    setUserProfile: authService.setUserProfile.bind(authService),
    getUserProfile: authService.getUserProfile.bind(authService),
    getCurrentUserProfile: authService.getCurrentUserProfile.bind(authService),
    hasRole: authService.hasRole.bind(authService),
  }
}
