import { Settings } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { SearchField } from '@/features/discover/components/search-field'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useOverlayStore } from '../stores/overlay-store'

export function MobileTopBar() {
  const { t } = useTranslation()
  const openSheet = useOverlayStore((state) => state.openSheet)

  return (
    <div className='mb-5 flex gap-2.5 md:hidden'>
      <SearchField className='h-11 min-w-0 flex-1 glass-button' />
      <IconButton
        label={t('settings')}
        onClick={() => openSheet({ type: 'settings' })}
        className='bg-glass glass-button hover:bg-glass-hover'
      >
        <Settings />
      </IconButton>
    </div>
  )
}
