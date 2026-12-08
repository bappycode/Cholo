import { apiFetch } from "@/lib/api"

// Asks the API to start a payment session for a held booking.
// Returns the SSLCommerz page to send the customer to.
export async function startPaymentSession(bookingId: string): Promise<{ url?: string; error?: string }> {
  const response = await apiFetch("/payments/init", {
    method: "POST",
    body: JSON.stringify({ bookingId }),
  }).catch(() => null)
  const body = await response?.json().catch(() => null)

  if (!response?.ok || body?.success !== true || typeof body.url !== "string") {
    return { error: body?.error ?? "Payment could not be started. Please try again." }
  }
  return { url: body.url }
}
