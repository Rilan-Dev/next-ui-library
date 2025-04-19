"use client"

import { BehaviorSubject, type Observable } from "rxjs"
import type { UserProfile } from "./auth.service"

class UserService {
  private userProfileSubject = new BehaviorSubject<UserProfile | undefined>(undefined)
  roleCode = 0

  constructor() {
    // Subscribe to user profile changes to update role code
    this.userProfileSubject.subscribe((userProfile) => {
      if (userProfile) {
        this.roleCode = userProfile.rolecode
      }
    })
  }

  // Set user profile
  setUserProfile(userData: UserProfile): void {
    this.userProfileSubject.next(userData)
  }

  // Get user profile as observable
  getUserProfile$(): Observable<UserProfile | undefined> {
    return this.userProfileSubject.asObservable()
  }

  // Get user profile (alias for getUserProfile$)
  get userProfile(): Observable<UserProfile | undefined> {
    return this.userProfileSubject.asObservable()
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return this.userProfileSubject.value !== undefined
  }
}

// Export a singleton instance
export const userService = new UserService()

// React hook for using user service
export function useUser() {
  return {
    setUserProfile: userService.setUserProfile.bind(userService),
    getUserProfile$: userService.getUserProfile$.bind(userService),
    userProfile: userService.userProfile,
    isLoggedIn: userService.isLoggedIn.bind(userService),
    roleCode: userService.roleCode,
  }
}
