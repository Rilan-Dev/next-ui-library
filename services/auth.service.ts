import type { MessageResponse, LoginCredentials } from "@/models/auth"
import { apiService } from "./api.service"

class AuthService {
  private endpoint = "login"

  async login(credentials: LoginCredentials): Promise<MessageResponse> {
    try {
      const response = await apiService.post<MessageResponse>(`${this.endpoint}/`, credentials)
      this.setTokens(response.token.access, response.token.refresh)
      return response
    } catch (error) {
      console.error("Login error:", error)
      throw error
    }
  }

  async refreshToken(refreshToken: string): Promise<MessageResponse> {
    return apiService.post<MessageResponse>("refresh/", {
      refresh: refreshToken,
    })
  }

  async logout(): Promise<void> {
    // Clear tokens and state
    if (typeof window !== "undefined") {
      // Clear from sessionStorage
      sessionStorage.removeItem("access")
      sessionStorage.removeItem("refresh")
      sessionStorage.removeItem("setresponse")

      // Clear from localStorage
      localStorage.removeItem("Bearer Token")
      localStorage.removeItem("loggedInUser")
      localStorage.removeItem("rolecode")

      // Clear cookies (client-side)
      document.cookie = "access=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
      document.cookie = "refresh=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
      document.cookie = "Bearer Token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
    }
  }

  getAccessToken(): string | null {
    if (typeof window !== "undefined") {
      // Try from various sources
      return (
        sessionStorage.getItem("access") ||
        localStorage.getItem("Bearer Token") ||
        this.getCookie("access") ||
        this.getCookie("Bearer Token")
      )
    }
    return null
  }

  getRefreshToken(): string | null {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("refresh") || this.getCookie("refresh")
    }
    return null
  }

  isLoggedIn(): boolean {
    if (typeof window !== "undefined") {
      return !!(
        sessionStorage.getItem("access") ||
        localStorage.getItem("Bearer Token") ||
        this.getCookie("access") ||
        this.getCookie("Bearer Token")
      )
    }
    return false
  }

  setTokens(accessToken: string, refreshToken: string): void {
    if (typeof window !== "undefined") {
      // Store in sessionStorage
      sessionStorage.setItem("access", accessToken)
      sessionStorage.setItem("refresh", refreshToken)

      // Store in localStorage
      localStorage.setItem("Bearer Token", accessToken)

      // Set cookies for server-side access
      this.setCookie("access", accessToken, 7) // 7 days expiry
      this.setCookie("refresh", refreshToken, 30) // 30 days expiry
      this.setCookie("Bearer Token", accessToken, 7) // 7 days expiry
    }
  }

  // Helper to get cookie
  private getCookie(name: string): string | null {
    if (typeof window === "undefined") return null

    const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"))
    return match ? match[2] : null
  }

  // Helper to set cookie
  private setCookie(name: string, value: string, days: number): void {
    if (typeof window === "undefined") return

    let expires = ""
    if (days) {
      const date = new Date()
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
      expires = "; expires=" + date.toUTCString()
    }
    document.cookie = name + "=" + value + expires + "; path=/"
  }

  setResponse(response: MessageResponse): void {
    if (typeof window !== "undefined") {
      const responseString = JSON.stringify(response)
      sessionStorage.setItem("setresponse", responseString)
    }
  }

  getResponse(): MessageResponse | null {
    if (typeof window !== "undefined") {
      const responseString = sessionStorage.getItem("setresponse")
      return responseString ? JSON.parse(responseString) : null
    }
    return null
  }

  setLoggedInUser(user: string): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("loggedInUser", user)
    }
  }

  getLoggedInUser(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem("loggedInUser")
    }
    return null
  }

  setRoleCode(roleCode: number): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("rolecode", roleCode.toString())
    }
  }

  getRoleCode(): number | null {
    if (typeof window !== "undefined") {
      const roleCode = localStorage.getItem("rolecode")
      return roleCode ? Number.parseInt(roleCode, 10) : null
    }
    return null
  }
}

export const authService = new AuthService()
