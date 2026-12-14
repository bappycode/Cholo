"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { payForBooking } from "@/lib/booking-actions"
import { formatBdt } from "@/lib/format"

type PayButtonProps = {
  bookingId: string
  totalPaisa: number
}

export function PayButton({ bookingId, totalPaisa }: PayButtonProps) {
  const router = useRouter()
  const [error, setError] = useState<string>()
  const [isClicked, setIsClicked] = useState(false) // stays true until the page is reloaded
  const [isPending, startTransition] = useTransition()

  function pay() {
    // One click only: a second click could open a second payment for the same booking.
    setIsClicked(true)
    setError(undefined)
    startTransition(async () => {
      const result = await payForBooking(bookingId)
      if (result.url) {
        window.location.assign(result.url)
        return
      }
      setError(result.error ?? "Payment could not be started. Reload the page to try again.")
      router.refresh() // the booking may have closed, for example when a seat was taken
    })
  }

  return (
    <div className="space-y-3">
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <Button size="lg" className="w-full" disabled={isClicked} onClick={pay}>
        {isPending ? "Opening payment…" : `Pay ${formatBdt(totalPaisa / 100)}`}
      </Button>
    </div>
  )
}
