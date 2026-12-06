"use client"

import { useState, useTransition } from "react"
import Link from "next/link"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MAX_SEATS_PER_BOOKING } from "@/lib/booking-rules"
import { createBooking } from "@/lib/booking-actions"
import { formatBdt } from "@/lib/format"
import type { TripDetail } from "@/lib/trips"
import { cn } from "@/lib/utils"

type SeatPickerProps = {
  trip: TripDetail
  isSignedIn: boolean
  canBook: boolean
}

export function SeatPicker({ trip, isSignedIn, canBook }: SeatPickerProps) {
  const [selected, setSelected] = useState<string[]>([])
  const [error, setError] = useState<string>()
  const [isPending, startTransition] = useTransition()

  function toggleSeat(label: string) {
    setError(undefined)

    if (selected.includes(label)) {
      setSelected(selected.filter((seat) => seat !== label))
    } else if (selected.length >= MAX_SEATS_PER_BOOKING) {
      setError(`You can book up to ${MAX_SEATS_PER_BOOKING} seats at a time.`)
    } else {
      setSelected([...selected, label])
    }
  }

  // After signing in, the passenger comes back to this exact trip and date.
  const tripPath = `/trips/${trip.busId}/${trip.routeIndex}?date=${trip.date}`
  const signInHref = `/sign-in?next=${encodeURIComponent(tripPath)}`

  function book() {
    setError(undefined)
    startTransition(async () => {
      const result = await createBooking({
        busId: trip.busId,
        routeIndex: trip.routeIndex,
        date: trip.date,
        seats: selected,
      })
      if (result?.error) setError(result.error)
    })
  }

  return (
    <div className="mt-8 grid gap-8 md:grid-cols-[auto_minmax(0,1fr)]">
      <div>
        <div role="group" aria-label="Choose your seats" className="flex w-fit flex-col gap-2 rounded-2xl bg-muted p-5">
          {trip.rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex gap-2">
              {row.map((seat, cellIndex) =>
                seat === null ? (
                  <span key={cellIndex} className="w-6" />
                ) : (
                  <button
                    key={seat.label}
                    type="button"
                    disabled={seat.taken}
                    aria-pressed={selected.includes(seat.label)}
                    aria-label={`Seat ${seat.label}${seat.taken ? ", taken" : ""}`}
                    onClick={() => toggleSeat(seat.label)}
                    className={cn(
                      "size-10 rounded-lg border text-xs font-medium focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                      seat.taken && "cursor-not-allowed border-transparent bg-foreground/10 text-muted-foreground/60 line-through",
                      !seat.taken && !selected.includes(seat.label) && "bg-background hover:border-primary",
                      selected.includes(seat.label) && "border-primary bg-primary text-primary-foreground"
                    )}
                  >
                    {seat.label}
                  </button>
                )
              )}
            </div>
          ))}
        </div>

        <ul className="mt-3 flex gap-5 text-xs text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <span className="size-3 rounded border bg-background" aria-hidden /> Available
          </li>
          <li className="flex items-center gap-1.5">
            <span className="size-3 rounded bg-primary" aria-hidden /> Yours
          </li>
          <li className="flex items-center gap-1.5">
            <span className="size-3 rounded bg-foreground/10" aria-hidden /> Taken
          </li>
        </ul>
      </div>

      <Card className="h-fit">
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Your seats</p>
            <p className="mt-1 min-h-7 text-lg font-semibold">
              {selected.length > 0 ? selected.join(", ") : "Choose one or more seats"}
            </p>
          </div>

          <div className="flex items-baseline justify-between border-t pt-4">
            <span className="text-sm text-muted-foreground">
              {selected.length} × {formatBdt(trip.farePaisa / 100)}
            </span>
            <span className="text-2xl font-bold tabular-nums">
              {formatBdt((selected.length * trip.farePaisa) / 100)}
            </span>
          </div>

          <p className="text-xs text-muted-foreground">
            Tickets are not refunded. If the operator cancels the trip, you get credit to use on any operator.
          </p>

          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}

          {canBook ? (
            <Button size="lg" className="w-full" disabled={selected.length === 0 || isPending} onClick={book}>
              {isPending ? "Booking…" : "Book seats"}
            </Button>
          ) : isSignedIn ? (
            <p className="text-sm text-muted-foreground">Only passenger accounts can book tickets.</p>
          ) : (
            <Link href={signInHref} className={cn(buttonVariants({ size: "lg" }), "w-full")}>
              Sign in to book
            </Link>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
