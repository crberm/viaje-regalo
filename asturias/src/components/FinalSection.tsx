import { Reveal } from '../hooks/useReveal'
import { Photo } from './Photo'

interface Props {
  onRestart: () => void
}

/** Pantalla final — Lo mejor del viaje. */
export function FinalSection({ onRestart }: Props) {
  return (
    <section id="final" className="final">
      <div className="wrap final-wrap">
        <Reveal className="final-arch" variant="scale">
          <Photo id="final" kind="rural" alt="Atardecer entre montañas y prados" />
        </Reveal>
        <div className="final-text">
          <Reveal as="p" className="label label-light">— LO MEJOR DEL VIAJE</Reveal>
          <Reveal as="h2" className="h-display final-title" delay={80}>
            Podríamos ir a mil sitios <em>diferentes...</em>
          </Reveal>
          <Reveal as="p" className="final-big serif-italic" delay={160}>
            Pero lo que más ilusión me hace es vivir esta aventura contigo.
          </Reveal>
          <Reveal as="p" className="final-small" delay={240}>
            Por los lugares que descubriremos, las risas, los planes improvisados y todos los recuerdos que nos esperan.
          </Reveal>
          <Reveal as="p" className="signature hand" delay={320}>
            Con mucho amor
            <svg viewBox="0 0 40 36" width="30" aria-hidden="true">
              <path d="M20 33C8 24 3 17 4 11c1-6 9-8 13-3l3 4 3-4c4-5 12-3 13 3 1 6-4 13-16 22Z" fill="#B0674F" />
            </svg>
          </Reveal>
        </div>
      </div>
      <footer className="foot">
        <p>Nuestra aventura · Asturias · Julio 2027</p>
        <a href="/creditos-fotografias.html" target="_blank" rel="noopener noreferrer">Créditos de fotografías</a>
        <button className="link-btn light" onClick={onRestart}>Volver a empezar</button>
      </footer>
    </section>
  )
}
