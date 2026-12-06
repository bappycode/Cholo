import { Suspense } from "react"
import Link from "next/link"
import { Bus } from "lucide-react"

import { AuthLinks } from "@/components/auth-links"
import { DashboardLink } from "@/components/dashboard-link"
import { MobileMenu } from "@/components/mobile-menu"

const navLinkClass = "text-sm font-medium text-muted-foreground hover:text-foreground"

const navLinks = [
  { label: "Search buses", href: "/#search" },
  { label: "How it works", href: "/#how-it-works" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Bus className="size-5" aria-hidden />
          </span>
          <span className="font-heading text-xl font-bold">Cholo</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}
          <DashboardLink className={navLinkClass} />
          <Suspense fallback={null}>
            <AuthLinks />
          </Suspense>
        </nav>

        <MobileMenu links={navLinks} />
      </div>
    </header>
  )
}
