import { Suspense } from "react"

import { AuthSidePanel } from "@/components/auth/auth-side-panel"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      <AuthSidePanel />
      <section className="flex items-center justify-center px-4 py-12">
        <Suspense>{children}</Suspense>
      </section>
    </div>
  )
}
