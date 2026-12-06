import Link from "next/link"

import { PageHeader } from "@/components/dashboard/page-header"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { formatBdt } from "@/lib/format"

// A sample figure until bookings exist and earnings can be worked out.
const totalEarnings = 184500

export default function EarningsPage() {
  return (
    <>
      <PageHeader title="Your earnings" description="A summary of what your company has earned." />

      <Card className="max-w-md">
        <CardHeader>
          <CardDescription>Total earnings</CardDescription>
          <CardTitle className="text-4xl font-bold tabular-nums">{formatBdt(totalEarnings)}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Ready to be paid out? Send a settlement request.</p>
        </CardContent>
        <CardFooter>
          <Link href="/dashboard/settlement" className={buttonVariants({ size: "lg" })}>
            Request settlement
          </Link>
        </CardFooter>
      </Card>
    </>
  )
}
