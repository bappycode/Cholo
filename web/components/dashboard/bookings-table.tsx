import { Badge, type BadgeVariant } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { DashboardBooking } from "@/lib/dashboard-bookings"
import { formatBdt, formatDate, formatTime } from "@/lib/format"

const statusVariants: Record<DashboardBooking["status"], BadgeVariant> = {
  Confirmed: "success",
  "Awaiting Payment": "warning",
  Initiated: "outline",
  Closed: "secondary",
}

// When the booking was made, in Bangladesh time.
const bookedOn = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "Asia/Dhaka" })

// The bookings table used by the admin and operator dashboards.
// showAdminColumns adds the passenger's email and the operator's name.
export function BookingsTable({ bookings, showAdminColumns = false }: { bookings: DashboardBooking[]; showAdminColumns?: boolean }) {
  const columns = showAdminColumns ? 8 : 7

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Booked on</TableHead>
          <TableHead>Passenger</TableHead>
          {showAdminColumns ? <TableHead>Operator</TableHead> : null}
          <TableHead>Trip</TableHead>
          <TableHead>Travel date</TableHead>
          <TableHead>Seats</TableHead>
          <TableHead className="text-right">Amount</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {bookings.length === 0 ? (
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={columns} className="py-10 text-center text-muted-foreground">
              No bookings yet.
            </TableCell>
          </TableRow>
        ) : null}

        {bookings.map((booking) => (
          <TableRow key={booking.id}>
            <TableCell className="whitespace-nowrap">{bookedOn.format(new Date(booking.createdAt))}</TableCell>
            <TableCell>
              <p className="font-medium">{booking.passengerName ?? "Unknown"}</p>
              {showAdminColumns ? <p className="text-xs text-muted-foreground">{booking.passengerEmail}</p> : null}
            </TableCell>
            {showAdminColumns ? <TableCell>{booking.operatorName ?? "Unknown"}</TableCell> : null}
            <TableCell>
              <p className="font-medium whitespace-nowrap">
                {booking.trip.from} → {booking.trip.to}
              </p>
              <p className="text-xs text-muted-foreground">{booking.trip.busName}</p>
            </TableCell>
            <TableCell className="whitespace-nowrap">
              <p>{formatDate(booking.trip.date)}</p>
              <p className="text-xs text-muted-foreground">{formatTime(booking.trip.departureTime)}</p>
            </TableCell>
            <TableCell>{booking.seats.join(", ")}</TableCell>
            <TableCell className="text-right whitespace-nowrap tabular-nums">
              {formatBdt(booking.totalChargedPaisa / 100)}
            </TableCell>
            <TableCell>
              <Badge variant={statusVariants[booking.status]}>{booking.status}</Badge>
              {booking.refundStatus ? (
                <p className="mt-1 text-xs text-muted-foreground">Refund {booking.refundStatus}</p>
              ) : null}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
