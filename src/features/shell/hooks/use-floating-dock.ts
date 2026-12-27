import { useExpandableSearch } from './use-expandable-search'
import { useScrolledDown } from './use-scrolled-down'

export function useFloatingDock() {
  const { isOpen, close } = useExpandableSearch()
  const { isScrolledDown, expand } = useScrolledDown()

  return {
    isCollapsed: isScrolledDown,
    isSearchOpen: isOpen,
    expand,
    closeSearch: close,
  }
}
