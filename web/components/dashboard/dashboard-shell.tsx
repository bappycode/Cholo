import { DashboardMobileNav } from "@/components/dashboard/dashboard-mobile-nav"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import type { NavGroup } from "@/components/dashboard/nav-types"

type DashboardShellProps = {
  navLabel: string
  menuLabel: string
  groups: NavGroup[]
  children: React.ReactNode
}

// The frame every role's dashboard shares: a sidebar on large screens, a menu on small ones.
export function DashboardShell({ navLabel, menuLabel, groups, children }: DashboardShellProps) {
  return (
    <div className="mx-auto flex max-w-7xl gap-10 px-4 py-8">
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-24">
          <DashboardSidebar navLabel={navLabel} groups={groups} />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mb-6 lg:hidden">
          <DashboardMobileNav menuLabel={menuLabel} groups={groups} />
        </div>
        {children}
      </div>
    </div>
  )
}
