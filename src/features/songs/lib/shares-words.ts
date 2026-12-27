function getWords(text: string) {
  const plain = text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  return new Set(plain.match(/[\p{L}\p{N}]+/gu))
}

/** Tolerates "&" for "e", accents and extras such as "(Ao Vivo)", but not another song. */
export function sharesWords(text: string, other: string) {
  const [fewer, more] = [getWords(text), getWords(other)].toSorted(
    (a, b) => a.size - b.size,
  )
  if (!fewer?.size || !more) return false

  return [...fewer].filter((word) => more.has(word)).length >= fewer.size / 2
}
