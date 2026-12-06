import { Armchair, Bus, CreditCard } from "lucide-react"

import { HeroScene } from "@/components/hero-scene"
import { TicketSearch } from "@/components/ticket-search"

const highlights = [
  { icon: Bus, text: "Buses from many operators" },
  { icon: Armchair, text: "Choose your own seat" },
  { icon: CreditCard, text: "Pay online in BDT" },
]

export function Hero() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-6 md:pt-24 lg:grid-cols-2">
        <div>
          <h1 className="font-heading text-4xl leading-[1.05] font-bold tracking-tight text-balance md:text-5xl lg:text-6xl">
            Choose your route and pick your seat
          </h1>

          <ul className="mt-8 flex flex-col gap-3 text-lg text-primary-foreground/85">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon className="size-5 text-signal" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:justify-self-end">
          <TicketSearch />
        </div>
      </div>

      <HeroScene />
    </section>
  )
}
