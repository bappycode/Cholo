"use client"

import { useState, useTransition } from "react"
import { Check, ChevronDown } from "lucide-react"

import { roleLabels } from "@/components/admin/role-badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { changeUserRole } from "@/lib/user-actions"
import { USER_ROLES, type UserRole } from "@/lib/roles"
import { cn } from "@/lib/utils"

type RoleMenuProps = {
  userId: string
  currentRole: UserRole
  userName: string
}

export function RoleMenu({ userId, currentRole, userName }: RoleMenuProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string>()

  function selectRole(role: UserRole) {
    if (role === currentRole) return

    setError(undefined)
    startTransition(async () => {
      const result = await changeUserRole(userId, role)
      setError(result.error)
    })
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="sm"
              disabled={isPending}
              aria-label={`Change role for ${userName}`}
            />
          }
        >
          {isPending ? "Saving…" : "Change role"}
          <ChevronDown aria-hidden />
        </DropdownMenuTrigger>

        <DropdownMenuContent className="min-w-44">
          {USER_ROLES.map((role) => (
            <DropdownMenuItem key={role} onClick={() => selectRole(role)}>
              <Check className={cn(role !== currentRole && "invisible")} aria-hidden />
              {roleLabels[role]}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {error ? (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
