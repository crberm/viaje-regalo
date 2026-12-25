import { TRIP } from '../config'
import { useCountdown } from '../hooks/useCountdown'
import { Reveal } from '../hooks/useReveal'
import { Photo } from './Photo'

const pad = (n: number, l = 2) => String(n).padStart(l, '0')

/** Pantalla 8 — La cuenta atrás. */
export function CountdownSection() {
  const t = useCountdown(TRIP.countdownTarget)
  const units: [string, string][] = [
    [String(t.days), 'Días'],
    [pad(t.hours), 'Horas'],
    [pad(t.minutes), 'Minutos'],
    [pad(t.seconds), 'Segundos'],
  ]
  return (
    <section id="cuenta-atras" className="countdown">
      <div className="cd-bg">
        <Photo id="cuenta-atras" kind="lake" alt="Lago entre montañas" parallax />
      </div>
      <div className="cd-shade" aria-hidden="true" />
      <div className="wrap cd-inner">
        <Reveal as="p" className="label label-light">06 — LA CUENTA ATRÁS</Reveal>
        <Reveal as="h2" className="h-display cd-title" delay={60}>
          {t.done ? <>¡Ya estamos <em>de viaje</em>!</> : <>Cada vez queda menos para <em>nuestra aventura</em></>}
        </Reveal>
        <Reveal delay={120}>
          <div className="cd-grid" role="timer" aria-label="Cuenta atrás hasta el 5 de julio de 2027">
            {units.map(([n, l]) => (
              <div className="cd-unit" key={l}>
                <span className="cd-num">{n}</span>
                <span className="cd-label">{l}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal as="p" className="hand big cd-date" delay={180}>hasta el {TRIP.startPretty}</Reveal>
      </div>
    </section>
  )
}
