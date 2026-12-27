import { useNavigate, useSearch } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

const DEBOUNCE_MS = 250

export function useSearchField() {
  const navigate = useNavigate()
  const { q = '' } = useSearch({ strict: false })
  const [text, setText] = useState(q)
  const [syncedQuery, setSyncedQuery] = useState(q)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  // The address can change from outside, as with the back button or the sidebar links.
  if (q !== syncedQuery) {
    setSyncedQuery(q)
    if (q !== text.trim()) setText(q)
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  const search = (value: string) => {
    setText(value)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      void navigate({
        to: '/',
        search: (current) => ({ ...current, q: value.trim() || undefined }),
        replace: true,
      })
    }, DEBOUNCE_MS)
  }

  return { text, search }
}
