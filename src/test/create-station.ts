import type { Station } from '@/features/stations/lib/station'

export function createStation(overrides: Partial<Station> = {}): Station {
  return {
    id: 'aurora',
    name: 'Rádio Aurora',
    streamUrl: 'https://aurora.example/stream',
    homepage: 'https://aurora.example',
    iconUrl: '',
    tags: ['jazz'],
    countryCode: 'BR',
    state: 'Minas Gerais',
    bitrate: 128,
    ...overrides,
  }
}
