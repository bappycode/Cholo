"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import type { NavGroup } from "@/components/dashboard/nav-types"
import { WaitingCount } from "@/components/dashboard/waiting-count"
import { cn } from "@/lib/utils"

type DashboardSidebarProps = {
  navLabel: string
  groups: NavGroup[]
}

export function DashboardSidebar({ navLabel, groups }: DashboardSidebarProps) {
  const pathname = usePathname()

  return (
    <nav aria-label={navLabel} className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.label ?? "main"} className="flex flex-col gap-1">
          {group.label ? (
            <p className="px-3 pb-1 text-xs font-medium text-muted-foreground">{group.label}</p>
          ) : null}

          {group.items.map(({ label, href, icon, waiting }) => {
            const isActive = pathname === href

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium [&_svg]:size-4",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {icon}
                <span className="flex-1">{label}</span>
                {waiting ? <WaitingCount count={waiting} /> : null}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
