import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { usePlaySimilar } from '../hooks/use-play-similar'

export function PlaySimilarButton({ className }: { className?: string }) {
  const { t } = useTranslation()
  const { playSimilar, isSearching } = usePlaySimilar()

  return (
    <Button
      variant='secondary'
      disabled={isSearching}
      onClick={playSimilar}
      className={className}
    >
      {t('playSimilar')}
    </Button>
  )
}
