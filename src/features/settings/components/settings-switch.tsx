import { useId, type ReactNode } from 'react'

import { Switch } from '@/components/ui/switch'

import { settingsRowStyles } from './settings-row-styles'

interface SettingsSwitchProps {
  label: string
  hint: string
  checked: boolean
  onChange: (checked: boolean) => void
  children?: ReactNode
}

export function SettingsSwitch({
  label,
  hint,
  checked,
  onChange,
  children,
}: SettingsSwitchProps) {
  const id = useId()

  return (
    <div className={settingsRowStyles}>
      <div className='min-w-0'>
        <p id={`${id}-label`}>{label}</p>
        <p id={`${id}-hint`} className='text-[13px]/[18px] text-muted-foreground'>
          {hint}
        </p>
        {children}
      </div>
      <Switch
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-hint`}
        checked={checked}
        onCheckedChange={onChange}
      />
    </div>
  )
}
