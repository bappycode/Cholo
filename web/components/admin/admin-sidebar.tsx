"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { adminNavItems } from "@/components/admin/admin-nav-items"
import { WaitingCount } from "@/components/admin/waiting-count"
import { cn } from "@/lib/utils"

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <nav aria-label="Admin" className="flex flex-col gap-1">
      {adminNavItems.map(({ label, href, icon: Icon, waiting }) => {
        const isActive = pathname === href

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="size-4" aria-hidden />
            <span className="flex-1">{label}</span>
            {waiting ? <WaitingCount count={waiting} /> : null}
          </Link>
        )
      })}
    </nav>
  )
}
