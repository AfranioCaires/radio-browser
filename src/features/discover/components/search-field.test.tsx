import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'

import { TestProviders } from '@/test/test-providers'
import { TestRouter } from '@/test/test-router'

import { SearchField } from './search-field'

it('clears the text and keeps the cursor in the field', async () => {
  render(
    <TestRouter path='/'>
      <SearchField />
    </TestRouter>,
    { wrapper: TestProviders },
  )
  const field = await screen.findByRole('searchbox')
  expect(screen.queryByRole('button', { name: 'Limpar busca' })).not.toBeInTheDocument()

  await userEvent.type(field, 'jazz')
  await userEvent.click(screen.getByRole('button', { name: 'Limpar busca' }))

  expect(field).toHaveValue('')
  expect(field).toHaveFocus()
  expect(screen.queryByRole('button', { name: 'Limpar busca' })).not.toBeInTheDocument()
})
