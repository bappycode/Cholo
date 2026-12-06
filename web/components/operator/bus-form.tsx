"use client"

import { useActionState, useState, type ReactNode } from "react"
import Link from "next/link"
import { Plus, X } from "lucide-react"

import { SeatLayoutPreview } from "@/components/operator/seat-layout-preview"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createBus } from "@/lib/bus-actions"
import { busLimits, SEAT_TYPES, type SeatType } from "@/lib/bus-rules"
import type { BusTemplate } from "@/lib/operator-buses"
import { cn } from "@/lib/utils"

export function BusForm({ templates }: { templates: BusTemplate[] }) {
  const [state, formAction, isPending] = useActionState(createBus, {})
  const [seatType, setSeatType] = useState<SeatType>(SEAT_TYPES[0])
  const [templateId, setTemplateId] = useState(templates[0].id)
  const [routeKeys, setRouteKeys] = useState([0])

  const template = templates.find((item) => item.id === templateId) ?? templates[0]

  function addRoute() {
    setRouteKeys((keys) => [...keys, Math.max(...keys) + 1])
  }

  function removeRoute(key: number) {
    setRouteKeys((keys) => keys.filter((item) => item !== key))
  }

  return (
    <form action={formAction} className="max-w-3xl space-y-10">
      <section className="space-y-4">
        <h2 className="font-heading text-lg font-semibold">Bus</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Bus name</Label>
            <Input
              id="name"
              name="name"
              required
              minLength={busLimits.name.min}
              maxLength={busLimits.name.max}
              placeholder="Hanif Express"
              autoComplete="off"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="registrationNumber">Registration number</Label>
            <Input
              id="registrationNumber"
              name="registrationNumber"
              required
              minLength={busLimits.registrationNumber.min}
              maxLength={busLimits.registrationNumber.max}
              placeholder="Dhaka Metro Ba 12-3456"
              autoComplete="off"
            />
          </div>
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Seat type</legend>
          <div className="flex gap-2">
            {SEAT_TYPES.map((type) => (
              <OptionRadio
                key={type}
                name="seatType"
                value={type}
                checked={seatType === type}
                onChange={() => setSeatType(type)}
                className="h-10 items-center px-4"
              >
                {type}
              </OptionRadio>
            ))}
          </div>
        </fieldset>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-lg font-semibold">Seat layout</h2>
        <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_16rem]">
          <fieldset className="grid content-start gap-2">
            <legend className="sr-only">Choose a seat layout</legend>
            {templates.map((item) => (
              <OptionRadio
                key={item.id}
                name="templateId"
                value={item.id}
                checked={templateId === item.id}
                onChange={() => setTemplateId(item.id)}
                className="justify-between gap-3 px-4 py-3"
              >
                <span>{item.name}</span>
                <span className="text-muted-foreground">{item.seatCount} seats</span>
              </OptionRadio>
            ))}
          </fieldset>

          <div className="rounded-xl border p-4">
            <SeatLayoutPreview layout={template.layout} seatLabel={`${template.seatCount} seats · ${seatType}`} />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="font-heading text-lg font-semibold">Routes</h2>
          <p className="text-sm text-muted-foreground">
            Each route has its own departure time and fare. Times are Bangladesh time.
          </p>
        </div>

        <ul className="space-y-4">
          {routeKeys.map((key, index) => (
            <li key={key} className="rounded-xl border p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-medium">Route {index + 1}</p>
                {routeKeys.length > busLimits.routes.min ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeRoute(key)}
                    aria-label={`Remove route ${index + 1}`}
                  >
                    <X aria-hidden />
                    Remove
                  </Button>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <RouteField label="From" name="routeFrom" placeholder="Dhaka" text />
                <RouteField label="To" name="routeTo" placeholder="Khulna" text />
                <RouteField label="Departure time" name="routeTime" type="time" />
                <RouteField
                  label="Fare per seat (BDT)"
                  name="routeFare"
                  type="number"
                  min={busLimits.fareBdt.min}
                  max={busLimits.fareBdt.max}
                  placeholder="1400"
                />
              </div>
            </li>
          ))}
        </ul>

        {routeKeys.length < busLimits.routes.max ? (
          <Button type="button" variant="outline" onClick={addRoute}>
            <Plus aria-hidden />
            Add another route
          </Button>
        ) : null}
      </section>

      {state.error ? (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      ) : null}

      <div className="flex gap-3">
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? "Adding…" : "Add bus"}
        </Button>
        <Link href="/dashboard/buses" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Cancel
        </Link>
      </div>
    </form>
  )
}

type OptionRadioProps = {
  name: string
  value: string
  checked: boolean
  onChange: () => void
  className?: string
  children: ReactNode
}

// A radio button drawn as a selectable card.
function OptionRadio({ name, value, checked, onChange, className, children }: OptionRadioProps) {
  return (
    <label
      className={cn(
        "flex cursor-pointer rounded-lg border text-sm font-medium has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
        checked ? "border-primary bg-primary/10 text-primary" : "text-foreground",
        className
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      {children}
    </label>
  )
}

type RouteFieldProps = {
  label: string
  name: string
  type?: string
  text?: boolean
  min?: number
  max?: number
  placeholder?: string
}

function RouteField({ label, name, type = "text", text, min, max, placeholder }: RouteFieldProps) {
  return (
    <label className="block space-y-2 text-sm font-medium">
      {label}
      <Input
        name={name}
        type={type}
        required
        min={min}
        max={max}
        minLength={text ? busLimits.place.min : undefined}
        maxLength={text ? busLimits.place.max : undefined}
        placeholder={placeholder}
        autoComplete="off"
      />
    </label>
  )
}
