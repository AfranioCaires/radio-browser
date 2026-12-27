const GENERIC_WORDS = new Set(['radio', 'rádio', 'fm', 'am', 'web', 'the'])

export function getStationInitials(name: string) {
  const words = name.match(/[\p{L}\p{N}]+/gu) ?? ['FM']
  const distinctive = words.filter((word) => !GENERIC_WORDS.has(word.toLowerCase()))

  return (distinctive.length > 0 ? distinctive : words)
    .slice(0, 2)
    .map((word) => [...word][0])
    .join('')
    .toUpperCase()
}
