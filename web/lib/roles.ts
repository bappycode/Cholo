export const USER_ROLES = ["PASSENGER", "OPERATOR", "ADMIN"] as const

export type UserRole = (typeof USER_ROLES)[number]

// Everyone who signs up starts as a passenger. An admin can change a role later.
export const DEFAULT_ROLE: UserRole = "PASSENGER"

export function isUserRole(value: unknown): value is UserRole {
  return USER_ROLES.includes(value as UserRole)
}
