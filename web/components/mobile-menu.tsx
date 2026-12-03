"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import { AuthLinks } from "@/components/auth-links"

type MobileMenuProps = {
  links: { label: string; href: string }[]
}

export function MobileMenu({ links }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(!isOpen)}
        className="grid size-10 place-items-center rounded-full text-ink hover:bg-ink/5"
      >
        {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>

      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-16 border-b border-ink/10 bg-white p-4 shadow-lg"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 font-medium hover:bg-ink/5"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <AuthLinks className="mt-4 flex-col" />
        </div>
      )}
    </div>
  )
}
