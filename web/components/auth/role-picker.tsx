import { Bus, User } from "lucide-react"

const roleOptions = [
  {
    value: "customer",
    label: "Customer",
    description: "Search buses and book seats",
    icon: User,
  },
  {
    value: "operator",
    label: "Bus Operator",
    description: "List your buses and sell seats",
    icon: Bus,
  },
]

export function RolePicker() {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium text-ink">I want to join as</legend>

      <div className="grid grid-cols-2 gap-3">
        {roleOptions.map(({ value, label, description, icon: Icon }) => (
          <label key={value} className="cursor-pointer">
            <input
              type="radio"
              name="role"
              value={value}
              defaultChecked={value === "customer"}
              className="peer sr-only"
            />
            <span className="flex h-full flex-col gap-1 rounded-xl border-2 border-ink/15 p-4 transition-colors peer-checked:border-brand peer-checked:bg-brand/5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
              <Icon className="size-6 text-brand" aria-hidden />
              <span className="font-semibold text-ink">{label}</span>
              <span className="text-sm text-ink/70">{description}</span>
            </span>
          </label>
        ))}
      </div>

      <p className="mt-2 text-sm text-ink/70">
        Bus operators can start selling after approval.
      </p>
    </fieldset>
  )
}
