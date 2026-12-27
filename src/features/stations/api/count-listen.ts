import { fetchRadioBrowser } from './radio-browser-client'

export async function countListen(stationId: string) {
  try {
    await fetchRadioBrowser(`url/${stationId}`)
  } catch {
    // The count helps the catalogue, but the radio is already playing without it.
  }
}
