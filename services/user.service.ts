import type { UserProfile } from "@/models/user"
import { create } from "zustand"

interface UserState {
  userProfile: UserProfile | null
  setUserProfile: (profile: UserProfile) => void
  clearUserProfile: () => void
  getRoleCode: () => number | null
}

export const useUserStore = create<UserState>((set, get) => ({
  userProfile: null,
  setUserProfile: (profile) => set({ userProfile: profile }),
  clearUserProfile: () => set({ userProfile: null }),
  getRoleCode: () => get().userProfile?.rolecode || null,
}))

class UserService {
  setUserProfile(userData: UserProfile): void {
    useUserStore.getState().setUserProfile(userData)
  }

  getUserProfile(): UserProfile | null {
    return useUserStore.getState().userProfile
  }

  clearUserProfile(): void {
    useUserStore.getState().clearUserProfile()
  }

  isLoggedIn(): boolean {
    return !!useUserStore.getState().userProfile
  }
}

export const userService = new UserService()
