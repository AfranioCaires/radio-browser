import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { toast } from '@/lib/toast'

import { useSleepTimerStore } from '../stores/sleep-timer-store'

export function useSleepTimer() {
  const { t } = useTranslation()
  const { minutes, remaining, setMinutes } = useSleepTimerStore()

  return {
    minutes,
    remaining,
    options: [
      { value: '0', label: t('sleepNever') },
      { value: '15', label: t('sleepMinutes', { minutes: 15 }) },
      { value: '30', label: t('sleepMinutes', { minutes: 30 }) },
      { value: '60', label: t('sleepHour') },
    ],
    choose: (value: string) => {
      const next = Number(value)
      setMinutes(next)
      toast(next ? t('sleepSet', { minutes: next }) : t('sleepCleared'))
    },
  }
}
