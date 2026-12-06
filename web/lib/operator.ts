import { getSession } from "@/lib/session"

// Returns the session only when the signed-in user is a bus operator, otherwise null.
export async function getOperatorSession() {
  const session = await getSession()

  return session?.user.role === "OPERATOR" ? session : null
}
