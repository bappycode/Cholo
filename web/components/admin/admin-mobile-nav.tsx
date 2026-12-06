"use client"

import Link from "next/link"
import { Menu } from "lucide-react"

import { adminNavItems } from "@/components/admin/admin-nav-items"
import { WaitingCount } from "@/components/admin/waiting-count"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function AdminMobileNav() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="lg" className="w-full justify-start" />}>
        <Menu aria-hidden />
        Admin menu
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="min-w-64">
        {adminNavItems.map(({ label, href, icon: Icon, waiting }) => (
          <DropdownMenuItem key={href} render={<Link href={href} />}>
            <Icon aria-hidden />
            <span className="flex-1">{label}</span>
            {waiting ? <WaitingCount count={waiting} /> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
