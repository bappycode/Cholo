import type { ListingStatus } from "@/components/admin/demo-data"
import { Badge, type BadgeVariant } from "@/components/ui/badge"

const statusVariants: Record<ListingStatus, BadgeVariant> = {
  Listed: "success",
  Hidden: "warning",
  Removed: "destructive",
}

export function StatusBadge({ status }: { status: ListingStatus }) {
  return <Badge variant={statusVariants[status]}>{status}</Badge>
}
