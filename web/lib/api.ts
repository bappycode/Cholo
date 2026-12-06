import { headers } from "next/headers"

const API_URL = process.env.API_URL ?? "http://localhost:5000/api/v1"

// Calls the Cholo API from the server and passes along the signed-in user's cookie.
export async function apiFetch(path: string, init: RequestInit = {}) {
  const cookie = (await headers()).get("cookie") ?? ""

  return fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", cookie },
  })
}
