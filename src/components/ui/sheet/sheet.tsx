import type { ReactNode } from 'react'

import { useBackButton } from '@/hooks/use-back-button'
import { useIsMobile } from '@/hooks/use-is-mobile'

import { SheetDialog } from './sheet-dialog'
import { SheetDrawer } from './sheet-drawer'

export interface SheetProps {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  wide?: boolean
  hidesTitle?: boolean
  /** The form that the sheet edits. It puts Cancel and Save in the header. */
  formId?: string
}

export function Sheet(props: SheetProps) {
  const Surface = useIsMobile() ? SheetDrawer : SheetDialog
  useBackButton(props.open, () => props.onOpenChange(false))

  return <Surface {...props} />
}
