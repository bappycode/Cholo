"use client"

import type { FormEvent } from "react"
import Link from "next/link"

import { FormField } from "@/components/auth/form-field"
import { GoogleButton } from "@/components/auth/google-button"
import { OrDivider } from "@/components/auth/or-divider"
import { SubmitButton } from "@/components/auth/submit-button"
import { authClient } from "@/lib/auth-client"

export async function SignInForm() {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "")
    const password = String(formData.get("password") ?? "")
    const {data, error} = await authClient.signIn.email({
      email,
      password,
      callbackURL: 'http://localhost:3000',
    })
    console.log("Sign in response:", {data, error})
  }

  function handleGoogle() {
    // TODO: authClient.signIn.social({ provider: "google" })
  }

  return (
    <>
      <GoogleButton onClick={handleGoogle} />
      <OrDivider />

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
          autoComplete="current-password"
        />

        <Link
          href="/forgot-password"
          className="self-end text-sm font-medium text-brand hover:underline"
        >
          Forgot password?
        </Link>

        <SubmitButton>Sign in</SubmitButton>
      </form>
    </>
  )
}
