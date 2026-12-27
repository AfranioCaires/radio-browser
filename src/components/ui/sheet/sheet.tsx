import type { ReactNode } from 'react'

import { useIsMobile } from '@/hooks/use-is-mobile'

import { SheetDialog } from './sheet-dialog'
import { SheetDrawer } from './sheet-drawer'

export interface SheetProps {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  wide?: boolean
}

export function Sheet(props: SheetProps) {
  const Surface = useIsMobile() ? SheetDrawer : SheetDialog

  return <Surface {...props} />
}
