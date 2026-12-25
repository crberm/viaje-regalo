import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Reveal } from '../hooks/useReveal'
import { CATEGORY_BY_ID, PLACES } from '../data/places'
import type { CategoryId } from '../data/places'
import { usePlaces } from '../state/PlacesContext'
import { ArrowDoodle, ArrowRight, CompassDoodle, FlowerDoodle } from './Doodles'
import { Photo } from './Photo'
import { Polaroid } from './Polaroid'
import type { SceneKind } from './Scene'

interface Block {
  id: string
  cat: CategoryId
  scene: SceneKind
  title: string
  text: string
  cls: string
}

const BLOCKS: Block[] = [
  { id: 'cat-playas', cat: 'playas', scene: 'beach', title: 'Playas y calas', text: 'Playas escondidas, acantilados y aguas preciosas.', cls: 'c1' },
  { id: 'cat-naturaleza', cat: 'agua', scene: 'waterfall', title: 'Naturaleza', text: 'Pozas, ríos, cascadas y rincones verdes.', cls: 'c2' },
  { id: 'cat-montanas', cat: 'miradores', scene: 'mountain', title: 'Montañas', text: 'Picos de Europa, miradores y paisajes espectaculares.', cls: 'c3' },
  { id: 'cat-pueblos', cat: 'pueblos', scene: 'village', title: 'Pueblos con encanto', text: 'Pequeñas aldeas, calles bonitas y gastronomía tradicional.', cls: 'c4' },
]

/** Pantalla 4 — Nuestra aventura. */
export function AdventureSection() {
  const { visited, focusOnMap, exploreCategory } = usePlaces()
  const [pickId, setPickId] = useState<string | null>(null)
  const [spinning, setSpinning] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearInterval(timer.current), [])

  const spin = () => {
    if (spinning) return
    const pool = PLACES.filter((p) => !visited.has(p.id))
    const list = pool.length ? pool : PLACES
    setSpinning(true)
    let n = 0
    timer.current = window.setInterval(() => {
      const next = list[Math.floor(Math.random() * list.length)]
      setPickId(next.id)
      n += 1
      if (n > 12) {
        window.clearInterval(timer.current)
        setSpinning(false)
      }
    }, 85)
  }

  const pick = PLACES.find((p) => p.id === pickId)

  return (
    <section id="aventura" className="sec adventure paper">
      <div className="wrap">
        <Reveal as="p" className="label">01 — NUESTRA AVENTURA</Reveal>
        <Reveal as="h2" className="h-display adv-title" delay={80}>
          Sin horarios.<br /><em>Sin prisa.</em> Solo nosotras.
        </Reveal>

        <Reveal as="blockquote" className="adv-quote serif-italic" delay={120}>
          «No queremos un viaje lleno de horarios. Queremos despertarnos, mirar el tiempo y decidir qué nos apetece descubrir ese día».
        </Reveal>
        <Reveal as="p" className="adv-note" delay={160}>
          <span>La idea es que tengamos libertad para elegir cada mañana.</span>
          <ArrowDoodle className="adv-arrow" width={64} />
        </Reveal>

        <div className="collage">
          {BLOCKS.map((b, i) => {
            const meta = CATEGORY_BY_ID[b.cat]
            const polaroid = i % 2 === 0
            return (
              <Reveal key={b.id} className={`cblock ${b.cls}`} delay={i * 90} variant={i % 2 ? 'right' : 'left'}>
                {polaroid ? (
                  <Polaroid
                    id={b.id}
                    kind={b.scene}
                    alt={b.title}
                    tilt={i === 0 ? -2.2 : 1.8}
                    ratio={i === 0 ? '5 / 4' : '4 / 5'}
                    caption={b.title}
                  >
                    <button className="cblock-hit" onClick={() => exploreCategory(b.cat)} aria-label={`Ver ${meta.label} en el mapa`} />
                  </Polaroid>
                ) : (
                  <button className="photo-card" onClick={() => exploreCategory(b.cat)} aria-label={`Ver ${meta.label} en el mapa`}>
                    <Photo id={b.id} kind={b.scene} alt={b.title} />
                    <span className="photo-card-shade" />
                    <span className="photo-card-text">
                      <span className="photo-card-title">{b.title}</span>
                      <span className="photo-card-sub">{b.text}</span>
                    </span>
                  </button>
                )}
                {polaroid && <p className="cblock-text">{b.text}</p>}
                <span className="cblock-link">
                  Ver en el mapa <ArrowRight width={14} />
                </span>
              </Reveal>
            )
          })}
          <FlowerDoodle className="dd collage-flower" aria-hidden />
        </div>

        <Reveal className="roulette">
          <div className="roulette-head">
            <CompassDoodle width={38} />
            <div>
              <p className="hand big">Mañana por la mañana…</p>
              <p className="roulette-sub">¿No sabemos qué hacer hoy? Que lo decida el azar.</p>
            </div>
          </div>
          <div className={`roulette-result ${spinning ? 'is-spinning' : ''}`} aria-live="polite">
            {pick ? (
              <>
                <div className="roulette-thumb"><Photo id={pick.id} kind={pick.scene} alt="" /></div>
                <div className="roulette-info">
                  <span className="roulette-cat" style={{ '--c': CATEGORY_BY_ID[pick.category].color } as CSSProperties}>{CATEGORY_BY_ID[pick.category].label}</span>
                  <strong>{pick.name}</strong>
                </div>
              </>
            ) : (
              <p className="roulette-empty hand">Hoy nos apetece…</p>
            )}
          </div>
          <div className="roulette-actions">
            <button className="btn btn-ghost" onClick={spin} disabled={spinning}>
              {pick ? 'Probar otra vez' : 'Que decida el día'}
            </button>
            {pick && !spinning && (
              <button className="btn btn-primary" onClick={() => focusOnMap(pick.id, 'all')}>
                <span>Verlo en el mapa</span>
                <ArrowRight className="btn-arrow" width={18} />
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
