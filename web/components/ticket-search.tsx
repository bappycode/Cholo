import { CalendarDays, CircleDot, MapPin } from "lucide-react"

import { SearchField } from "@/components/search-field"

// A bus ticket: route fields on top, a perforated line, and a yellow stub with the button.
export function TicketSearch() {
  return (
    <form
      id="search"
      action="/search"
      method="get"
      className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-xl shadow-ink/10"
    >
      <div className="flex flex-col gap-5 p-6">
        <SearchField name="origin" label="From" placeholder="Dhaka" icon={CircleDot} />
        <SearchField name="destination" label="To" placeholder="Khulna" icon={MapPin} />
        <SearchField name="date" label="Date" type="date" icon={CalendarDays} />
      </div>

      <div className="relative border-t-2 border-dashed border-ink/20 bg-signal p-6">
        <span className="absolute top-0 left-0 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mist" />
        <span className="absolute top-0 right-0 size-8 translate-x-1/2 -translate-y-1/2 rounded-full bg-mist" />

        <button
          type="submit"
          className="h-12 w-full rounded-full bg-ink font-semibold text-white transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Search buses
        </button>
        <p className="mt-3 text-center text-sm text-ink/70">Pay online in BDT</p>
      </div>
    </form>
  )
}
