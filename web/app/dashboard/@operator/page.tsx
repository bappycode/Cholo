import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { PageHeader } from "@/components/dashboard/page-header"
import { MINIMUM_SETTLEMENT } from "@/components/operator/settlement"
import { Card } from "@/components/ui/card"
import { formatBdt } from "@/lib/format"
import { getOperatorSession } from "@/lib/operator"
import { listBuses } from "@/lib/operator-buses"

type OverviewLink = {
  title: string
  description: string
  href: string
  detail?: string
}

function buildSections(busCount: number): { title: string; links: OverviewLink[] }[] {
  return [
    {
      title: "Fleet",
      links: [
        {
          title: "Buses",
          description: "Your buses, their seats and the routes they run.",
          href: "/dashboard/buses",
          detail: `${busCount} ${busCount === 1 ? "bus" : "buses"}`,
        },
      ],
    },
    {
      title: "Money",
      links: [
        { title: "Earnings", description: "What you have earned.", href: "/dashboard/earnings" },
        {
          title: "Settlement",
          description: "Ask to be paid out.",
          href: "/dashboard/settlement",
          detail: `Smallest request ${formatBdt(MINIMUM_SETTLEMENT)}`,
        },
      ],
    },
  ]
}

export default async function OperatorOverviewPage() {
  if (!(await getOperatorSession())) return null

  const sections = buildSections((await listBuses()).length)

  return (
    <>
      <PageHeader
        title="Operator console"
        description="Everything here belongs to your company. Add your buses and the routes they run."
      />

      <div className="flex flex-col gap-10">
        {sections.map((section) => (
          <section key={section.title} aria-labelledby={`${section.title}-heading`}>
            <h2 id={`${section.title}-heading`} className="font-heading text-lg font-semibold">
              {section.title}
            </h2>

            <Card className="mt-3 gap-0 py-0">
              <div className="divide-y">
                {section.links.map(({ title, description, href, detail }) => (
                  <Link key={href} href={href} className="flex items-center gap-4 px-4 py-4 hover:bg-muted/50">
                    <div className="flex-1">
                      <p className="font-medium">{title}</p>
                      <p className="text-sm text-muted-foreground">{description}</p>
                    </div>
                    {detail ? <span className="text-sm text-muted-foreground">{detail}</span> : null}
                    <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                  </Link>
                ))}
              </div>
            </Card>
          </section>
        ))}
      </div>
    </>
  )
}
