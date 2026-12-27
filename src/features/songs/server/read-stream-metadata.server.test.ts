import { expect, it } from 'vitest'

import { extractMetadata } from './read-stream-metadata.server'

const INTERVAL = 32
const text = "StreamTitle='Djavan - Sina';"
const block = Buffer.alloc(32)
block.write(text)
const stream = Buffer.concat([Buffer.alloc(INTERVAL, 1), Buffer.from([2]), block])

it('finds the text between the audio blocks', () => {
  expect(extractMetadata(stream, INTERVAL)).toBe(text)
})

it('waits until the whole block has arrived', () => {
  expect(extractMetadata(stream.subarray(0, INTERVAL), INTERVAL)).toBeNull()
  expect(extractMetadata(stream.subarray(0, -1), INTERVAL)).toBeNull()
})

it('accepts an empty block', () => {
  expect(extractMetadata(Buffer.alloc(INTERVAL + 1), INTERVAL)).toBe('')
})
