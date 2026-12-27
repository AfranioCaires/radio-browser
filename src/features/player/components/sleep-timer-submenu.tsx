import { Timer } from 'lucide-react'

import { RadioSubmenu } from '@/components/ui/menu/radio-submenu'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useSleepTimer } from '../hooks/use-sleep-timer'

export function SleepTimerSubmenu() {
  const { t } = useTranslation()
  const { minutes, options, choose } = useSleepTimer()

  return (
    <RadioSubmenu
      icon={<Timer />}
      title={t('sleepTimer')}
      options={options}
      value={String(minutes)}
      onChange={choose}
    />
  )
}
