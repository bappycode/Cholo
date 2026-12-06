import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"

type SearchBoxProps = {
  placeholder: string
  defaultValue?: string
}

// Put this inside a form. Pressing Enter sends the text as the "q" parameter.
export function SearchBox({ placeholder, defaultValue }: SearchBoxProps) {
  return (
    <div className="relative w-full sm:w-72">
      <Search
        className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <Input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-10 pl-9"
      />
    </div>
  )
}
