"use client"

import type { FormEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { FormField } from "@/components/auth/form-field"
import { GoogleButton } from "@/components/auth/google-button"
import { OrDivider } from "@/components/auth/or-divider"
import { SubmitButton } from "@/components/auth/submit-button"
import { authClient } from "@/lib/auth-client"
import { getSafeRedirect } from "@/lib/redirect"

export function SignUpForm() {
  const router = useRouter()
  const next = useSearchParams().get("next")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get("name")?.toString() ?? ""
    const email = formData.get("email")?.toString() ?? ""
    const password = formData.get("password")?.toString() ?? ""
    const { error } = await authClient.signUp.email({
      email,
      password,
      name,
    })

    if (error) {
      console.error(error)
      return
    }

    router.push(getSafeRedirect(next))
    router.refresh()
  }

  function handleGoogle() {
    // TODO: authClient.signIn.social({ provider: "google" })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FormField name="name" label="Full name" autoComplete="name" />
      <FormField
        name="email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
      />
      <FormField
        name="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        minLength={8}
      />

      <SubmitButton>Create account</SubmitButton>
      <OrDivider />
      <GoogleButton onClick={handleGoogle} />
    </form>
  )
}
