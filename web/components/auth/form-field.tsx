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
    <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        minLength={minLength}
        required
        className="h-12 rounded-xl border border-ink/15 px-4 text-base outline-none placeholder:text-ink/30 focus:border-brand focus:ring-3 focus:ring-brand/20"
      />
    </label>
  )
}
