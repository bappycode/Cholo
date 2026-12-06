import { apiFetch } from "@/lib/api"
import type { UserRole } from "@/lib/roles"

export type AdminUser = {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt: string
}

export type RoleCounts = Record<"ALL" | UserRole, number>

type UserFilters = {
  role: UserRole | null
  query: string
}

export async function listUsers({ role, query }: UserFilters) {
  const params = new URLSearchParams()
  if (role) params.set("role", role)
  if (query) params.set("q", query)

  const response = await apiFetch(`/users?${params}`)
  if (!response.ok) throw new Error("Could not load users.")

  return (await response.json()) as { users: AdminUser[]; counts: RoleCounts }
}

export async function updateUserRole(userId: string, role: UserRole): Promise<{ error?: string }> {
  const response = await apiFetch(`/users/${userId}/role`, {
    method: "PATCH",
    body: JSON.stringify({ role }),
  })
  if (response.ok) return {}

  const body = await response.json().catch(() => null)
  return { error: body?.error ?? "Could not change the role." }
}
