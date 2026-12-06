import { Bus, LayoutDashboard, ScrollText, Tag, Users, type LucideIcon } from "lucide-react"

import { fareChangesWaiting } from "@/components/admin/demo-data"

type AdminNavItem = {
  label: string
  href: string
  icon: LucideIcon
  waiting?: number
}

export const adminNavItems: AdminNavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Users", href: "/dashboard/users", icon: Users },
  { label: "Listing moderation", href: "/dashboard/listings", icon: Bus },
  { label: "Fare changes", href: "/dashboard/fares", icon: Tag, waiting: fareChangesWaiting },
  { label: "Audit records", href: "/dashboard/audit", icon: ScrollText },
]
