"use server"

import { apiFetch } from "@/lib/api"

// Sends one chat message to the API (POST /chats/message) and returns the assistant's reply.
// Runs on the server, so apiFetch can pass the signed-in user's cookie along.
export async function sendChatMessage(message: string): Promise<{ reply?: string; error?: string }> {
  const response = await apiFetch("/chats/message", {
    method: "POST",
    body: JSON.stringify({ message }),
  }).catch(() => null)
  const body = await response?.json().catch(() => null)

  if (!response?.ok || typeof body?.reply !== "string") {
    return { error: body?.error ?? "The assistant could not answer. Please try again." }
  }
  return { reply: body.reply }
}
