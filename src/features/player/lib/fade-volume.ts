export const FADE_IN_MS = 1_500
export const FADE_OUT_MS = 900

const STEP_MS = 20

export function fadeVolume(audio: HTMLMediaElement, target: number, duration: number) {
  const startedAt = Date.now()
  const from = Math.sqrt(audio.volume)
  const to = Math.sqrt(target)
  let timer: ReturnType<typeof setInterval>

  const done = new Promise<void>((resolve) => {
    // Animation frames stop in background tabs, where radio is usually playing.
    timer = setInterval(() => {
      const progress = Math.min(1, (Date.now() - startedAt) / duration)
      // Hearing is not linear: a straight line sounds like a jump followed by nothing.
      audio.volume = (from + (to - from) * progress) ** 2
      if (progress < 1) return

      clearInterval(timer)
      resolve()
    }, STEP_MS)
  })

  return { done, cancel: () => clearInterval(timer) }
}
