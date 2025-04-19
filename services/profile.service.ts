import { apiService } from "./api.service"
import type { UserProfile } from "./auth.service"

class ProfileService {
  private endpoint = "profile"

  // Get user profile
  async getProfile(email: string): Promise<UserProfile> {
    const params = { email }
    return apiService.get<UserProfile>(`${this.endpoint}/`, { params })
  }

  // Update user profile
  async updateProfile(profileData: Partial<UserProfile>): Promise<UserProfile> {
    return apiService.put<UserProfile>(`${this.endpoint}/`, profileData)
  }
}

// Export a singleton instance
export const profileService = new ProfileService()

// React hook for using profile service
export function useProfile() {
  return {
    getProfile: profileService.getProfile.bind(profileService),
    updateProfile: profileService.updateProfile.bind(profileService),
  }
}
