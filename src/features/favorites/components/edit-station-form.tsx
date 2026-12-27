import { Button } from '@/components/ui/button'
import { TextField } from '@/components/ui/text-field'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { StationArtwork } from '@/features/stations/components/station-artwork'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'

import { useEditStationForm } from '../hooks/use-edit-station-form'

interface EditStationFormProps {
  station: Station
  onDone: () => void
}

export function EditStationForm({ station, onDone }: EditStationFormProps) {
  const { t } = useTranslation()
  const { name } = useStationLabels(station)
  const form = useEditStationForm(station, onDone)

  return (
    <form noValidate onSubmit={form.submit} className='grid gap-3.5'>
      <div className='mb-1 flex items-center gap-3.5'>
        <StationArtwork station={station} className='size-14 rounded-[10px]' />
        <div className='min-w-0'>
          <p dir='auto' className='truncate font-medium'>
            {name}
          </p>
          <p className='text-[13px]/[18px] text-muted-foreground'>{t('editScope')}</p>
        </div>
      </div>
      <TextField
        label={t('name')}
        name='name'
        value={form.values.name}
        error={form.errorMessages.name}
        onChange={form.change('name')}
      />
      <TextField
        label={t('streamAddress')}
        name='streamUrl'
        type='url'
        value={form.values.streamUrl}
        error={form.errorMessages.streamUrl}
        onChange={form.change('streamUrl')}
      />
      <TextField
        label={t('websiteOptional')}
        name='homepage'
        type='url'
        value={form.values.homepage}
        error={form.errorMessages.homepage}
        onChange={form.change('homepage')}
      />
      <div className='mt-1.5 flex flex-wrap items-center justify-end gap-2'>
        {form.canRestore && (
          <Button
            variant='link'
            size='inline'
            onClick={form.restoreOriginal}
            className='mr-auto -ml-2'
          >
            {t('restoreOriginal')}
          </Button>
        )}
        <Button variant='secondary' onClick={onDone}>
          {t('cancel')}
        </Button>
        <Button type='submit'>{t('save')}</Button>
      </div>
    </form>
  )
}
