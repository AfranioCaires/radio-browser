import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { Sheet } from '@/components/ui/sheet/sheet'
import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { EDIT_FORM_ID } from '../lib/edit-form-id'
import { useFavoritesStore } from '../stores/favorites-store'
import { EditStationForm } from './edit-station-form'

const station = createStation()
const onDone = vi.fn()
const onOpenChange = vi.fn()
const getSavedName = () => useFavoritesStore.getState().favorites[0]?.name

const rename = async (text: string) => {
  render(
    <Sheet open title='Editar rádio' formId={EDIT_FORM_ID} onOpenChange={onOpenChange}>
      <EditStationForm station={station} onDone={onDone} />
    </Sheet>,
    { wrapper: TestProviders },
  )
  const name = screen.getByRole('textbox', { name: 'Nome' })
  await userEvent.clear(name)
  if (text) await userEvent.type(name, text)

  return name
}

describe('EditStationForm', () => {
  beforeEach(() => {
    onDone.mockReset()
    onOpenChange.mockReset()
    useFavoritesStore.setState({ favorites: [station], isReady: true })
  })

  it('saves the new name', async () => {
    await rename('Minha rádio')
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))

    expect(getSavedName()).toBe('Minha rádio')
    expect(onDone).toHaveBeenCalledOnce()
  })

  it('changes nothing after Cancel', async () => {
    await rename('Minha rádio')
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))

    expect(getSavedName()).toBe(station.name)
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything())
  })

  it('keeps the form open and points to the invalid field', async () => {
    const name = await rename('')
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))

    expect(name).toBeInvalid()
    expect(onDone).not.toHaveBeenCalled()
  })
})
