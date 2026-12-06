import { adminNavGroups } from "@/components/admin/admin-nav"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell navLabel="Admin" menuLabel="Admin menu" groups={adminNavGroups}>
      {children}
    </DashboardShell>
  )
}
