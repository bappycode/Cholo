import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type FormFieldProps = {
  name: string
  label: string
  type?: "text" | "email" | "password"
  placeholder?: string
  autoComplete?: string
  minLength?: number
}

export function FormField({
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
  minLength,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        minLength={minLength}
        required
        className="h-11"
      />
    </div>
  )
}
