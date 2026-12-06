import { notFound } from "next/navigation"

import { SeatPicker } from "@/components/trips/seat-picker"
import { formatDate, formatTime } from "@/lib/format"
import { getSession } from "@/lib/session"
import { getTrip } from "@/lib/trips"

type TripPageProps = {
  params: Promise<{ busId: string; routeIndex: string }>
  searchParams: Promise<{ date?: string }>
}

export default async function TripPage({ params, searchParams }: TripPageProps) {
  const [{ busId, routeIndex }, { date = "" }] = await Promise.all([params, searchParams])

  const trip = await getTrip(busId, routeIndex, date)
  if (!trip) notFound()

  const session = await getSession()
  const role = session?.user.role
  const canBook = Boolean(session) && role !== "OPERATOR" && role !== "ADMIN"

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-heading text-3xl font-bold tracking-tight">
        {trip.from} → {trip.to}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {trip.busName} · {trip.seatType} · {formatDate(trip.date)}, departs {formatTime(trip.departureTime)}
      </p>

      {trip.departed ? (
        <p className="mt-8 text-muted-foreground">This bus has already left. Search for another trip.</p>
      ) : (
        <SeatPicker trip={trip} isSignedIn={Boolean(session)} canBook={canBook} />
      )}
    </div>
  )
}
