import { FADE_IN_MS, FADE_OUT_MS } from '@/features/player/lib/fade-volume'

const CHORD_HZ = [220, 277.18, 329.63, 415.3]
const HOLD_SECONDS = 0.8
const SILENCE = 0.001
const LOUDNESS = 0.12
const HARD_CUT_SECONDS = 0.004

let context: AudioContext | undefined

export function playFadeExample(fades: boolean) {
  context ??= new AudioContext()
  void context.resume()

  const start = context.currentTime + 0.02
  const fadeIn = fades ? FADE_IN_MS / 1_000 : HARD_CUT_SECONDS
  const end = start + fadeIn + HOLD_SECONDS
  const fadeOut = fades ? FADE_OUT_MS / 1_000 : HARD_CUT_SECONDS

  const volume = context.createGain()
  volume.connect(context.destination)
  volume.gain.setValueAtTime(SILENCE, start)
  volume.gain.exponentialRampToValueAtTime(LOUDNESS, start + fadeIn)
  volume.gain.setValueAtTime(LOUDNESS, end)
  volume.gain.exponentialRampToValueAtTime(SILENCE, end + fadeOut)

  for (const frequency of CHORD_HZ) {
    const oscillator = context.createOscillator()
    oscillator.type = 'triangle'
    oscillator.frequency.value = frequency
    oscillator.connect(volume)
    oscillator.start(start)
    oscillator.stop(end + fadeOut)
  }
}
