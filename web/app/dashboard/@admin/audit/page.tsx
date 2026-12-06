import { auditEntries } from "@/components/admin/demo-data"
import { PageHeader } from "@/components/dashboard/page-header"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function AuditRecordsPage() {
  return (
    <>
      <PageHeader
        title="Audit records"
        description="A read-only record of what admins did. The platform creates each entry."
      />

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>When</TableHead>
            <TableHead>Admin</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Target</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {auditEntries.map((entry) => (
            <TableRow key={entry.id}>
              <TableCell className="whitespace-nowrap text-muted-foreground">{entry.when}</TableCell>
              <TableCell>{entry.admin}</TableCell>
              <TableCell className="font-medium">{entry.action}</TableCell>
              <TableCell>{entry.target}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
