import Link from "next/link"
import { Plus } from "lucide-react"

import { PageHeader } from "@/components/dashboard/page-header"
import { buttonVariants } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatBdt, formatTime } from "@/lib/format"
import { getOperatorSession } from "@/lib/operator"
import { listBuses } from "@/lib/operator-buses"

export default async function BusesPage() {
  if (!(await getOperatorSession())) return null

  const buses = await listBuses()

  return (
    <>
      <PageHeader
        title="Your buses"
        description="Each bus has its seat layout, the routes it runs, and a fare and departure time for each route."
        action={
          <Link href="/dashboard/buses/new" className={buttonVariants({ size: "lg" })}>
            <Plus aria-hidden />
            Add bus
          </Link>
        }
      />

      {buses.length === 0 ? (
        <p className="text-muted-foreground">You have not added a bus yet.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Bus</TableHead>
              <TableHead>Seats</TableHead>
              <TableHead>Routes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {buses.map((bus) => (
              <TableRow key={bus.id}>
                <TableCell>
                  <p className="font-medium">{bus.name}</p>
                  <p className="text-muted-foreground">{bus.registrationNumber}</p>
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  <span className="tabular-nums">{bus.seatCount}</span>{" "}
                  <span className="text-muted-foreground">{bus.seatType}</span>
                </TableCell>
                <TableCell>
                  <ul className="flex flex-col gap-0.5">
                    {bus.routes.map((route) => (
                      <li key={`${route.from}-${route.to}-${route.departureTime}`} className="whitespace-nowrap">
                        {route.from} → {route.to}{" "}
                        <span className="text-muted-foreground tabular-nums">
                          {formatTime(route.departureTime)} · {formatBdt(route.farePaisa / 100)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </>
  )
}
