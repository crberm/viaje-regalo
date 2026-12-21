import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { HOME } from '../config'
import { CATEGORY_BY_ID } from '../data/places'
import type { CategoryId, Place } from '../data/places'

const GLYPH: Record<CategoryId, string> = {
  playas: '<path d="M11 17c2-3 4-3 7 0s5 3 7 0" stroke="#F5F0E7" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
  agua: '<path d="M18 9c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="#F5F0E7"/>',
  miradores: '<path d="M10 23l6-10 3 5 2-3 5 8z" fill="#F5F0E7"/>',
  pueblos: '<path d="M11 17l7-7 7 7v7H11z" fill="#F5F0E7"/>',
  especiales: '<path d="M18 8l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6-4.4-4.2 6-.8z" fill="#F5F0E7"/>',
  comer: '<path d="M12 8v7m-4-7v4a4 4 0 0 0 8 0V8m-4 7v12m10-19v19m0-19c-3 3-3 8 0 10" stroke="#F5F0E7" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
}

function pinIcon(p: Place, o: { selected: boolean; fav: boolean; visited: boolean }): L.DivIcon {
  const c = CATEGORY_BY_ID[p.category]
  const html = `
    <div class="pin ${o.selected ? 'is-sel' : ''}" style="--c:${c.color}">
      <svg viewBox="0 0 36 44" width="36" height="44" aria-hidden="true">
        <path d="M18 43C18 43 3 27 3 16a15 15 0 0 1 30 0c0 11-15 27-15 27z" fill="${c.color}" stroke="#F5F0E7" stroke-width="2.5"/>
        ${GLYPH[p.category]}
      </svg>
      ${o.visited ? '<i class="pin-badge v"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>' : ''}
      ${o.fav ? '<i class="pin-badge f"><svg viewBox="0 0 24 24"><path d="M12 20C5 15 3 11.5 3.6 8.6 4.3 5.4 8.5 4.6 10.3 7.2L12 9.5l1.7-2.3c1.8-2.6 6-1.8 6.7 1.4.6 2.9-1.4 6.4-8.4 11.4z" fill="#fff"/></svg></i>' : ''}
    </div>`
  return L.divIcon({ html, className: 'pin-wrap', iconSize: [36, 44], iconAnchor: [18, 43], tooltipAnchor: [0, -38] })
}

const homeIcon = L.divIcon({
  className: 'pin-wrap',
  iconSize: [44, 44],
  iconAnchor: [22, 22],
  html: `<div class="home-pin"><span class="home-pulse"></span><svg viewBox="0 0 50 44" width="22" height="20" fill="none" stroke="#F5F0E7" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 22 20-17 20 17M10 20v20h30V20"/></svg></div>`,
})

interface Props {
  places: Place[]
  selectedId: string | null
  favorites: Set<string>
  visited: Set<string>
  /** Cambia cuando hay que volver a encuadrar los pines visibles. */
  fitKey: string
  onSelect: (id: string) => void
  /** Altura aproximada (px) de la ficha que tapa la parte baja del mapa. */
  sheetOffset: number
}

export function LeafletMap({ places, selectedId, favorites, visited, fitKey, onSelect, sheetOffset }: Props) {
  const el = useRef<HTMLDivElement | null>(null)
  const map = useRef<L.Map | null>(null)
  const markers = useRef(new Map<string, L.Marker>())
  const group = useRef<L.LayerGroup | null>(null)
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect
  const touch = L.Browser.mobile
  const [unlocked, setUnlocked] = useState(!touch)

  // Crear el mapa una sola vez
  useEffect(() => {
    if (!el.current) return
    const m = L.map(el.current, {
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: !touch,
      zoomSnap: 0.5,
      minZoom: 8,
      maxZoom: 17,
    }).setView([HOME.lat, HOME.lng], 9.5)
    L.control.zoom({ position: 'topright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(m)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
    }).addTo(m)

    // La rueda solo hace zoom cuando el cursor está dentro tras hacer clic (no secuestra el scroll de la página)
    m.on('click', () => m.scrollWheelZoom.enable())
    m.on('mouseout', () => m.scrollWheelZoom.disable())

    L.marker([HOME.lat, HOME.lng], { icon: homeIcon, zIndexOffset: 500, keyboard: false })
      .bindTooltip(HOME.label, { direction: 'top', offset: [0, -18] })
      .addTo(m)

    const g = L.layerGroup().addTo(m)
    group.current = g
    map.current = m

    const ro = new ResizeObserver(() => m.invalidateSize())
    ro.observe(el.current)
    const t = window.setTimeout(() => m.invalidateSize(), 250)
    const markerMap = markers.current
    return () => {
      window.clearTimeout(t)
      ro.disconnect()
      markerMap.clear()
      m.remove()
      map.current = null
    }
  }, [touch])

  // Crear marcadores
  useEffect(() => {
    const g = group.current
    if (!g) return
    const markerMap = markers.current
    g.clearLayers()
    markerMap.clear()
    places.forEach((p) => {
      const mk = L.marker([p.lat, p.lng], {
        icon: pinIcon(p, { selected: false, fav: false, visited: false }),
        title: p.name,
        alt: p.name,
        riseOnHover: true,
      })
      mk.bindTooltip(p.name, { direction: 'top', className: 'pin-tip' })
      mk.on('click', () => onSelectRef.current(p.id))
      mk.addTo(g)
      markerMap.set(p.id, mk)
    })
  }, [places])

  // Actualizar iconos
  useEffect(() => {
    places.forEach((p) => {
      const mk = markers.current.get(p.id)
      if (!mk) return
      const sel = p.id === selectedId
      mk.setIcon(pinIcon(p, { selected: sel, fav: favorites.has(p.id), visited: visited.has(p.id) }))
      mk.setZIndexOffset(sel ? 1000 : 0)
    })
  }, [places, selectedId, favorites, visited])

  // Encuadrar los pines visibles
  useEffect(() => {
    const m = map.current
    if (!m) return
    m.invalidateSize()
    const pts: L.LatLngTuple[] = places.map((p) => [p.lat, p.lng])
    if (!pts.length) {
      m.setView([HOME.lat, HOME.lng], 10)
      return
    }
    pts.push([HOME.lat, HOME.lng])
    m.fitBounds(L.latLngBounds(pts), { padding: [34, 34], maxZoom: 12, animate: true })
  }, [fitKey, places])

  // Centrar en el lugar elegido
  useEffect(() => {
    const m = map.current
    if (!m || !selectedId) return
    const p = places.find((x) => x.id === selectedId)
    if (!p) return
    const z = Math.max(m.getZoom(), 11)
    const pt = m.project([p.lat, p.lng], z)
    pt.y += sheetOffset / 2
    m.flyTo(m.unproject(pt, z), z, { duration: 0.8 })
  }, [selectedId, places, sheetOffset])

  const toggleLock = () => {
    const m = map.current
    if (!m) return
    if (unlocked) m.dragging.disable()
    else m.dragging.enable()
    setUnlocked(!unlocked)
  }

  return (
    <div className="map-shell">
      <div ref={el} className="map-canvas" role="application" aria-label="Mapa interactivo de Asturias oriental" />
      {touch && (
        <button className={`map-lock ${unlocked ? 'is-on' : ''}`} onClick={toggleLock}>
          {unlocked ? 'Listo, seguir bajando' : 'Toca para mover el mapa'}
        </button>
      )}
    </div>
  )
}
