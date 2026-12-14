import { Banknote, BusFront, LayoutDashboard, Ticket, Wallet } from "lucide-react"

import type { NavGroup } from "@/components/dashboard/nav-types"

export const operatorNavGroups: NavGroup[] = [
  {
    items: [
      { label: "Overview", href: "/dashboard", icon: <LayoutDashboard aria-hidden /> },
      { label: "Bookings", href: "/dashboard/bookings", icon: <Ticket aria-hidden /> },
    ],
  },
  {
    label: "Fleet",
    items: [{ label: "Buses", href: "/dashboard/buses", icon: <BusFront aria-hidden /> }],
  },
  {
    label: "Money",
    items: [
      { label: "Earnings", href: "/dashboard/earnings", icon: <Wallet aria-hidden /> },
      { label: "Settlement", href: "/dashboard/settlement", icon: <Banknote aria-hidden /> },
    ],
  },
]
