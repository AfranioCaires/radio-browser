import { SegmentedControl } from '@/components/ui/segmented-control'
import { cn } from '@/lib/cn'

import { settingsRowStyles } from './settings-row-styles'

interface SettingsSegmentProps<Value extends string> {
  label: string
  options: readonly { value: Value; label: string }[]
  value: Value
  onChange: (value: Value) => void
  className?: string
}

export function SettingsSegment<Value extends string>({
  className,
  ...control
}: SettingsSegmentProps<Value>) {
  return (
    <div
      className={cn(
        settingsRowStyles,
        'max-md:grid max-md:justify-stretch max-md:gap-2.5 max-md:py-3',
        className,
      )}
    >
      <span>{control.label}</span>
      <div className='shrink-0 md:w-72'>
        <SegmentedControl {...control} />
      </div>
    </div>
  )
}
