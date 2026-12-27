import { useMemo, useState } from 'react'

import { normalizeText } from '@/lib/normalize-text'

import type { Option } from './option'

export function useOptionSearch(options: Option[]) {
  const [query, setQuery] = useState('')

  const matches = useMemo(() => {
    const text = normalizeText(query.trim())
    return options.filter((option) => normalizeText(option.label).includes(text))
  }, [options, query])

  return { query, setQuery, matches }
}
