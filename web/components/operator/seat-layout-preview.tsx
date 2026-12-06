type SeatLayoutPreviewProps = {
  layout: string[]
  seatLabel?: string
}

export function SeatLayoutPreview({ layout, seatLabel }: SeatLayoutPreviewProps) {
  const seatCount = layout.join("").replace(/\./g, "").length

  return (
    <div>
      <div
        role="img"
        aria-label={`Seat layout with ${seatCount} seats`}
        className="mx-auto flex w-fit flex-col gap-1.5 rounded-xl bg-muted px-4 py-3"
      >
        {layout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-1.5">
            {[...row].map((cell, cellIndex) =>
              cell === "." ? (
                <span key={cellIndex} className="w-4" />
              ) : (
                <span key={cellIndex} className="size-4 rounded-[5px] bg-primary" />
              )
            )}
          </div>
        ))}
      </div>

      {seatLabel ? <p className="mt-3 text-center text-xs text-muted-foreground">{seatLabel}</p> : null}
    </div>
  )
}
