import { Sheet } from '@/components/ui/sheet/sheet'
import { EDIT_FORM_ID } from '@/features/favorites/lib/edit-form-id'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { MessageKey } from '@/features/i18n/messages/pt-br'

import { useOverlayStore, type SheetContent } from '../stores/overlay-store'
import { SheetBody } from './sheet-body'

const TITLES: Record<SheetContent['type'], MessageKey> = {
  share: 'shareStation',
  edit: 'editStation',
  song: 'whatSong',
  'found-song': 'whatSong',
  settings: 'settings',
  shortcuts: 'shortcuts',
}

export function SheetHost() {
  const { t } = useTranslation()
  const { sheet, isSheetOpen, setSheetOpen } = useOverlayStore()

  return (
    <Sheet
      title={sheet ? t(TITLES[sheet.type]) : ''}
      open={isSheetOpen}
      onOpenChange={setSheetOpen}
      hidesTitle={sheet?.type === 'song' || sheet?.type === 'found-song'}
      formId={sheet?.type === 'edit' ? EDIT_FORM_ID : undefined}
      wide={sheet?.type === 'settings'}
    >
      {sheet && <SheetBody sheet={sheet} onDone={() => setSheetOpen(false)} />}
    </Sheet>
  )
}
