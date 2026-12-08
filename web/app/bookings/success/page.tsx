import { notFound } from "next/navigation"

import { BookingResult } from "@/components/bookings/booking-result"
import { getBooking } from "@/lib/bookings"

// The API sends the customer here after SSLCommerz reports a successful payment.
export default async function PaymentSuccessPage({ searchParams }: { searchParams: Promise<{ bookingId?: string }> }) {
  const { bookingId } = await searchParams

  const booking = bookingId ? await getBooking(bookingId) : null
  if (!booking) notFound()

  return <BookingResult booking={booking} />
}
