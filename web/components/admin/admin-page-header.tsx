type AdminPageHeaderProps = {
  title: string
  description: string
}

export function AdminPageHeader({ title, description }: AdminPageHeaderProps) {
  return (
    <header className="mb-8">
      <h1 className="font-heading text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 max-w-prose text-muted-foreground">{description}</p>
    </header>
  )
}
