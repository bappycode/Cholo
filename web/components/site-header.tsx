import Link from "next/link"
import { Bus } from "lucide-react"
import { authClient } from "@/lib/auth-client" // import the auth client

import { AuthLinks } from "@/components/auth-links"
import { MobileMenu } from "@/components/mobile-menu"

const navLinks = [{ label: "Search buses", href: "#search" }]

export async function SiteHeader() {
  return (
    <header className="relative border-b border-ink/10 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-brand text-white">
            <Bus className="size-5" aria-hidden />
          </span>
          <span className="font-heading text-xl font-bold text-ink">Cholo</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/70 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <AuthLinks />
        </nav>

        <MobileMenu links={navLinks} />
      </div>
    </header>
  )
}
