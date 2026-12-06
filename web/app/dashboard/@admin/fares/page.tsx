import { fareChanges } from "@/components/admin/demo-data"
import { PageHeader } from "@/components/dashboard/page-header"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

function formatFare(amount: number) {
  return `BDT ${amount.toLocaleString("en-US")}`
}

function formatDifference(currentFare: number, requestedFare: number) {
  const difference = requestedFare - currentFare
  return `${difference > 0 ? "+" : "-"}${formatFare(Math.abs(difference))}`
}

export default function FareChangesPage() {
  return (
    <>
      <PageHeader
        title="Fare changes"
        description="Operators ask to change a fare. Approve or reject each request."
      />

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Route</TableHead>
            <TableHead>Current fare</TableHead>
            <TableHead>Requested fare</TableHead>
            <TableHead>Requested on</TableHead>
            <TableHead className="text-right">Decision</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fareChanges.map((change) => (
            <TableRow key={change.id}>
              <TableCell>
                <p className="font-medium">{change.route}</p>
                <p className="text-muted-foreground">{change.operator}</p>
              </TableCell>
              <TableCell className="whitespace-nowrap tabular-nums">{formatFare(change.currentFare)}</TableCell>
              <TableCell className="whitespace-nowrap tabular-nums">
                <p className="font-medium">{formatFare(change.requestedFare)}</p>
                <p className="text-muted-foreground">
                  {formatDifference(change.currentFare, change.requestedFare)}
                </p>
              </TableCell>
              <TableCell className="whitespace-nowrap">{change.requestedOn}</TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <Button size="sm">Approve</Button>
                  <Button variant="outline" size="sm">Reject</Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
