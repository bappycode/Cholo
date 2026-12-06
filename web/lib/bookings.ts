import { apiFetch } from "@/lib/api"

export type Booking = {
  id: string
  status: "Initiated" | "Awaiting Payment" | "Confirmed" | "Closed"
  trip: {
    busName: string
    from: string
    to: string
    date: string
    departureTime: string
  }
  seats: { label: string; farePaisa: number }[]
  fareTotalPaisa: number
  holdExpiresAt: string | null
}

export type NewBooking = {
  busId: string
  routeIndex: number
  date: string
  seats: string[]
}

export async function addBooking(input: NewBooking): Promise<{ booking?: Booking; error?: string }> {
  const response = await apiFetch("/bookings", {
    method: "POST",
    body: JSON.stringify(input),
  })
  const body = await response.json().catch(() => null)

  if (!response.ok) return { error: body?.error ?? "Could not book these seats." }
  return { booking: body.booking }
}

export async function getBooking(id: string) {
  const response = await apiFetch(`/bookings/${id}`)
  if (!response.ok) return null

  const { booking } = (await response.json()) as { booking: Booking }
  return booking
}
