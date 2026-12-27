import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

interface ResultsStatusProps {
  isLoading: boolean
  hasFailed: boolean
  hasMore: boolean
  total: number
  onRetry: () => void
}

export function ResultsStatus({
  isLoading,
  hasFailed,
  hasMore,
  total,
  onRetry,
}: ResultsStatusProps) {
  const { t } = useTranslation()

  return (
    <div role='status' className='pt-8 pb-2 text-center text-muted-foreground'>
      {isLoading && <span className='sr-only'>{t('loadingStations')}</span>}
      {!isLoading && hasFailed && (
        <>
          {t('loadFailed')}{' '}
          <Button
            variant='link'
            size='inline'
            onClick={onRetry}
            className='text-foreground'
          >
            {t('tryAgain')}
          </Button>
        </>
      )}
      {!isLoading &&
        !hasFailed &&
        !hasMore &&
        (total > 0 ? t('endOfList') : t('noStationsFound'))}
    </div>
  )
}
