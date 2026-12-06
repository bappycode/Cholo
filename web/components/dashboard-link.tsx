"use client"

import Link from "next/link"

import { useSession } from "@/lib/auth-client"

type DashboardLinkProps = {
  className?: string
  onClick?: () => void
}

// Shown in the main menu only when someone is signed in.
export function DashboardLink({ className, onClick }: DashboardLinkProps) {
  const { data: session } = useSession()

  if (!session) return null

  return (
    <Link href="/dashboard" onClick={onClick} className={className}>
      Dashboard
    </Link>
  )
}
