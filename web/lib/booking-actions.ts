"use server"

import { redirect } from "next/navigation"

import { addBooking, type NewBooking } from "@/lib/bookings"

export async function createBooking(input: NewBooking): Promise<{ error?: string }> {
  const { booking, error } = await addBooking(input)
  if (!booking) return { error }

  redirect(`/bookings/${booking.id}`)
}
