import { ChevronRight } from 'lucide-react'

import { cn } from '@/lib/cn'

import { settingsRowStyles } from './settings-row-styles'

interface SettingsActionProps {
  label: string
  hint?: string
  onClick: () => void
}

export function SettingsAction({ label, hint, onClick }: SettingsActionProps) {
  return (
    <button
      type='button'
      onClick={onClick}
      className={cn(settingsRowStyles, 'hover:bg-glass active:bg-glass')}
    >
      <span className='min-w-0'>
        {label}
        {hint && (
          <span className='block text-[13px]/[18px] text-muted-foreground'>{hint}</span>
        )}
      </span>
      <ChevronRight className='size-4 shrink-0 text-muted-foreground' />
    </button>
  )
}
