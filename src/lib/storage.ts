export function readStorage<T>(
  key: string,
  parse: (value: unknown) => T,
  fallback: T,
): T {
  try {
    const stored = localStorage.getItem(key)
    return stored === null ? fallback : parse(JSON.parse(stored))
  } catch {
    return fallback
  }
}

export function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Private browsing and full disks reject writes; the app still works for this visit.
  }
}
