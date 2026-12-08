import { notFound } from "next/navigation"

import { BookingResult } from "@/components/bookings/booking-result"
import { getBooking } from "@/lib/bookings"

// The payment page: the booking, and the Pay button while it can still be paid.
export default async function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const booking = await getBooking(id)
  if (!booking) notFound()

  return <BookingResult booking={booking} />
}
