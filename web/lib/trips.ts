import { apiFetch } from "@/lib/api"
import type { SeatType } from "@/lib/bus-rules"

export type TripSummary = {
  busId: string
  routeIndex: number
  busName: string
  seatType: SeatType
  seatCount: number
  seatsLeft: number
  date: string
  from: string
  to: string
  departureTime: string // "HH:mm", Bangladesh time
  farePaisa: number
}

export type SeatCell = { label: string; taken: boolean } | null // null is the aisle

export type TripDetail = TripSummary & {
  rows: SeatCell[][]
  departed: boolean
}

type TripSearch = { origin: string; destination: string; date: string }

export async function searchTrips({ origin, destination, date }: TripSearch): Promise<{
  trips?: TripSummary[]
  error?: string
}> {
  const params = new URLSearchParams({ origin, destination, date })
  const response = await apiFetch(`/trips/search?${params}`)
  const body = await response.json().catch(() => null)

  if (!response.ok) return { error: body?.error ?? "Could not search for buses." }
  return { trips: body.trips }
}

export async function getTrip(busId: string, routeIndex: string, date: string) {
  const params = new URLSearchParams({ date })
  const response = await apiFetch(`/trips/${busId}/${routeIndex}?${params}`)
  if (!response.ok) return null

  const { trip } = (await response.json()) as { trip: TripDetail }
  return trip
}
