import Link from "next/link"
import { redirect } from "next/navigation"

import { RoleBadge, roleLabels } from "@/components/admin/role-badge"
import { RoleMenu } from "@/components/admin/role-menu"
import { SearchBox } from "@/components/admin/search-box"
import { PageHeader } from "@/components/dashboard/page-header"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getAdminSession } from "@/lib/admin"
import { USER_ROLES, isUserRole, type UserRole } from "@/lib/roles"
import { listUsers } from "@/lib/users"

type UsersPageProps = {
  searchParams: Promise<{ role?: string; q?: string }>
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" })

function usersHref(role: UserRole | null, query: string) {
  const params = new URLSearchParams()
  if (role) params.set("role", role)
  if (query) params.set("q", query)

  const search = params.toString()
  return search ? `/dashboard/users?${search}` : "/dashboard/users"
}

export default async function UsersPage({ searchParams }: UsersPageProps) {
  // All three dashboards render on the server, so this page checks the role itself.
  const session = await getAdminSession()
  if (!session) redirect("/dashboard")

  const { role, q: query = "" } = await searchParams
  const activeRole = isUserRole(role) ? role : null

  const { users, counts } = await listUsers({ role: activeRole, query })

  const filters = [
    { role: null, label: "All", count: counts.ALL },
    ...USER_ROLES.map((userRole) => ({
      role: userRole,
      label: `${roleLabels[userRole]}s`,
      count: counts[userRole],
    })),
  ]

  return (
    <>
      <PageHeader
        title="Users"
        description="Everyone who has an account. Change a person's role to make a passenger an operator."
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by role" className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Link
              key={filter.label}
              href={usersHref(filter.role, query)}
              aria-current={filter.role === activeRole ? "true" : undefined}
              className={buttonVariants({
                variant: filter.role === activeRole ? "default" : "outline",
                size: "sm",
              })}
            >
              {filter.label} ({filter.count})
            </Link>
          ))}
        </div>

        <form action="/dashboard/users">
          {activeRole ? <input type="hidden" name="role" value={activeRole} /> : null}
          <SearchBox placeholder="Search users" defaultValue={query} />
        </form>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>User</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={4} className="py-10 text-center text-muted-foreground">
                No users match your search.
              </TableCell>
            </TableRow>
          ) : null}

          {users.map((user) => {
            const isYou = user.id === session.user.id

            return (
              <TableRow key={user.id}>
                <TableCell>
                  <p className="flex items-center gap-2 font-medium">
                    {user.name}
                    {isYou ? <Badge variant="outline">You</Badge> : null}
                  </p>
                  <p className="text-muted-foreground">{user.email}</p>
                </TableCell>
                <TableCell>
                  <RoleBadge role={user.role} />
                </TableCell>
                <TableCell className="whitespace-nowrap">{dateFormat.format(new Date(user.createdAt))}</TableCell>
                <TableCell>
                  <div className="flex justify-end">
                    {isYou ? (
                      <span className="text-xs text-muted-foreground">You cannot change your own role</span>
                    ) : (
                      <RoleMenu userId={user.id} currentRole={user.role} userName={user.name} />
                    )}
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </>
  )
}
