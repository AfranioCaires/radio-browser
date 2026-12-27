import { Link } from '@tanstack/react-router'
import { WifiOff } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

export function OfflineNotice() {
  const { t } = useTranslation()

  return (
    <div className='grid justify-items-center gap-1.5 px-6 py-[13vh] text-center'>
      <WifiOff className='mb-2.5 size-8 text-muted-foreground' />
      <h2 className='text-xl/7 font-semibold tracking-[-0.02em]'>{t('offlineTitle')}</h2>
      <p className='max-w-[26em] text-muted-foreground'>{t('offlineBody')}</p>
      <Button
        variant='secondary'
        nativeButton={false}
        render={<Link to='/favorites' />}
        className='mt-3.5'
      >
        {t('seeFavorites')}
      </Button>
    </div>
  )
}
