import { PageHeader } from "@/components/dashboard/page-header"
import { BusForm } from "@/components/operator/bus-form"
import { getOperatorSession } from "@/lib/operator"
import { listTemplates } from "@/lib/operator-buses"

export default async function NewBusPage() {
  if (!(await getOperatorSession())) return null

  const templates = await listTemplates()

  return (
    <>
      <PageHeader
        title="Add bus"
        description="Fill in the bus, pick a seat layout and set the routes it runs. Passengers choose their seats when they book."
      />
      <BusForm templates={templates} />
    </>
  )
}
