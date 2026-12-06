import { apiFetch } from "@/lib/api"
import type { SeatType } from "@/lib/bus-rules"

export type BusRoute = {
  from: string
  to: string
  departureTime: string // "HH:mm", Bangladesh time
  farePaisa: number
}

export type OperatorBus = {
  id: string
  name: string
  registrationNumber: string
  seatType: SeatType
  layout: string[]
  seatCount: number
  routes: BusRoute[]
}

export type BusTemplate = {
  id: string
  name: string
  layout: string[]
  seatCount: number
}

export type NewOperatorBus = {
  name: string
  registrationNumber: string
  seatType: string
  templateId: string
  routes: { from: string; to: string; departureTime: string; fareBdt: number }[]
}

export async function listBuses() {
  const response = await apiFetch("/operator-buses")
  if (!response.ok) throw new Error("Could not load buses.")

  const { buses } = (await response.json()) as { buses: OperatorBus[] }
  return buses
}

export async function listTemplates() {
  const response = await apiFetch("/operator-buses/templates")
  if (!response.ok) throw new Error("Could not load seat layouts.")

  const { templates } = (await response.json()) as { templates: BusTemplate[] }
  return templates
}

export async function addBus(input: NewOperatorBus): Promise<{ error?: string }> {
  const response = await apiFetch("/operator-buses", {
    method: "POST",
    body: JSON.stringify(input),
  })
  if (response.ok) return {}

  const body = await response.json().catch(() => null)
  return { error: body?.error ?? "Could not add the bus." }
}
