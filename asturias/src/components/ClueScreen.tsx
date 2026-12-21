import { useState } from 'react'
import { ArrowRight, WaveDoodle, MountainDoodle, CompassDoodle } from './Doodles'
import { Photo } from './Photo'
import type { SceneKind } from './Scene'

interface Clue {
  id: string
  scene: SceneKind
  title: string
  phrase: string
  icon: 'wave' | 'mountain' | 'compass'
}

const CLUES: Clue[] = [
  { id: 'clue-mar', scene: 'sea', title: 'El sonido del mar', icon: 'wave', phrase: 'Despertar con olor a sal y quedarnos mirando el horizonte, sin mirar el reloj.' },
  { id: 'clue-montana', scene: 'mountain', title: 'El verde de las montañas', icon: 'mountain', phrase: 'Montañas que se pierden entre nubes, prados infinitos y un silencio que casi se puede tocar.' },
  { id: 'clue-caminos', scene: 'path', title: 'Caminos que no sabemos dónde terminan', icon: 'compass', phrase: 'Salir sin prisa, perdernos juntas… y que justo ahí empiece lo mejor.' },
]

const Icon = ({ k }: { k: Clue['icon'] }) =>
  k === 'wave' ? <WaveDoodle width={46} /> : k === 'mountain' ? <MountainDoodle width={40} /> : <CompassDoodle width={34} />

interface Props {
  onNext: () => void
}

/** Pantalla 2 — Las primeras pistas. Tres tarjetas que se giran. */
export function ClueScreen({ onNext }: Props) {
  const [open, setOpen] = useState<Set<string>>(new Set())
  const all = open.size === CLUES.length

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev)
      next.add(id)
      return next
    })

  return (
    <main className="screen clues">
      <div className="clues-inner">
        <p className="eyebrow">Primeras pistas</p>
        <h1 className="h-display clues-title">
          Vamos con <em>tres pistas</em>
        </h1>
        <p className="lead clues-lead">Toca cada tarjeta para descubrir qué clase de aventura te espera.</p>

        <div className="clue-grid">
          {CLUES.map((c, i) => {
            const flipped = open.has(c.id)
            return (
              <button
                key={c.id}
                type="button"
                className={`clue-card ${flipped ? 'is-flipped' : ''}`}
                style={{ '--i': i, '--tilt': `${[-1.8, 1.2, -0.8][i]}deg` } as React.CSSProperties}
                onClick={() => toggle(c.id)}
                aria-pressed={flipped}
                aria-label={`${c.title}. ${flipped ? c.phrase : 'Toca para descubrir la pista'}`}
              >
                <span className="clue-face clue-front">
                  <Photo id={c.id} kind={c.scene} alt="" className="clue-photo" />
                  <span className="clue-num">0{i + 1}</span>
                  <span className="clue-caption">
                    <Icon k={c.icon} />
                    <span className="clue-name">{c.title}</span>
                    <span className="clue-tap hand">toca para girar</span>
                  </span>
                </span>
                <span className="clue-face clue-back">
                  <Icon k={c.icon} />
                  <span className="clue-phrase serif-italic">{c.phrase}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div className={`clues-final ${all ? 'is-on' : ''}`} aria-hidden={!all}>
          <p className="hand big">¿Empiezas a imaginar dónde nos vamos?</p>
          <button className="btn btn-primary" onClick={onNext} tabIndex={all ? 0 : -1}>
            <span>Quiero descubrirlo</span>
            <ArrowRight className="btn-arrow" width={18} />
          </button>
        </div>
        {!all && <p className="clues-count">{open.size} de {CLUES.length} pistas</p>}
      </div>
    </main>
  )
}
