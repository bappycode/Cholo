"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"

import { AccountMenu } from "@/components/account-menu"
import { buttonVariants } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

export function AuthLinks({ className }: { className?: string }) {
  const { data: session } = useSession()
  const name = session?.user.name
  const pathName = usePathname()
  const searchParams = useSearchParams()

  const isAuthPage = pathName.startsWith("/sign-in") || pathName.startsWith("/sign-up")
  const currentUrl = searchParams.size ? `${pathName}?${searchParams}` : pathName
  const next = isAuthPage ? (searchParams.get("next") ?? "/") : currentUrl

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {name ? (
        <>
          <span className="text-sm font-medium">Welcome, {name}!</span>
          <AccountMenu />
        </>
      ) : (
        <>
          <Link href={`/sign-in?next=${encodeURIComponent(next)}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
            Sign in
          </Link>
          <Link href={`/sign-up?next=${encodeURIComponent(next)}`} className={buttonVariants({ size: "lg" })}>
            Sign up
          </Link>
        </>
      )}
    </div>
  )
}
