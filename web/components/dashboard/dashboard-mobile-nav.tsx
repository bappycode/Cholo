"use client"

import { Fragment } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"

import type { NavGroup } from "@/components/dashboard/nav-types"
import { WaitingCount } from "@/components/dashboard/waiting-count"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type DashboardMobileNavProps = {
  menuLabel: string
  groups: NavGroup[]
}

export function DashboardMobileNav({ menuLabel, groups }: DashboardMobileNavProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="lg" className="w-full justify-start" />}>
        <Menu aria-hidden />
        {menuLabel}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="min-w-64">
        {groups.map((group, index) => (
          <Fragment key={group.label ?? "main"}>
            {index > 0 ? <DropdownMenuSeparator /> : null}
            {group.label ? (
              <p className="px-2.5 py-1.5 text-xs font-medium text-muted-foreground">{group.label}</p>
            ) : null}

            {group.items.map(({ label, href, icon, waiting }) => (
              <DropdownMenuItem key={href} render={<Link href={href} />}>
                {icon}
                <span className="flex-1">{label}</span>
                {waiting ? <WaitingCount count={waiting} /> : null}
              </DropdownMenuItem>
            ))}
          </Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
