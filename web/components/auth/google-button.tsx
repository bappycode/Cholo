import { Button } from "@/components/ui/button"

type GoogleButtonProps = {
  onClick: () => void
}

export function GoogleButton({ onClick }: GoogleButtonProps) {
  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      onClick={onClick}
      className="h-11 w-full text-base"
    >
      Continue with Google
    </Button>
  )
}
