import { beforeEach, describe, expect, it, vi } from 'vitest'

import { createStation } from '@/test/create-station'
import { FakeAudio } from '@/test/fake-audio'

import { usePlayerStore } from './player-store'

const queue = ['a', 'b', 'c'].map((id) =>
  createStation({ id, streamUrl: `https://${id}.example/` }),
)
const [first, second, third] = queue as [
  (typeof queue)[0],
  (typeof queue)[0],
  (typeof queue)[0],
]
const player = () => usePlayerStore.getState()

describe('player store', () => {
  beforeEach(() => {
    vi.stubGlobal('Audio', FakeAudio)
    usePlayerStore.setState(usePlayerStore.getInitialState(), true)
  })

  it('goes around the queue in both directions', () => {
    player().play(first, queue)
    player().step(-1)
    expect(player().station).toBe(third)

    player().step(1)
    expect(player().station).toBe(first)
  })

  it('starts from the edge of the queue when the station is not in it', () => {
    player().play(createStation({ id: 'shared' }), queue)
    player().step(-1)

    expect(player().station).toBe(third)
  })

  it('toggles between playing and paused', () => {
    player().play(first, queue)
    FakeAudio.latest.emit('playing')
    expect(player().status).toBe('playing')

    player().toggle()
    expect(player().status).toBe('paused')
  })

  it('remembers failed stations until they work again', () => {
    player().play(second, queue)
    FakeAudio.latest.emit('error')
    expect(player().failedIds).toEqual(['b'])

    player().toggle()
    expect(player().failedIds).toEqual([])
  })

  it('keeps the last audible volume while muted', () => {
    player().setVolume(0.6)
    player().setVolume(0)
    expect(player()).toMatchObject({ volume: 0.6, isMuted: true })

    player().toggleMute()
    expect(player()).toMatchObject({ volume: 0.6, isMuted: false })
  })
})
