import { RoadStrip } from "@/components/road-strip"
import { TicketSearch } from "@/components/ticket-search"

export function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-4rem)] flex-col bg-mist">
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-4 py-14 lg:grid-cols-2">
        <div>
          <h1 className="font-heading text-5xl leading-[1.05] font-bold tracking-tight text-balance text-ink lg:text-6xl">
            Choose your route and pick your seat
          </h1>
          <p className="mt-5 max-w-md text-lg text-balance text-ink/70">
            Compare buses from many operators and pay online in BDT.
          </p>
        </div>

        <div className="lg:justify-self-end">
          <TicketSearch />
        </div>
      </div>

      <RoadStrip />
    </section>
  )
}
