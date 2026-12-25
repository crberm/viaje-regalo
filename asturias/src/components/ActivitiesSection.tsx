import { Reveal } from '../hooks/useReveal'
import { Photo } from './Photo'
import { ArrowRight } from './Doodles'

const ACTIVITIES = [
  {
    id: 'descenso-sella', title: 'Descenso del Sella en canoa', tag: 'La aventura que no puede faltar',
    text: 'Remar juntas por el río, parar en alguna orilla, bañarnos y disfrutar del paisaje a nuestro ritmo. Hay recorridos de distinta longitud y varias empresas en Arriondas.',
    url: 'https://www.loscauces.com/descenso-del-sella/', action: 'Ver información del descenso',
  },
  {
    id: 'barranquismo', title: 'Barranquismo', tag: 'Agua y adrenalina',
    text: 'Descender por un río entre pozas, pequeñas cascadas y paredes de roca, con guía y material. Hay opciones de distintos niveles; conviene consultar cuál encaja con nosotras.',
    url: 'https://www.aipolaventura.com/', action: 'Consultar actividades',
  },
  {
    id: 'espeleologia', title: 'Explorar una cueva', tag: 'Una experiencia diferente',
    text: 'Adentrarnos en el paisaje subterráneo de los Picos de Europa con una actividad guiada. Una buena alternativa si nos apetece cambiar de plan.',
    url: 'https://www.aipolaventura.com/', action: 'Ver opciones de espeleología',
  },
  {
    id: 'parque-aventura', title: 'Parque de aventura entre árboles', tag: 'Un plan divertido',
    text: 'Pasarelas, puentes y tirolinas entre los árboles. Ideal para añadir un poco de diversión a un día distinto.',
    url: 'https://www.loscauces.com/', action: 'Ver parque y actividades',
  },
]

export function ActivitiesSection() {
  return (
    <section id="actividades" className="sec activities paper">
      <div className="wrap">
        <Reveal as="p" className="label">04 — PLANES PARA VIVIR ASTURIAS</Reveal>
        <Reveal as="h2" className="h-display" delay={60}>No todo va a ser <em>mirar paisajes</em></Reveal>
        <Reveal as="p" className="lead" delay={100}>
          También queremos hacer cosas, probar experiencias nuevas y volver con alguna anécdota que contar.
        </Reveal>
        <div className="activity-grid">
          {ACTIVITIES.map((a, i) => (
            <Reveal key={a.id} className="activity-card" delay={i * 70} variant={i % 2 ? 'right' : 'left'}>
              <div className="activity-photo">
                <Photo id={a.id} kind={i === 0 ? 'sea' : i === 1 ? 'waterfall' : i === 2 ? 'gorge' : 'mountain'} alt={a.title} />
              </div>
              <div className="activity-copy">
                <p className="activity-tag">{a.tag}</p>
                <h3 className="serif">{a.title}</h3>
                <p>{a.text}</p>
                <a href={a.url} target="_blank" rel="noopener noreferrer">{a.action} <ArrowRight width={14} /></a>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="fine activity-note">Las empresas y sus tarifas pueden cambiar. Son ideas para investigar; antes de reservar comprobaremos precios, requisitos y disponibilidad para el 5–12 de julio de 2027.</p>
      </div>
    </section>
  )
}
