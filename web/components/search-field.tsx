import type { LucideIcon } from "lucide-react"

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
    <label className="flex flex-col gap-1 text-sm font-medium text-ink/70">
      {label}
      <span className="relative">
        <Icon
          className="absolute top-1/2 left-0 size-5 -translate-y-1/2 text-brand"
          aria-hidden
        />
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          required
          className="h-12 w-full border-b-2 border-ink/15 bg-transparent pl-8 text-lg font-semibold text-ink outline-none placeholder:font-normal placeholder:text-ink/30 focus:border-brand"
        />
      </span>
    </label>
  )
}
