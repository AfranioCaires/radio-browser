import { z } from 'zod'

import type { MessageKey } from '@/features/i18n/messages/pt-br'

const address = z.url({ protocol: /^https?$/ })

export interface StationFormValues {
  name: string
  streamUrl: string
  homepage: string
}

export type StationFormErrors = Partial<Record<keyof StationFormValues, MessageKey>>

export function validateStationForm(values: StationFormValues): StationFormErrors {
  const errors: StationFormErrors = {}
  if (!values.name) errors.name = 'nameRequired'
  if (!address.safeParse(values.streamUrl).success) errors.streamUrl = 'addressInvalid'
  if (values.homepage && !address.safeParse(values.homepage).success) {
    errors.homepage = 'addressInvalid'
  }

  return errors
}
