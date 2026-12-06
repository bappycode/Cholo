import { Separator } from "@/components/ui/separator"

export function OrDivider() {
  return (
    <div className="my-5 flex items-center gap-3 text-sm text-muted-foreground">
      <Separator className="flex-1" />
      or
      <Separator className="flex-1" />
    </div>
  )
}
