import type { LucideIcon } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type SearchFieldProps = {
  name: string
  label: string
  type?: "text" | "date"
  placeholder?: string
  icon: LucideIcon
}

export function SearchField({
  name,
  label,
  type = "text",
  placeholder,
  icon: Icon,
}: SearchFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      <div className="relative">
        <Icon
          className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          required
          className="h-11 pl-9"
        />
      </div>
    </div>
  )
}
