type GoogleButtonProps = {
  onClick: () => void
}

export function GoogleButton({ onClick }: GoogleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-12 w-full rounded-full border border-ink/15 font-semibold text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      Continue with Google
    </button>
  )
}
