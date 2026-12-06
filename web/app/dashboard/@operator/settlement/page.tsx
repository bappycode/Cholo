import { PageHeader } from "@/components/dashboard/page-header"
import { MINIMUM_SETTLEMENT } from "@/components/operator/settlement"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { formatBdt } from "@/lib/format"

export default function SettlementPage() {
  return (
    <>
      <PageHeader title="Settlement request" description="Ask to be paid out of your earnings." />

      <Card className="max-w-md">
        <CardContent className="grid gap-5">
          <div className="grid gap-2">
            <Label htmlFor="amount">Amount (BDT)</Label>
            <Input id="amount" type="number" min={0} inputMode="numeric" className="h-10" />
            <p className="text-sm text-muted-foreground">The smallest request is {formatBdt(MINIMUM_SETTLEMENT)}.</p>
          </div>

          <Button size="lg" className="w-fit">
            Send request
          </Button>
        </CardContent>
      </Card>
    </>
  )
}
