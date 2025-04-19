import { apiService } from "./api.service"
import type { LoginResponse } from "./auth.service"

export interface MessageResponse {
  message: string
  status: string
  [key: string]: any
}

class LoginService {
  private endpoint = "login"

  // Login method
  async login(credentials: { email: string; password: string }): Promise<LoginResponse> {
    return apiService.post<LoginResponse>(`${this.endpoint}/`, credentials)
  }

  // Refresh token method
  async refreshToken(tokens: { access: string; refresh: string }): Promise<{ access: string; refresh: string }> {
    return apiService.post<{ access: string; refresh: string }>("refresh", tokens)
  }
}

// Export a singleton instance
export const loginService = new LoginService()

// React hook for using login service
export function useLogin() {
  return {
    login: loginService.login.bind(loginService),
    refreshToken: loginService.refreshToken.bind(loginService),
  }
}
