import { Lock } from "lucide-react"

import { listings } from "@/components/admin/demo-data"
import { SearchBox } from "@/components/admin/search-box"
import { StatusBadge } from "@/components/admin/status-badge"
import { PageHeader } from "@/components/dashboard/page-header"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function ListingModerationPage() {
  return (
    <>
      <PageHeader
        title="Listing moderation"
        description="Hide or remove a listing. A listing with active bookings cannot be hidden or removed."
      />

      <div className="mb-4 flex sm:justify-end">
        <SearchBox placeholder="Search listings" />
      </div>

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Listing</TableHead>
            <TableHead>Operator</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {listings.map((listing) => {
            const isBlocked = listing.hasActiveBookings
            const isClosed = listing.status !== "Listed"

            return (
              <TableRow key={listing.id}>
                <TableCell>
                  <p className="font-medium">{listing.route}</p>
                  <p className="text-muted-foreground">{listing.busType}</p>
                </TableCell>
                <TableCell>{listing.operator}</TableCell>
                <TableCell>
                  <StatusBadge status={listing.status} />
                </TableCell>
                <TableCell>
                  {isClosed ? null : (
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled={isBlocked}>Hide</Button>
                        <Button variant="outline" size="sm" disabled={isBlocked}>Remove</Button>
                      </div>
                      {isBlocked ? (
                        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Lock className="size-3" aria-hidden />
                          Active bookings. Hide and Remove are blocked.
                        </p>
                      ) : null}
                    </div>
                  )}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </>
  )
}
