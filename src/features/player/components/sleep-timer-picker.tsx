import { Timer } from 'lucide-react'

import { OptionPicker } from '@/components/ui/option-picker/option-picker'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useSleepTimer } from '../hooks/use-sleep-timer'

export function SleepTimerPicker() {
  const { t } = useTranslation()
  const { minutes, remaining, options, choose } = useSleepTimer()

  return (
    <OptionPicker
      title={t('sleepTimer')}
      options={options}
      value={String(minutes)}
      onChange={choose}
      trigger={
        <button
          type='button'
          aria-label={t('sleepTimer')}
          title={t('sleepTimer')}
          className='flex h-11 min-w-11 shrink-0 pressable items-center justify-center gap-1.5 rounded-full px-2.5 whitespace-nowrap tabular-nums hover:bg-glass'
        >
          <Timer className='size-5' />
          {remaining > 0 && `${remaining} min`}
        </button>
      }
    />
  )
}
