"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"

type AuthFooterLinkProps = {
  href: string
  children: React.ReactNode
}

export function AuthFooterLink({ href, children }: AuthFooterLinkProps) {
  const next = useSearchParams().get("next")
  const target = next ? `${href}?next=${encodeURIComponent(next)}` : href

  return (
    <Link href={target} className="font-medium text-primary hover:underline">
      {children}
    </Link>
  )
}