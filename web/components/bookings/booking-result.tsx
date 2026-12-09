import Link from "next/link"

import { PayButton } from "@/components/bookings/pay-button"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Booking } from "@/lib/bookings"
import { formatBdt, formatClockTime, formatDate, formatTime } from "@/lib/format"
import { cn } from "@/lib/utils"

// Why a booking closed, as the payment pages pass it on: "failed", "refunded" or "notConfirmed".
export type CloseReason = string | undefined

// What the page says at the top. The booking's stored status decides; the reason only
// explains a closed booking, so a hand-typed URL cannot make a booking look paid.
function describe(booking: Booking, reason: CloseReason) {
  if (booking.status === "Confirmed") {
    return { title: "Booking confirmed", text: "Your payment went through and your seats are yours." }
  }
  if (booking.status === "Closed") {
    if (reason === "failed") {
      return { title: "Payment failed", text: "Your payment did not go through, so the seats were released." }
    }
    if (reason === "refunded") {
      // Paid after the 5-minute hold ended: the payment is given back (decision 0023).
      return {
        title: "Ticket holding expired",
        text: "Your 5 minutes to pay ran out before your payment arrived, so the seats were released. Your payment is being refunded.",
      }
    }
    return { title: "Booking closed", text: "This booking was not paid, so the seats were released." }
  }
  if (booking.status === "Awaiting Payment" && booking.holdExpiresAt) {
    return {
      title: "Your seats are held",
      text: `Held until ${formatClockTime(booking.holdExpiresAt)}. Finish paying before then, or the seats are released.`,
    }
  }
  return { title: "Pay for your seats", text: "Your seats are held for 5 minutes once you click Pay." }
}

export function BookingResult({ booking, reason }: { booking: Booking; reason?: CloseReason }) {
  const { trip } = booking
  const { title, text } = describe(booking, reason)
  const canPay = booking.status === "Initiated" || booking.status === "Awaiting Payment"
  const tripHref = `/trips/${trip.busId}/${trip.routeIndex}?date=${trip.date}`

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="font-heading text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 text-muted-foreground">{text}</p>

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

          {canPay ? (
            <>
              <p className="text-xs text-muted-foreground">
                Tickets are not refunded. If the operator cancels the trip, you get credit to use on any operator.
              </p>
              <PayButton bookingId={booking.id} totalPaisa={booking.fareTotalPaisa} />
            </>
          ) : null}
        </CardContent>
      </Card>

      {booking.status === "Closed" ? (
        <Link href={tripHref} className={cn(buttonVariants({ size: "lg" }), "mt-6")}>
          Choose seats again
        </Link>
      ) : (
        <Link href="/#search" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-6")}>
          Search more buses
        </Link>
      )}
    </div>
  )
}
