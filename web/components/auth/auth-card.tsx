import Link from "next/link"

type AuthCardProps = {
  title: string
  description: string
  footerText: string
  footerLinkLabel: string
  footerLinkHref: string
  children: React.ReactNode
}

export function AuthCard({
  title,
  description,
  footerText,
  footerLinkLabel,
  footerLinkHref,
  children,
}: AuthCardProps) {
  return (
    <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl shadow-ink/10 sm:p-8">
      <h1 className="font-heading text-3xl font-bold text-ink">{title}</h1>
      <p className="mt-2 text-ink/70">{description}</p>

      <div className="mt-6">{children}</div>

      <p className="mt-6 text-center text-sm text-ink/70">
        {footerText}{" "}
        <Link href={footerLinkHref} className="font-semibold text-brand hover:underline">
          {footerLinkLabel}
        </Link>
      </p>
    </div>
  )
}
