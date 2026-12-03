"use client"

import type { FormEvent } from "react"

import { FormField } from "@/components/auth/form-field"
import { GoogleButton } from "@/components/auth/google-button"
import { OrDivider } from "@/components/auth/or-divider"
import { RolePicker } from "@/components/auth/role-picker"
import { SubmitButton } from "@/components/auth/submit-button"
import { authClient } from "@/lib/auth-client"

export function SignUpForm() {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get("name")?.toString() ?? ""
    const email = formData.get("email")?.toString() ?? ""
    const password = formData.get("password")?.toString() ?? ""
    const role = formData.get("role")?.toString() ?? ""
    const {data, error} = await authClient.signUp.email({
      email,
      password,
      name,
      role,
      callbackURL: 'http://localhost:3000',
    })
    console.log("Sign up response:", {data, error})
  }

  function handleGoogle() {
    // TODO: authClient.signIn.social({ provider: "google" })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <RolePicker />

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
