import { redirect } from "next/navigation"

import type { UserRole } from "@/lib/roles"
import { getSession } from "@/lib/session"

type DashboardLayoutProps = {
  admin: React.ReactNode
  operator: React.ReactNode
  passenger: React.ReactNode
}

// Everyone visits /dashboard. The role decides which dashboard they see.
export default async function DashboardLayout({ admin, operator, passenger }: DashboardLayoutProps) {
  const session = await getSession()

  if (!session) {
    redirect("/sign-in?next=%2Fdashboard")
  }

  const dashboards: Record<UserRole, React.ReactNode> = {
    ADMIN: admin,
    OPERATOR: operator,
    PASSENGER: passenger,
  }
  const dashboard = dashboards[session.user.role as UserRole]

  if (!dashboard) {
    redirect("/")
  }

  return dashboard
}
