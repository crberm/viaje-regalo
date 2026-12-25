import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import {
  DEFAULT_ACCOMMODATION, formatDay, mapsSearchUrl, nightsBetween, numberWord,
} from '../config'
import type { Accommodation } from '../config'
import { Reveal } from '../hooks/useReveal'
import { load, remove, save } from '../lib/storage'
import { CalendarDoodle, HouseDoodle, MoonDoodle, PencilDoodle, PinDoodle, ArrowRight } from './Doodles'
import { Photo } from './Photo'
import { Polaroid } from './Polaroid'

const KEY = 'alojamiento'

/** Pantalla 5 — Nuestro refugio. Los datos se pueden editar desde la propia web. */
export function RefugeSection() {
  const [data, setData] = useState<Accommodation>(() => {
    const stored = load<Partial<Accommodation>>(KEY, {})
    // Migra automáticamente los datos del alojamiento anterior guardados en este navegador.
    if (stored.name?.includes('Falares') || stored.checkOut === '2027-07-14') return { ...DEFAULT_ACCOMMODATION }
    return { ...DEFAULT_ACCOMMODATION, ...stored }
  })
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState<Accommodation>(data)

  useEffect(() => {
    if (!editing) setDraft(data)
  }, [editing, data])

  const nights = nightsBetween(data.checkIn, data.checkOut)
  const nightsText = nights === 1 ? 'una noche' : `${numberWord(nights)} noches`

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const clean: Accommodation = {
      name: draft.name.trim() || DEFAULT_ACCOMMODATION.name,
      badge: draft.badge.trim(),
      location: draft.location.trim() || DEFAULT_ACCOMMODATION.location,
      checkIn: draft.checkIn || DEFAULT_ACCOMMODATION.checkIn,
      checkOut: draft.checkOut || DEFAULT_ACCOMMODATION.checkOut,
    }
    setData(clean)
    save(KEY, clean)
    setEditing(false)
  }

  const reset = () => {
    remove(KEY)
    setData(DEFAULT_ACCOMMODATION)
    setEditing(false)
  }

  const field = (k: keyof Accommodation) => ({
    value: draft[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setDraft({ ...draft, [k]: e.target.value }),
  })

  return (
    <section id="refugio" className="refuge">
      <div className="refuge-photo">
        <Photo id="refugio" kind="rural" alt="Paisaje rural entre montañas en Asturias" parallax />
        <span className="illus-tag">Nuestro alojamiento en Avín</span>
      </div>

      <div className="wrap refuge-wrap">
        <div className="refuge-card">
          <Reveal as="p" className="label">02 — NUESTRO REFUGIO</Reveal>
          <Reveal as="h2" className="h-display refuge-title" delay={60}>
            Un lugar al que <em>volver</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={100}>
            Durante {nightsText} tendremos nuestro pequeño refugio entre montañas. Un lugar al que volver después de cada aventura.
          </Reveal>

          {!editing ? (
            <Reveal className="refuge-info" delay={140}>
              <article className="info-card info-main">
                <HouseDoodle width={34} />
                <div>
                  <p className="info-k">Alojamiento</p>
                  <h3 className="info-v serif">{data.name}</h3>
                  {data.badge && <span className="chip">{data.badge}</span>}
                </div>
              </article>
              <article className="info-card">
                <PinDoodle width={26} />
                <div>
                  <p className="info-k">Dónde</p>
                  <p className="info-v">{data.location}</p>
                </div>
              </article>
              <article className="info-card">
                <CalendarDoodle width={32} />
                <div>
                  <p className="info-k">Fechas</p>
                  <p className="info-v">
                    {formatDay(data.checkIn, { day: 'numeric', month: 'long' })} → {formatDay(data.checkOut)}
                  </p>
                </div>
              </article>
              <article className="info-card">
                <MoonDoodle width={30} />
                <div>
                  <p className="info-k">Noches</p>
                  <p className="info-v">{nights}</p>
                </div>
              </article>
            </Reveal>
          ) : (
            <form className="refuge-form" onSubmit={submit}>
              <label>Alojamiento<input type="text" required {...field('name')} /></label>
              <label>Etiqueta (opcional)<input type="text" {...field('badge')} /></label>
              <label>Ubicación<input type="text" required {...field('location')} /></label>
              <div className="form-row">
                <label>Llegada<input type="date" required {...field('checkIn')} /></label>
                <label>Salida<input type="date" required {...field('checkOut')} /></label>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-sm">Guardar</button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}>Cancelar</button>
                <button type="button" className="link-btn" onClick={reset}>Volver a los datos originales</button>
              </div>
            </form>
          )}

          <div className="refuge-actions">
            <a className="btn btn-primary" href={mapsSearchUrl(`${data.name}, ${data.location}`)} target="_blank" rel="noopener noreferrer">
              <span>Ver en Google Maps</span>
              <ArrowRight className="btn-arrow" width={18} />
            </a>
            <a className="btn btn-ghost btn-sm" href="https://www.booking.com/hotel/es/apartamentos-fuente-la-pipa.es.html" target="_blank" rel="noopener noreferrer">Ver alojamiento</a>
            {!editing && (
              <button className="btn btn-ghost btn-sm" onClick={() => setEditing(true)}>
                <PencilDoodle width={16} /> Editar datos
              </button>
            )}
          </div>
          <p className="fine">Los datos editados se guardan solo en este dispositivo.</p>
        </div>

        <Reveal className="refuge-polaroid" variant="scale" delay={80}>
          <Polaroid id="refugio-detalle" kind="path" alt="Camino entre prados" tilt={4} ratio="1 / 1" caption="volver aquí cada tarde" />
        </Reveal>
      </div>
    </section>
  )
}
