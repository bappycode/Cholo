import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { auditEntries, fareChangesWaiting } from "@/components/admin/demo-data"
import { PageHeader } from "@/components/dashboard/page-header"
import { WaitingCount } from "@/components/dashboard/waiting-count"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const queues = [
  {
    title: "Fare changes waiting for approval",
    description: "Operators have asked to change a fare.",
    href: "/dashboard/fares",
    waiting: fareChangesWaiting,
  },
  {
    title: "Users",
    description: "Change who is a passenger, an operator or an admin.",
    href: "/dashboard/users",
    waiting: 0,
  },
  {
    title: "Listing moderation",
    description: "Hide or remove a listing when it is needed.",
    href: "/dashboard/listings",
    waiting: 0,
  },
]

export default function AdminOverviewPage() {
  return (
    <>
      <PageHeader
        title="Admin console"
        description="The decisions waiting for you, and what you did recently."
      />

      <section aria-labelledby="waiting-heading">
        <h2 id="waiting-heading" className="font-heading text-lg font-semibold">
          Waiting for you
        </h2>

        <Card className="mt-3 gap-0 py-0">
          <div className="divide-y">
            {queues.map(({ title, description, href, waiting }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-4 px-4 py-4 hover:bg-muted/50"
              >
                <div className="flex-1">
                  <p className="font-medium">{title}</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
                {waiting ? <WaitingCount count={waiting} /> : null}
                <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
              </Link>
            ))}
          </div>
        </Card>
      </section>

      <section aria-labelledby="recent-heading" className="mt-10">
        <div className="flex items-baseline justify-between">
          <h2 id="recent-heading" className="font-heading text-lg font-semibold">
            Recent actions
          </h2>
          <Link href="/dashboard/audit" className="text-sm font-medium text-primary hover:underline">
            View all audit records
          </Link>
        </div>

        <div className="mt-3">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>When</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Target</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditEntries.slice(0, 4).map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{entry.when}</TableCell>
                  <TableCell className="font-medium">{entry.action}</TableCell>
                  <TableCell>{entry.target}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </>
  )
}
