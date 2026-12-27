import { AudioLines } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { OptionPicker } from '@/components/ui/option-picker/option-picker'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { Station } from '@/features/stations/lib/station'

import { useQuality } from '../hooks/use-quality'

export function QualityPicker({ station }: { station: Station }) {
  const { t } = useTranslation()
  const { hasChoice, options, value, choose } = useQuality(station)
  if (!hasChoice) return null

  return (
    <OptionPicker
      title={t('quality')}
      options={options}
      value={value}
      onChange={choose}
      trigger={
        <IconButton label={t('quality')}>
          <AudioLines />
        </IconButton>
      }
    />
  )
}
