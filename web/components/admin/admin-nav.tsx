import { Bus, LayoutDashboard, ScrollText, Tag, Ticket, Users } from "lucide-react"

import { fareChangesWaiting } from "@/components/admin/demo-data"
import type { NavGroup } from "@/components/dashboard/nav-types"

export const adminNavGroups: NavGroup[] = [
  {
    items: [
      { label: "Overview", href: "/dashboard", icon: <LayoutDashboard aria-hidden /> },
      { label: "Bookings", href: "/dashboard/bookings", icon: <Ticket aria-hidden /> },
      { label: "Users", href: "/dashboard/users", icon: <Users aria-hidden /> },
      { label: "Listing moderation", href: "/dashboard/listings", icon: <Bus aria-hidden /> },
      { label: "Fare changes", href: "/dashboard/fares", icon: <Tag aria-hidden />, waiting: fareChangesWaiting },
      { label: "Audit records", href: "/dashboard/audit", icon: <ScrollText aria-hidden /> },
    ],
  },
]
