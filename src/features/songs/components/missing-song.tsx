import { Music } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

export function MissingSong({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation()

  return (
    <div className='grid justify-items-center pt-6 text-center'>
      <span className='mb-4.5 grid size-16 place-items-center rounded-full bg-glass'>
        <Music className='size-7' />
      </span>
      <h3 className='text-xl/7 font-semibold tracking-[-0.02em]'>{t('songMissing')}</h3>
      <p className='mt-1 mb-5 max-w-[30ch] text-muted-foreground'>
        {t('songMissingBody')}
      </p>
      <Button variant='secondary' onClick={onRetry} className='rounded-full glass-button'>
        {t('tryAgain')}
      </Button>
    </div>
  )
}
