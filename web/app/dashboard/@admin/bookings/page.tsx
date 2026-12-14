import { redirect } from "next/navigation"

import { BookingsTable } from "@/components/dashboard/bookings-table"
import { PageHeader } from "@/components/dashboard/page-header"
import { getAdminSession } from "@/lib/admin"
import { listDashboardBookings } from "@/lib/dashboard-bookings"

export default async function AdminBookingsPage() {
  // All three dashboards render on the server, so this page checks the role itself.
  const session = await getAdminSession()
  if (!session) redirect("/dashboard")

  const bookings = await listDashboardBookings("admin")

  return (
    <>
      <PageHeader title="Bookings" description={`Every booking on Cholo, newest first (${bookings.length}).`} />
      <BookingsTable bookings={bookings} showAdminColumns />
    </>
  )
}
