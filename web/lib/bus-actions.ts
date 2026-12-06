"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { addBus } from "@/lib/operator-buses"

export type BusFormState = { error?: string }

export async function createBus(_previousState: BusFormState, formData: FormData): Promise<BusFormState> {
  const text = (name: string) => String(formData.get(name) ?? "")

  // Each route is one row of the form, so its fields arrive in matching order.
  const froms = formData.getAll("routeFrom")
  const tos = formData.getAll("routeTo")
  const times = formData.getAll("routeTime")
  const fares = formData.getAll("routeFare")

  const result = await addBus({
    name: text("name"),
    registrationNumber: text("registrationNumber"),
    seatType: text("seatType"),
    templateId: text("templateId"),
    routes: froms.map((from, index) => ({
      from: String(from),
      to: String(tos[index]),
      departureTime: String(times[index]),
      fareBdt: Number(fares[index]),
    })),
  })
  if (result.error) return result

  revalidatePath("/dashboard/buses")
  redirect("/dashboard/buses")
}
