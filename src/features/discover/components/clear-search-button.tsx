import { X } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

export function ClearSearchButton({ onClear }: { onClear: () => void }) {
  const { t } = useTranslation()

  return (
    <IconButton
      label={t('clearSearch')}
      // Losing focus would close the field in the floating navigation before the click.
      onPointerDown={(event) => event.preventDefault()}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClear}
      className='-mr-3 hover:bg-transparent [&_svg]:size-3 [&_svg]:stroke-3'
    >
      <span className='grid size-[18px] place-items-center rounded-full bg-muted-foreground text-background'>
        <X />
      </span>
    </IconButton>
  )
}
