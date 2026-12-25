import { useMemo } from 'react'
import type { CSSProperties } from 'react'
import { mapsDirectionsUrl, mapsSearchUrl } from '../config'
import {
  CATEGORIES, CATEGORY_BY_ID, PLACES, PRIORITY_LABEL, PRIORITY_ORDER, distanceFromHome, placeMapsQuery,
} from '../data/places'
import type { Place } from '../data/places'
import { Reveal } from '../hooks/useReveal'
import { usePlaces } from '../state/PlacesContext'
import { ArrowRight, CheckIcon, CloseIcon, HeartDoodle, MapDoodle } from './Doodles'
import { LeafletMap } from './LeafletMap'
import { Photo } from './Photo'

function PriorityTag({ p }: { p: Place }) {
  return <span className={`prio prio-${p.priority}`}>{PRIORITY_LABEL[p.priority]}</span>
}

function Sheet({ place }: { place: Place }) {
  const { favorites, visited, toggleFavorite, toggleVisited, select } = usePlaces()
  const cat = CATEGORY_BY_ID[place.category]
  const fav = favorites.has(place.id)
  const vis = visited.has(place.id)
  const km = Math.round(distanceFromHome(place))
  const q = placeMapsQuery(place)
  return (
    <aside className="sheet" aria-label={`Ficha de ${place.name}`}>
      <button className="sheet-close" onClick={() => select(null)} aria-label="Cerrar ficha">
        <CloseIcon width={18} />
      </button>
      <div className="sheet-photo">
        <Photo id={place.id} kind={place.scene} alt={place.name} />
      </div>
      <div className="sheet-body">
        <p className="sheet-cat" style={{ '--c': cat.color } as CSSProperties}>{cat.label}</p>
        <h3 className="sheet-title serif">{place.name}</h3>
        <div className="sheet-meta">
          <PriorityTag p={place} />
          <span className="dist">≈ {km} km desde el refugio (en línea recta)</span>
        </div>
      </div>
      <div className="sheet-more">
        <p className="sheet-desc">{place.description}</p>
        <div className="sheet-actions">
          <button className={`toggle ${fav ? 'is-on fav' : ''}`} onClick={() => toggleFavorite(place.id)} aria-pressed={fav}>
            <HeartDoodle width={17} /> {fav ? 'Favorito' : 'Favorito'}
          </button>
          <button className={`toggle ${vis ? 'is-on vis' : ''}`} onClick={() => toggleVisited(place.id)} aria-pressed={vis}>
            <CheckIcon width={17} /> {vis ? 'Visitado' : 'Marcar visitado'}
          </button>
        </div>
        <div className="sheet-links">
          <a href={mapsSearchUrl(q)} target="_blank" rel="noopener noreferrer">Abrir en Google Maps <ArrowRight width={14} /></a>
          <a href={mapsDirectionsUrl(q)} target="_blank" rel="noopener noreferrer">Cómo llegar <ArrowRight width={14} /></a>
        </div>
      </div>
    </aside>
  )
}

/** Pantalla 6 — Nuestro mapa de aventuras. */
export function MapSection() {
  const {
    favorites, visited, selectedId, filter, onlyFavorites,
    select, setFilter, setOnlyFavorites, toggleFavorite, toggleVisited, focusOnMap,
  } = usePlaces()

  const shown = useMemo(
    () =>
      PLACES.filter((p) => (filter === 'all' || p.category === filter) && (!onlyFavorites || favorites.has(p.id))).sort(
        (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || a.name.localeCompare(b.name, 'es'),
      ),
    [filter, onlyFavorites, favorites],
  )

  const selected = PLACES.find((p) => p.id === selectedId) ?? null
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: PLACES.length }
    PLACES.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1))
    return c
  }, [])

  const isNarrow = typeof window !== 'undefined' && window.innerWidth < 760

  return (
    <section id="mapa" className="sec mapsec">
      <div className="wrap">
        <Reveal as="p" className="label">03 — NUESTRO MAPA DE AVENTURAS</Reveal>
        <Reveal as="h2" className="h-display" delay={60}>
          Cada día, <em>un destino nuevo</em>
        </Reveal>
        <Reveal as="p" className="lead" delay={100}>
          Hemos reunido {PLACES.length} opciones entre playas, pueblos, rutas, miradores, sidrerías y queserías. Toca un pin para ver detalles, guardar favoritos y marcar lo que visitemos.
        </Reveal>

        <div className="filters" role="group" aria-label="Filtrar por categoría">
          <button className={`chip-btn ${filter === 'all' ? 'is-on' : ''}`} onClick={() => setFilter('all')}>
            Todo <small>{counts.all}</small>
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={`chip-btn ${filter === c.id ? 'is-on' : ''}`}
              style={{ '--c': c.color } as CSSProperties}
              onClick={() => setFilter(filter === c.id ? 'all' : c.id)}
            >
              <i /> {c.short} <small>{counts[c.id]}</small>
            </button>
          ))}
          <button className={`chip-btn fav-chip ${onlyFavorites ? 'is-on' : ''}`} onClick={() => setOnlyFavorites(!onlyFavorites)} aria-pressed={onlyFavorites}>
            <HeartDoodle width={14} /> Favoritos <small>{favorites.size}</small>
          </button>
        </div>
      </div>

      <div className="map-frame">
        <LeafletMap
          places={shown}
          selectedId={selectedId}
          favorites={favorites}
          visited={visited}
          fitKey={`${filter}-${onlyFavorites}`}
          onSelect={(id) => select(id)}
          sheetOffset={selected ? (isNarrow ? 300 : 0) : 0}
        />
        {selected && <Sheet place={selected} />}
        {shown.length === 0 && (
          <div className="map-empty">
            <MapDoodle width={54} />
            <p className="hand big">Aún no hay favoritos aquí</p>
          </div>
        )}
      </div>

      <div className="wrap">
        <div className="progress">
          <span><strong>{visited.size}</strong> de {PLACES.length} lugares visitados</span>
          <div className="bar"><i style={{ width: `${(visited.size / PLACES.length) * 100}%` }} /></div>
        </div>
        <ul className="place-list">
          {shown.map((p) => {
            const cat = CATEGORY_BY_ID[p.category]
            const fav = favorites.has(p.id)
            const vis = visited.has(p.id)
            return (
              <li key={p.id} className={`place-row ${selectedId === p.id ? 'is-sel' : ''} ${vis ? 'is-visited' : ''}`}>
                <button className="place-main" onClick={() => focusOnMap(p.id)}>
                  <span className="place-thumb"><Photo id={p.id} kind={p.scene} alt="" /></span>
                  <span className="place-text">
                    <span className="place-name">{p.name}</span>
                    <span className="place-sub">
                      <i style={{ background: cat.color }} /> {cat.short} · <PriorityTag p={p} />
                    </span>
                  </span>
                </button>
                <div className="place-btns">
                  <button className={`icon-btn ${fav ? 'is-on fav' : ''}`} onClick={() => toggleFavorite(p.id)} aria-pressed={fav} aria-label={`Favorito: ${p.name}`}>
                    <HeartDoodle width={18} />
                  </button>
                  <button className={`icon-btn ${vis ? 'is-on vis' : ''}`} onClick={() => toggleVisited(p.id)} aria-pressed={vis} aria-label={`Visitado: ${p.name}`}>
                    <CheckIcon width={18} />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
        <p className="fine map-fine">Ubicaciones aproximadas. Los enlaces a Google Maps buscan cada lugar por su nombre.</p>
      </div>
    </section>
  )
}
