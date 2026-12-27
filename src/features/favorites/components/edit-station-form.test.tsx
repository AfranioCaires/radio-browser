import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { useFavoritesStore } from '../stores/favorites-store'
import { EditStationForm } from './edit-station-form'

const station = createStation()

describe('EditStationForm', () => {
  beforeEach(() => useFavoritesStore.setState({ favorites: [station], isReady: true }))

  it('saves the new name', async () => {
    const onDone = vi.fn()
    render(<EditStationForm station={station} onDone={onDone} />, {
      wrapper: TestProviders,
    })

    const name = screen.getByRole('textbox', { name: 'Nome' })
    await userEvent.clear(name)
    await userEvent.type(name, 'Minha rádio')
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))

    expect(useFavoritesStore.getState().favorites[0]?.name).toBe('Minha rádio')
    expect(onDone).toHaveBeenCalledOnce()
  })

  it('keeps the form open and points to the invalid field', async () => {
    const onDone = vi.fn()
    render(<EditStationForm station={station} onDone={onDone} />, {
      wrapper: TestProviders,
    })

    const name = screen.getByRole('textbox', { name: 'Nome' })
    await userEvent.clear(name)
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))

    expect(name).toBeInvalid()
    expect(onDone).not.toHaveBeenCalled()
  })
})
