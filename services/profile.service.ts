import type { UserProfile } from "@/models/user"
import { apiService } from "./api.service"

class ProfileService {
  private endpoint = "profile"

  async getProfile(email: string): Promise<UserProfile> {
    const params = { email }
    return apiService.get<UserProfile>(`${this.endpoint}/`, { params })
  }
}

export const profileService = new ProfileService()
