import { AuthFooterLink } from "@/components/auth/auth-footer-link"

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
    <div className="w-full max-w-sm">
      <h1 className="font-heading text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 text-muted-foreground">{description}</p>

      <div className="mt-8">{children}</div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        {footerText}{" "}
        <AuthFooterLink href={footerLinkHref}>{footerLinkLabel}</AuthFooterLink>
      </p>
    </div>
  )
}
