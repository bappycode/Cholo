"use server"

import { redirect } from "next/navigation"

import { addBooking, holdBooking, type NewBooking } from "@/lib/bookings"
import { startPaymentSession } from "@/lib/payment"

// Book: saves the booking (no seats held yet) and opens its payment page.
export async function createBooking(input: NewBooking): Promise<{ error?: string }> {
  const { booking, error } = await addBooking(input)
  if (!booking) return { error }

  redirect(`/bookings/${booking.id}`)
}

// Pay: holds the seats for 5 minutes, then returns the SSLCommerz page for this booking.
export async function payForBooking(bookingId: string): Promise<{ url?: string; error?: string }> {
  const { booking, error } = await holdBooking(bookingId)
  if (!booking) return { error }

  return startPaymentSession(booking.id)
}
