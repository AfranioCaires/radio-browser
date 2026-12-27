import { useState, type FormEvent } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { usePlayerStore } from '@/features/player/stores/player-store'
import type { Station } from '@/features/stations/lib/station'
import { toast } from '@/lib/toast'

import { validateStationForm, type StationFormValues } from '../lib/station-form'
import { useFavoritesStore } from '../stores/favorites-store'

export function useEditStationForm(station: Station, onDone: () => void) {
  const { t } = useTranslation()
  const { favorites, edit, restore } = useFavoritesStore()
  const [values, setValues] = useState<StationFormValues>({
    name: station.name,
    streamUrl: station.streamUrl,
    homepage: station.homepage,
  })
  const [wasSubmitted, setWasSubmitted] = useState(false)

  const trimmed = {
    name: values.name.trim(),
    streamUrl: values.streamUrl.trim(),
    homepage: values.homepage.trim(),
  }
  const errors = wasSubmitted ? validateStationForm(trimmed) : {}

  const finish = (message: string) => {
    const updated = useFavoritesStore
      .getState()
      .favorites.find(({ id }) => id === station.id)
    if (updated) usePlayerStore.getState().updateStation(updated)
    toast(message)
    onDone()
  }

  return {
    values,
    errorMessages: {
      name: errors.name && t(errors.name),
      streamUrl: errors.streamUrl && t(errors.streamUrl),
      homepage: errors.homepage && t(errors.homepage),
    },
    canRestore: favorites.some(({ id, original }) => id === station.id && original),
    change: (field: keyof StationFormValues) => (value: string) =>
      setValues((current) => ({ ...current, [field]: value })),
    submit: (event: FormEvent) => {
      event.preventDefault()
      setWasSubmitted(true)
      if (Object.keys(validateStationForm(trimmed)).length > 0) return

      edit(station.id, trimmed)
      finish(t('stationUpdated'))
    },
    restoreOriginal: () => {
      restore(station.id)
      finish(t('stationRestored'))
    },
  }
}
