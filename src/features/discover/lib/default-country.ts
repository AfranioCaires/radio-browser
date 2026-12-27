import { ANY_COUNTRY } from './discover-search'

export function getDefaultCountry(homeCountry: string, name: string | undefined) {
  return name ? ANY_COUNTRY : homeCountry || ANY_COUNTRY
}
