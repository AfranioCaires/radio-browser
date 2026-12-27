import { Check, Link } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

interface CopyLinkButtonProps {
  isCopied: boolean
  onCopy: () => void
}

const LABEL =
  'col-start-1 row-start-1 flex items-center justify-center gap-2 transition-[opacity,filter] duration-150'

export function CopyLinkButton({ isCopied, onCopy }: CopyLinkButtonProps) {
  const { t } = useTranslation()

  return (
    <Button
      size='sm'
      aria-label={isCopied ? t('copied') : t('copyLink')}
      onClick={onCopy}
      className='grid'
    >
      <span aria-hidden className={cn(LABEL, isCopied && 'opacity-0 blur-[2px]')}>
        <Link />
        {t('copyLink')}
      </span>
      <span aria-hidden className={cn(LABEL, !isCopied && 'opacity-0 blur-[2px]')}>
        <Check />
        {t('copied')}
      </span>
    </Button>
  )
}
