import { notFound } from "next/navigation"

import { BookingResult } from "@/components/bookings/booking-result"
import { getBooking } from "@/lib/bookings"

type PaymentFailPageProps = {
  searchParams: Promise<{ bookingId?: string; reason?: string }>
}

// The API sends the customer here after a failed or cancelled payment, or a hold that ran out.
export default async function PaymentFailPage({ searchParams }: PaymentFailPageProps) {
  const { bookingId, reason } = await searchParams

  const booking = bookingId ? await getBooking(bookingId) : null
  if (!booking) notFound()

  return <BookingResult booking={booking} reason={reason} />
}
