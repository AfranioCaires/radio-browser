import { Settings } from 'lucide-react'
import type { ReactNode } from 'react'

import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useNavigation } from '../hooks/use-navigation'
import { useOverlayStore } from '../stores/overlay-store'

interface PageHeadingProps {
  title: string
  action?: ReactNode
  children?: ReactNode
}

export function PageHeading({ title, action, children }: PageHeadingProps) {
  const { t } = useTranslation()
  const { isFloating } = useNavigation()
  const openSheet = useOverlayStore((state) => state.openSheet)

  return (
    <header className='mb-[18px] flex flex-wrap items-center gap-x-2 gap-y-3.5 md:mb-6'>
      <h1 className='min-w-0 flex-1 text-[28px]/[34px] font-semibold tracking-[-0.03em] wrap-anywhere'>
        {title}
      </h1>
      {action}
      {children && (
        <div className='order-last w-full min-w-0 md:@heading-row:order-none md:@heading-row:w-auto'>
          {children}
        </div>
      )}
      {isFloating && (
        <IconButton
          label={t('settings')}
          onClick={() => openSheet({ type: 'settings' })}
          className='relative size-9 bg-glass glass-button after:absolute after:-inset-1 hover:bg-glass-hover max-md:hidden [&_svg]:size-[18px]'
        >
          <Settings />
        </IconButton>
      )}
    </header>
  )
}
