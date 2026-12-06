import { getSession } from "@/lib/session"

// Returns the session only when the signed-in user is an admin, otherwise null.
export async function getAdminSession() {
  const session = await getSession()

  return session?.user.role === "ADMIN" ? session : null
}
