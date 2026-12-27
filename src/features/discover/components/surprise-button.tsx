import { Shuffle } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { useSurprise } from '../hooks/use-surprise'

export function SurpriseButton() {
  const { t } = useTranslation()
  const { surprise, isDrawing } = useSurprise()

  return (
    <IconButton
      label={t('surpriseMe')}
      aria-busy={isDrawing}
      onClick={() => !isDrawing && surprise()}
      className='relative size-9 bg-glass glass-button after:absolute after:-inset-1 hover:bg-glass-hover [&_svg]:size-[18px]'
    >
      <Shuffle className={cn(isDrawing && 'animate-breathe')} />
    </IconButton>
  )
}
