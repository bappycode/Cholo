import { apiFetch } from "@/lib/api"

export type Booking = {
  id: string
  status: "Initiated" | "Awaiting Payment" | "Confirmed" | "Closed"
  trip: {
    busId: string
    routeIndex: number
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

type BookingResult = { booking?: Booking; error?: string }

// Sends a request about a booking to the API and reads back { booking } or { error }.
async function bookingRequest(path: string, init: RequestInit, fallbackError: string): Promise<BookingResult> {
  const response = await apiFetch(path, init)
  const body = await response.json().catch(() => null)

  if (!response.ok) return { error: body?.error ?? fallbackError }
  return { booking: body.booking }
}

export function addBooking(input: NewBooking) {
  return bookingRequest("/bookings", { method: "POST", body: JSON.stringify(input) }, "Could not book these seats.")
}

// Pay: holds the seats for 5 minutes.
export function holdBooking(id: string) {
  return bookingRequest(`/bookings/${encodeURIComponent(id)}/hold`, { method: "POST" }, "Could not hold your seats.")
}

export async function getBooking(id: string) {
  const response = await apiFetch(`/bookings/${encodeURIComponent(id)}`)
  if (!response.ok) return null

  const { booking } = (await response.json()) as { booking: Booking }
  return booking
}
