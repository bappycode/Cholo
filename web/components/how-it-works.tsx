const steps = [
  {
    title: "Search",
    description: "Enter where you are going and the day you want to travel.",
  },
  {
    title: "Pick your seats",
    description: "See which seats are free on the bus and choose yours.",
  },
  {
    title: "Pay online",
    description: "Pay in BDT. Your seats are confirmed once the payment is verified.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <h2 className="font-heading text-3xl font-bold tracking-tight">How it works</h2>

        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-primary pt-5">
              <span className="font-heading text-sm font-bold text-primary">
                Step {index + 1}
              </span>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
