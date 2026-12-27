import { useTranslation } from '@/features/i18n/hooks/use-translation'

export function MissingSong() {
  const { t } = useTranslation()

  return (
    <div className='grid justify-items-center gap-1.5 text-center'>
      <h3 className='font-medium'>{t('songMissing')}</h3>
      <p className='max-w-[30em] text-[13px]/[18px] text-muted-foreground'>
        {t('songMissingBody')}
      </p>
    </div>
  )
}
