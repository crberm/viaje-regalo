import { useEffect, useState } from 'react'
import { mapsSearchUrl } from '../config'
import { DISHES, RESTAURANTS, RESTAURANT_IDEAS } from '../data/food'
import { Reveal } from '../hooks/useReveal'
import { load, save } from '../lib/storage'
import { ArrowRight, CheckIcon, SprigDoodle } from './Doodles'

/** Pantalla 7 — Dónde vamos a comer. */
export function FoodSection() {
  const [tried, setTried] = useState<Set<string>>(() => new Set(load<string[]>('platos', [])))
  const [openId, setOpenId] = useState<string | null>(null)
  useEffect(() => save('platos', [...tried]), [tried])

  const toggle = (id: string) =>
    setTried((p) => {
      const n = new Set(p)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  return (
    <section id="comer" className="sec food paper-dark">
      <div className="wrap">
        <Reveal as="p" className="label">04 — DÓNDE VAMOS A COMER</Reveal>
        <Reveal as="h2" className="h-display" delay={60}>
          Sabores <em>de aquí</em>
        </Reveal>
        <Reveal as="p" className="lead" delay={100}>
          Hemos guardado sidrerías, casas de comidas y queserías cerca de Avín, Cangas de Onís y Cabrales para elegir cada día.
        </Reveal>
        <Reveal className="budget" delay={140}>
          <span className="budget-n">40 €</span>
          <span>como máximo entre las dos, bebidas incluidas, por comida.</span>
        </Reveal>

        <div className="food-grid">
          <Reveal className="menu-card" variant="left">
            <SprigDoodle className="menu-sprig" width={26} />
            <p className="hand big">Lo que queremos probar</p>
            <ul className="menu-list">
              {DISHES.map((d) => {
                const on = tried.has(d.id)
                return (
                  <li key={d.id}>
                    <button className={`dish ${on ? 'is-on' : ''}`} onClick={() => toggle(d.id)} aria-pressed={on}>
                      <span className="dish-check"><CheckIcon width={15} /></span>
                      <span className="dish-text">
                        <span className="dish-name serif">{d.name}</span>
                        <span className="dish-note">{d.note}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <p className="menu-count">{tried.size} de {DISHES.length} probados</p>
          </Reveal>

          <Reveal className="tables" variant="right" delay={80}>
            <p className="hand big">Nuestras mesas</p>
            <p className="tables-sub">
              {RESTAURANTS.length
                ? 'Sitios elegidos para nosotras.'
                : 'Una primera selección para tener opciones a mano. Revisad horarios y menús antes de ir: pueden cambiar.'}
            </p>

            {RESTAURANTS.map((r) => (
              <article key={r.id} className={`rest ${openId === r.id ? 'is-open' : ''}`}>
                <button className="rest-head" onClick={() => setOpenId(openId === r.id ? null : r.id)} aria-expanded={openId === r.id}>
                  <span className="serif">{r.name}</span>
                  <span className="plus" aria-hidden="true" />
                </button>
                <div className="rest-body"><div>
                  <dl>
                    <dt>Ubicación</dt><dd>{r.location}</dd>
                    <dt>Tipo de comida</dt><dd>{r.cuisine}</dd>
                    <dt>Para dos</dt><dd>{r.priceForTwo}</dd>
                    <dt>Platos recomendados</dt><dd>{r.dishes.join(', ')}</dd>
                  </dl>
                  <a className="btn btn-ghost btn-sm" href={r.mapsUrl} target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>
                </div></div>
              </article>
            ))}

            {!RESTAURANTS.length &&
              RESTAURANT_IDEAS.map((r) => {
                const open = openId === r.id
                return (
                  <article key={r.id} className={`rest rest-idea ${open ? 'is-open' : ''}`}>
                    <button className="rest-head" onClick={() => setOpenId(open ? null : r.id)} aria-expanded={open}>
                      <span>
                        <span className="serif">{r.title}</span>
                        <small>Por descubrir</small>
                      </span>
                      <span className="plus" aria-hidden="true" />
                    </button>
                    <div className="rest-body"><div>
                      <p>{r.hint}</p>
                      <dl>
                        <dt>Ubicación</dt><dd>—</dd>
                        <dt>Para dos</dt><dd>—</dd>
                        <dt>Platos</dt><dd>—</dd>
                      </dl>
                      <a className="link-arrow" href={mapsSearchUrl(r.query)} target="_blank" rel="noopener noreferrer">
                        Buscar en Google Maps <ArrowRight width={14} />
                      </a>
                    </div></div>
                  </article>
                )
              })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
