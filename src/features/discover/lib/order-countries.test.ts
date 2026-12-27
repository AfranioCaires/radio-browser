import { expect, it } from 'vitest'

import { orderCountries } from './order-countries'

it('puts the selected country first and the others in alphabetical order', () => {
  const countries = [
    { value: 'PT', label: 'Portugal' },
    { value: 'BR', label: 'Brasil' },
    { value: 'AL', label: 'Albânia' },
  ]

  const ordered = orderCountries(countries, 'PT', 'pt-BR')

  expect(ordered.map(({ value }) => value)).toEqual(['PT', 'AL', 'BR'])
})
