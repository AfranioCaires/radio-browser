import { AudioLines } from 'lucide-react'

import { RadioSubmenu } from '@/components/ui/menu/radio-submenu'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { Station } from '@/features/stations/lib/station'

import { useQuality } from '../hooks/use-quality'

export function QualitySubmenu({ station }: { station: Station }) {
  const { t } = useTranslation()
  const { hasChoice, options, value, choose } = useQuality(station)
  if (!hasChoice) return null

  return (
    <RadioSubmenu
      icon={<AudioLines />}
      title={t('quality')}
      options={options}
      value={value}
      onChange={choose}
    />
  )
}
