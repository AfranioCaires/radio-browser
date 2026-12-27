import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { usePlayerStore } from '../stores/player-store'
import { PlaySimilarButton } from './play-similar-button'

export function ConnectionFailure() {
  const { t } = useTranslation()
  const toggle = usePlayerStore((state) => state.toggle)

  return (
    <div role='status' className='min-h-[108px] text-center'>
      <p className='mb-3.5 text-soft'>{t('offAirBody')}</p>
      <div className='grid grid-cols-2 gap-2'>
        <Button onClick={toggle}>{t('tryAgain')}</Button>
        <PlaySimilarButton />
      </div>
    </div>
  )
}
