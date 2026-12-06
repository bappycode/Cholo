import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { operatorNavGroups } from "@/components/operator/operator-nav"

export default function OperatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell navLabel="Operator" menuLabel="Operator menu" groups={operatorNavGroups}>
      {children}
    </DashboardShell>
  )
}
