import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { TestProviders } from '@/test/test-providers'

import { FilterChip } from './filter-chip'

const props = {
  title: 'Gênero',
  defaultValue: 'any',
  options: [
    { value: 'any', label: 'Todos' },
    { value: 'jazz', label: 'Jazz' },
  ],
}

it('chooses an option from the menu', async () => {
  const onChange = vi.fn()
  render(<FilterChip {...props} value='any' onChange={onChange} />, {
    wrapper: TestProviders,
  })

  await userEvent.click(screen.getByRole('button', { name: 'Gênero: Todos' }))
  await userEvent.click(await screen.findByRole('option', { name: 'Jazz' }))
  expect(onChange).toHaveBeenCalledWith('jazz')
})

it('clears a chosen filter', async () => {
  const onChange = vi.fn()
  render(<FilterChip {...props} value='jazz' onChange={onChange} />, {
    wrapper: TestProviders,
  })

  await userEvent.click(screen.getByRole('button', { name: /limpar/i }))
  expect(onChange).toHaveBeenCalledWith('any')
})
