// A strip of road with a dashed centre line, used to close the hero.
export function RoadStrip() {
  return (
    <div aria-hidden className="flex h-10 items-center bg-ink">
      <div className="h-1 w-full bg-[repeating-linear-gradient(90deg,var(--color-signal)_0_32px,transparent_32px_64px)]" />
    </div>
  )
}
