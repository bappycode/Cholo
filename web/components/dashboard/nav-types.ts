import type { ReactNode } from "react"

export type NavItem = {
  label: string
  href: string
  icon: ReactNode
  waiting?: number
}

export type NavGroup = {
  label?: string
  items: NavItem[]
}
