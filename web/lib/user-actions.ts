"use server"

import { revalidatePath } from "next/cache"

import type { UserRole } from "@/lib/roles"
import { updateUserRole } from "@/lib/users"

export async function changeUserRole(userId: string, role: UserRole) {
  const result = await updateUserRole(userId, role)

  if (!result.error) revalidatePath("/dashboard/users")

  return result
}
