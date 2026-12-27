import { Navigation } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useNearbyNotice } from '../hooks/use-nearby-notice'

export function NearbyNotice() {
  const { t } = useTranslation()
  const { messages, isAsking, request } = useNearbyNotice()

  return (
    <div
      role='status'
      className='grid justify-items-center px-6 pt-[14dvh] pb-10 text-center'
    >
      <span className='mb-4.5 grid size-16 place-items-center rounded-full bg-glass'>
        <Navigation className='size-7' />
      </span>
      <h2 className='text-xl/7 font-semibold tracking-[-0.02em]'>{t(messages.title)}</h2>
      <p className='mt-1 mb-5 max-w-[32ch] text-muted-foreground'>{t(messages.body)}</p>
      <Button disabled={isAsking} onClick={request} className='rounded-full'>
        {t(messages.action)}
      </Button>
    </div>
  )
}
