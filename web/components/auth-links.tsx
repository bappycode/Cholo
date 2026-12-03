import Link from "next/link"

import { cn } from "@/lib/utils"

const baseStyle =
  "inline-flex h-10 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors"

export function AuthLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-2", className)}>
      <Link
        href="/sign-in"
        className={cn(baseStyle, "border border-ink/15 text-ink hover:bg-ink/5")}
      >
        Sign in
      </Link>
      <Link
        href="/sign-up"
        className={cn(baseStyle, "bg-brand text-white hover:bg-brand-dark")}
      >
        Sign up
      </Link>
    </div>
  )
}
