import { RoadStrip } from "@/components/road-strip"

export function AuthSidePanel() {
  return (
    <aside className="hidden flex-col bg-primary text-primary-foreground lg:flex">
      <div className="flex flex-1 flex-col justify-center gap-4 p-12">
        <h2 className="font-heading max-w-md text-5xl leading-[1.05] font-bold tracking-tight text-balance">
          Your seat is waiting
        </h2>
        <p className="max-w-sm text-lg text-primary-foreground/85">
          Compare buses from many operators and pay online in BDT.
        </p>
      </div>
      <RoadStrip />
    </aside>
  )
}
