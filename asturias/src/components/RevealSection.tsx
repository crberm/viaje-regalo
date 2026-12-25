import type { CSSProperties } from 'react'
import { TRIP } from '../config'
import { scrollToId } from '../state/PlacesContext'
import { Photo } from './Photo'
import { Polaroid } from './Polaroid'

interface Props {
  /** true si venimos de la cortina de transición (se retrasan las animaciones). */
  fresh: boolean
}

/** Pantalla 3 — La gran revelación. */
export function RevealSection({ fresh }: Props) {
  return (
    <section id="inicio" className={`reveal-hero ${fresh ? 'is-fresh' : ''}`} style={{ '--t0': fresh ? '1.5s' : '0.15s' } as CSSProperties}>
      <div className="hero-bg">
        <Photo id="hero" kind="lake" alt="Lagos de Covadonga y montañas de los Picos de Europa" parallax priority />
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-polaroids" aria-hidden="true">
        <Polaroid id="cat-playas" kind="beach" alt="" tilt={-6} ratio="1 / 1" className="hp hp1" />
        <Polaroid id="cat-montanas" kind="mountain" alt="" tilt={5} ratio="1 / 1" className="hp hp2" />
      </div>

      <div className="hero-content">
        <p className="hero-kicker hand big hr" style={{ '--d': '0s' } as CSSProperties}>Este verano...</p>
        <h1 className="hero-title" aria-label="¡Nos vamos a Asturias!">
          <span className="line">
            {['¡NOS', 'VAMOS'].map((w, i) => (
              <span className="word" key={w}><span style={{ '--d': `${0.55 + i * 0.18}s` } as CSSProperties}>{w}</span></span>
            ))}
          </span>
          <span className="line">
            {['A', 'ASTURIAS!'].map((w, i) => (
              <span className="word" key={w}><span style={{ '--d': `${0.95 + i * 0.22}s` } as CSSProperties}>{w}</span></span>
            ))}
          </span>
        </h1>
        <p className="hero-sub hr" style={{ '--d': '1.9s' } as CSSProperties}>
          Una semana para desconectar, descubrir rincones increíbles y disfrutar juntas.
        </p>
        <div className="hero-dates hr" style={{ '--d': '2.4s' } as CSSProperties}>
          <span>{TRIP.startLabel}</span>
          <i aria-hidden="true" />
          <span>{TRIP.endLabel}</span>
        </div>
      </div>

      <button className="hero-scroll hr" style={{ '--d': '3s' } as CSSProperties} onClick={() => scrollToId('aventura')}>
        <span>Sigue bajando</span>
        <i aria-hidden="true" />
      </button>
    </section>
  )
}
