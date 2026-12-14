import { redirect } from "next/navigation"

import { BookingsTable } from "@/components/dashboard/bookings-table"
import { PageHeader } from "@/components/dashboard/page-header"
import { listDashboardBookings } from "@/lib/dashboard-bookings"
import { getOperatorSession } from "@/lib/operator"

export default async function OperatorBookingsPage() {
  // All three dashboards render on the server, so this page checks the role itself.
  const session = await getOperatorSession()
  if (!session) redirect("/dashboard")

  const bookings = await listDashboardBookings("operator")

  return (
    <>
      <PageHeader title="Bookings" description={`Bookings on your buses, newest first (${bookings.length}).`} />
      <BookingsTable bookings={bookings} />
    </>
  )
}
