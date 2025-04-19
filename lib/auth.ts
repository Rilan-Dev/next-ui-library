import { authService } from "@/services/auth.service"

export function getAccessToken(): string | null {
  return authService.getAccessToken()
}

export async function refreshAccessToken(): Promise<boolean> {
  try {
    const refreshToken = authService.getRefreshToken()
    if (!refreshToken) return false

    const response = await authService.refreshToken(refreshToken)
    authService.setTokens(response.token.access, response.token.refresh)
    return true
  } catch (error) {
    console.error("Failed to refresh token:", error)
    return false
  }
}

export function isAuthenticated(): boolean {
  return authService.isLoggedIn()
}
