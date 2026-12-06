import { Badge, type BadgeVariant } from "@/components/ui/badge"
import type { UserRole } from "@/lib/roles"

export const roleLabels: Record<UserRole, string> = {
  PASSENGER: "Passenger",
  OPERATOR: "Operator",
  ADMIN: "Admin",
}

const roleVariants: Record<UserRole, BadgeVariant> = {
  PASSENGER: "secondary",
  OPERATOR: "success",
  ADMIN: "default",
}

export function RoleBadge({ role }: { role: UserRole }) {
  return <Badge variant={roleVariants[role]}>{roleLabels[role]}</Badge>
}
