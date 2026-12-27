import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import {
  searchStations,
  type StationQuery,
} from '@/features/stations/api/search-stations'
import { groupVersions } from '@/features/stations/lib/group-versions'

const PAGE_SIZE = 30

export function useStationSearch(query: StationQuery) {
  const search = useInfiniteQuery({
    queryKey: ['stations', query],
    queryFn: ({ pageParam, signal }) =>
      searchStations(query, { offset: pageParam, limit: PAGE_SIZE }, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _pages, offset) =>
      lastPage.length < PAGE_SIZE ? undefined : offset + PAGE_SIZE,
    placeholderData: keepPreviousData,
  })

  // Popularity changes while people scroll, so a station can show up on two pages.
  const stations = useMemo(
    () =>
      groupVersions([
        ...new Map(
          search.data?.pages.flat().map((station) => [station.id, station]),
        ).values(),
      ]),
    [search.data],
  )

  return { ...search, stations }
}
