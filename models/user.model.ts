import type { Role } from "./role.model"
import type { MemberStatus } from "./member-status.model"

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  displayName?: string
  avatar?: string
  role: Role

  status: MemberStatus
  createdAt: Date
  updatedAt: Date
  lastLogin?: Date
  phoneNumber?: string
  address?: {
    street?: string
    city?: string
    state?: string
    zipCode?: string
    country?: string
  }
  settings?: {
    notifications: boolean
    twoFactorAuth: boolean
    theme: "light" | "dark" | "system"
  }
}
