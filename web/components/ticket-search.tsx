import { CalendarDays, CircleDot, MapPin } from "lucide-react"

import { SearchField } from "@/components/search-field"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

// A bus ticket: route fields on top, a perforated line, and a yellow stub with the button.
export function TicketSearch() {
  return (
    <form id="search" action="/search" method="get" className="w-full max-w-md scroll-mt-24">
      <Card className="gap-0 py-0 shadow-2xl">
        <CardHeader className="p-6 pb-0">
          <CardTitle className="text-xl">Find your bus</CardTitle>
          <CardDescription>Search by route and travel date.</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 p-6">
          <SearchField name="origin" label="From" placeholder="Dhaka" icon={CircleDot} />
          <SearchField name="destination" label="To" placeholder="Khulna" icon={MapPin} />
          <SearchField name="date" label="Date" type="date" icon={CalendarDays} />
        </CardContent>

        <CardFooter className="relative flex-col gap-3 border-t-2 border-dashed bg-signal p-6">
          <span className="absolute top-0 left-0 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
          <span className="absolute top-0 right-0 size-8 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />

          <Button type="submit" size="lg" className="h-12 w-full rounded-full text-base">
            Search buses
          </Button>
          <p className="text-sm text-foreground/70">Pay online in BDT</p>
        </CardFooter>
      </Card>
    </form>
  )
}
