import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import { searchTrips } from "@/lib/trips"

type SearchPageProps = {
  searchParams: Promise<{ origin?: string; destination?: string; date?: string }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { origin = "", destination = "", date = "" } = await searchParams
  const hasSearch = Boolean(origin && destination && date)
  const { trips, error } = hasSearch ? await searchTrips({ origin, destination, date }) : {}

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-heading text-3xl font-bold tracking-tight">
        {hasSearch ? `${origin} → ${destination}` : "Find your bus"}
      </h1>
      {hasSearch ? <p className="mt-2 text-muted-foreground">{formatDate(date)}</p> : null}

      {!hasSearch ? (
        <p className="mt-6 text-muted-foreground">
          Enter where you are going from and to, and the date.{" "}
          <Link href="/#search" className="text-primary underline underline-offset-4">
            Search buses
          </Link>
        </p>
      ) : error ? (
        <p role="alert" className="mt-6 text-destructive">
          {error}
        </p>
      ) : trips?.length === 0 ? (
        <p className="mt-6 text-muted-foreground">No buses found for this route and date. Try another date.</p>
      ) : (
        <ul className="mt-8 flex flex-col gap-4">
          {trips?.map((trip) => (
            <li key={`${trip.busId}-${trip.routeIndex}`}>
              <Card className="flex-row flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <p className="font-heading text-lg font-semibold">{trip.busName}</p>
                  <p className="text-sm text-muted-foreground">
                    {trip.seatType} · departs {formatTime(trip.departureTime)}
                  </p>
                  <p className="mt-1 text-sm">
                    {trip.seatsLeft === 0 ? "Sold out" : `${trip.seatsLeft} seats left`}
                  </p>
                </div>

                <div className="flex items-center gap-5">
                  <p className="text-xl font-bold tabular-nums">
                    {formatBdt(trip.farePaisa / 100)}
                    <span className="block text-xs font-normal text-muted-foreground">per seat</span>
                  </p>
                  {trip.seatsLeft > 0 ? (
                    <Link
                      href={`/trips/${trip.busId}/${trip.routeIndex}?date=${trip.date}`}
                      className={buttonVariants({ size: "lg" })}
                    >
                      Choose seats
                    </Link>
                  ) : null}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
