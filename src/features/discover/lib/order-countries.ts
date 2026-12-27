import type { Option } from '@/components/ui/option-picker/option'

// The list opens on the selected country, so it stays near the top to keep "all countries" in view.
export function orderCountries(countries: Option[], selected: string, locale: string) {
  return countries.toSorted(
    (a, b) =>
      Number(b.value === selected) - Number(a.value === selected) ||
      a.label.localeCompare(b.label, locale),
  )
}
