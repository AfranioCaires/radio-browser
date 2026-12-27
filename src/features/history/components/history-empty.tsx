import { Link } from '@tanstack/react-router'
import type { LucideIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

interface HistoryEmptyProps {
  Icon: LucideIcon
  title: string
  text: string
}

export function HistoryEmpty({ Icon, title, text }: HistoryEmptyProps) {
  const { t } = useTranslation()

  return (
    <div className='grid justify-items-center pt-[14dvh] text-center'>
      <span className='mb-4.5 grid size-16 place-items-center rounded-full bg-glass'>
        <Icon className='size-7' />
      </span>
      <h2 className='text-xl/7 font-semibold tracking-[-0.02em]'>{title}</h2>
      <p className='mt-1 mb-5 max-w-[30ch] text-muted-foreground'>{text}</p>
      <Button nativeButton={false} render={<Link to='/' />} className='rounded-full'>
        {t('goDiscover')}
      </Button>
    </div>
  )
}
