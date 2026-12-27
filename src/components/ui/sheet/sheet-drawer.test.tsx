import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, it } from 'vitest'

import { TestProviders } from '@/test/test-providers'

import { SheetDrawer } from './sheet-drawer'

function Example() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type='button' onClick={() => setOpen(true)}>
        open
      </button>
      <SheetDrawer title='Settings' open={open} onOpenChange={setOpen}>
        <input aria-label='name' />
      </SheetDrawer>
    </>
  )
}

it('focuses the panel, not the field, and gives focus back when it closes', async () => {
  render(<Example />, { wrapper: TestProviders })
  const opener = screen.getByRole('button', { name: 'open' })

  await userEvent.click(opener)
  expect(screen.getByRole('dialog', { name: 'Settings' })).toHaveFocus()

  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(opener).toHaveFocus())
})
