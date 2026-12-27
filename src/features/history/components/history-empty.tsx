import { Link } from '@tanstack/react-router'
import { Clock } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

export function HistoryEmpty() {
  const { t } = useTranslation()

  return (
    <div className='grid justify-items-center pt-[14dvh] text-center'>
      <span className='mb-4.5 grid size-16 place-items-center rounded-full bg-glass'>
        <Clock className='size-7' />
      </span>
      <h2 className='text-xl/7 font-semibold tracking-[-0.02em]'>
        {t('historyEmptyTitle')}
      </h2>
      <p className='mt-1 mb-5 max-w-[30ch] text-muted-foreground'>
        {t('historyEmptyBody')}
      </p>
      <Button nativeButton={false} render={<Link to='/' />} className='rounded-full'>
        {t('goDiscover')}
      </Button>
    </div>
  )
}
