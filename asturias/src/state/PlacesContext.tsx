import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { CategoryId } from '../data/places'
import { load, save } from '../lib/storage'

export type Filter = CategoryId | 'all'

interface PlacesState {
  favorites: Set<string>
  visited: Set<string>
  selectedId: string | null
  filter: Filter
  onlyFavorites: boolean
  toggleFavorite: (id: string) => void
  toggleVisited: (id: string) => void
  select: (id: string | null) => void
  setFilter: (f: Filter) => void
  setOnlyFavorites: (v: boolean) => void
  /** Selecciona un lugar y lleva la vista hasta el mapa. */
  focusOnMap: (id: string, filter?: Filter) => void
  exploreCategory: (c: CategoryId) => void
}

const Ctx = createContext<PlacesState | null>(null)

function useStoredSet(key: string): [Set<string>, (id: string) => void] {
  const [set, setSet] = useState<Set<string>>(() => new Set(load<string[]>(key, [])))
  useEffect(() => save(key, [...set]), [key, set])
  const toggle = useCallback(
    (id: string) =>
      setSet((prev) => {
        const next = new Set(prev)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        return next
      }),
    [],
  )
  return [set, toggle]
}

export function scrollToId(id: string, block: ScrollLogicalPosition = 'start') {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block })
}

export function PlacesProvider({ children }: { children: ReactNode }) {
  const [favorites, toggleFavorite] = useStoredSet('favoritos')
  const [visited, toggleVisited] = useStoredSet('visitados')
  const [selectedId, select] = useState<string | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const focusOnMap = useCallback((id: string, f?: Filter) => {
    if (f) setFilter(f)
    setOnlyFavorites(false)
    select(id)
    scrollToId('mapa')
  }, [])

  const exploreCategory = useCallback((c: CategoryId) => {
    setFilter(c)
    setOnlyFavorites(false)
    select(null)
    scrollToId('mapa')
  }, [])

  const value = useMemo<PlacesState>(
    () => ({
      favorites, visited, selectedId, filter, onlyFavorites,
      toggleFavorite, toggleVisited, select, setFilter, setOnlyFavorites, focusOnMap, exploreCategory,
    }),
    [favorites, visited, selectedId, filter, onlyFavorites, toggleFavorite, toggleVisited, focusOnMap, exploreCategory],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function usePlaces(): PlacesState {
  const v = useContext(Ctx)
  if (!v) throw new Error('usePlaces debe usarse dentro de PlacesProvider')
  return v
}
