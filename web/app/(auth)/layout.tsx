export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="grid min-h-[calc(100svh-4rem)] place-items-center bg-mist px-4 py-10">
      {children}
    </section>
  )
}
