let supported: boolean | undefined

// iPhone and iPad ignore volume changes from web pages and always report 1.
export function canSetVolume() {
  if (typeof Audio === 'undefined') return true
  if (supported !== undefined) return supported

  const probe = new Audio()
  probe.volume = 0.5
  supported = probe.volume === 0.5
  return supported
}
