// A yellow count shows how many items are waiting for the admin.
export function WaitingCount({ count }: { count: number }) {
  return (
    <span
      aria-label={`${count} waiting`}
      className="rounded-full bg-signal px-2 py-0.5 text-xs font-semibold text-black"
    >
      {count}
    </span>
  )
}
