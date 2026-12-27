import type { ReactElement, ReactNode } from 'react'

export interface OptionPickerSurfaceProps {
  title: string
  trigger: ReactElement
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  side?: 'bottom' | 'inline-end'
}
