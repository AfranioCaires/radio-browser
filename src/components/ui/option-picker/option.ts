import type { LucideIcon } from 'lucide-react'

export interface Option {
  value: string
  label: string
  detail?: string
  group?: string
  icon?: LucideIcon
}
