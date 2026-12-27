import { Link } from '@tanstack/react-router'

import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

export function NotFound() {
  const { t } = useTranslation()

  return (
    <div className='grid justify-items-center gap-1.5 px-6 py-[18vh] text-center'>
      <h1 className='text-xl/7 font-semibold tracking-[-0.02em]'>{t('notFoundTitle')}</h1>
      <p className='max-w-[26em] text-muted-foreground'>{t('notFoundBody')}</p>
      <Button nativeButton={false} render={<Link to='/' />} className='mt-3.5'>
        {t('goDiscover')}
      </Button>
    </div>
  )
}
