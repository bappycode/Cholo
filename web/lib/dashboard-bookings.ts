import { apiFetch } from "@/lib/api"

export type DashboardBooking = {
  id: string
  createdAt: string
  passengerName?: string
  passengerEmail?: string // admin only
  operatorName?: string // admin only
  trip: { from: string; to: string; date: string; departureTime: string; busName: string }
  seats: string[]
  totalChargedPaisa: number
  status: "Initiated" | "Awaiting Payment" | "Confirmed" | "Closed"
  refundStatus: "starting" | "requested" | "failed" | null
}

// The API decides what each role gets: an operator only receives bookings on their own buses.
export async function listDashboardBookings(role: "admin" | "operator") {
  const response = await apiFetch(`/dashboard/${role}/bookings`)
  if (!response.ok) throw new Error("Could not load bookings.")

  const { bookings } = (await response.json()) as { bookings: DashboardBooking[] }
  return bookings
}
