import Link from "next/link"
import { notFound } from "next/navigation"

import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getBooking } from "@/lib/bookings"
import { formatBdt, formatClockTime, formatDate, formatTime } from "@/lib/format"

export default async function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const booking = await getBooking(id)
  if (!booking) notFound()

  const { trip } = booking
  const isHeld = booking.status === "Awaiting Payment"

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="font-heading text-3xl font-bold tracking-tight">
        {isHeld ? "Your seats are held" : "Booking"}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {isHeld && booking.holdExpiresAt
          ? `Held until ${formatClockTime(booking.holdExpiresAt)}. After that the seats are free again.`
          : `Status: ${booking.status}.`}
      </p>

      <Card className="mt-8">
        <CardContent className="space-y-4">
          <div>
            <p className="font-heading text-xl font-semibold">
              {trip.from} → {trip.to}
            </p>
            <p className="text-sm text-muted-foreground">
              {trip.busName} · {formatDate(trip.date)}, departs {formatTime(trip.departureTime)}
            </p>
          </div>

          <ul className="divide-y rounded-lg border">
            {booking.seats.map((seat) => (
              <li key={seat.label} className="flex justify-between px-4 py-2 text-sm">
                <span>Seat {seat.label}</span>
                <span className="tabular-nums">{formatBdt(seat.farePaisa / 100)}</span>
              </li>
            ))}
          </ul>

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="tabular-nums">{formatBdt(booking.fareTotalPaisa / 100)}</span>
          </div>

          {isHeld ? (
            <p className="text-sm text-muted-foreground">Online payment is not available yet.</p>
          ) : null}
        </CardContent>
      </Card>

      <Link href="/#search" className={`${buttonVariants({ variant: "outline", size: "lg" })} mt-6`}>
        Search more buses
      </Link>
    </div>
  )
}
