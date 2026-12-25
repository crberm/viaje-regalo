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
  {
    id: 'clue-mar', scene: 'sea', title: 'Días de playa', icon: 'wave',
    phrase: 'Nos esperan playas preciosas, calitas escondidas y ese sonido del mar que invita a olvidarse de todo. Ya me imagino buscando nuestro rincón favorito para pasar la tarde.',
  },
  {
    id: 'clue-montana', scene: 'mountain', title: 'Mucho verde', icon: 'mountain',
    phrase: 'También habrá montañas, prados infinitos, bosques y animalitos por todas partes. De esos paisajes que parecen de cuento y en los que apetece parar cada dos minutos para hacer una foto.',
  },
  {
    id: 'clue-caminos', scene: 'path', title: 'Un viaje muy esperado', icon: 'compass',
    phrase: 'Y, sobre todo, vamos a un sitio al que llevamos muchísimo tiempo queriendo ir. Un viaje que hemos hablado, imaginado y organizado con muchas ganas… ¡por fin ha llegado el momento de vivirlo juntas!',
  },
]

const Icon = ({ k }: { k: Clue['icon'] }) =>
  k === 'wave' ? <WaveDoodle width={46} /> : k === 'mountain' ? <MountainDoodle width={40} /> : <CompassDoodle width={34} />

interface Props { onNext: () => void }

/** Pantalla 2 — Tres pistas más personales, con fotografías reales. */
export function ClueScreen({ onNext }: Props) {
  const [open, setOpen] = useState<Set<string>>(new Set())
  const all = open.size === CLUES.length
  const toggle = (id: string) => setOpen((prev) => new Set(prev).add(id))

  return (
    <main className="screen clues">
      <div className="clues-inner">
        <p className="eyebrow">Unas pistas para ti</p>
        <h1 className="h-display clues-title">Tres cosas que nos <em>esperan...</em></h1>
        <p className="lead clues-lead">Toca cada fotografía. No te dirán el destino, pero sí un poquito de lo que vamos a vivir.</p>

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
                aria-label={`${c.title}. ${flipped ? c.phrase : 'Toca para descubrir'}`}
              >
                <span className="clue-face clue-front">
                  <Photo id={c.id} kind={c.scene} alt={c.title} className="clue-photo" />
                  <span className="clue-num">0{i + 1}</span>
                  <span className="clue-caption">
                    <Icon k={c.icon} />
                    <span className="clue-name">{c.title}</span>
                    <span className="clue-tap hand">toca para descubrir</span>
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
          <p className="hand big">¿Te imaginas ya todo lo que nos espera?</p>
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
