"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import { AuthLinks } from "@/components/auth-links"
import { DashboardLink } from "@/components/dashboard-link"
import { Button } from "@/components/ui/button"

type MobileMenuProps = {
  links: { label: string; href: string }[]
}

export function MobileMenu({ links }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)
  const linkClass = "rounded-lg px-3 py-3 font-medium hover:bg-muted"

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon-lg"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
      </Button>

      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b bg-background p-4 shadow-lg"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={closeMenu} className={linkClass}>
                {link.label}
              </Link>
            ))}
            <DashboardLink onClick={closeMenu} className={linkClass} />
          </nav>
          <Suspense fallback={null}>
            <AuthLinks className="mt-4 flex-col" />
          </Suspense>
        </div>
      )}
    </div>
  )
}
