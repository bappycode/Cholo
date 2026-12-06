import { Button } from "@/components/ui/button"

export function SubmitButton({ children }: { children: React.ReactNode }) {
  return (
    <Button type="submit" size="lg" className="h-11 w-full text-base">
      {children}
    </Button>
  )
}
