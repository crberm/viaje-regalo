import { scrollToId } from '../state/PlacesContext'

const LINKS = [
  { id: 'inicio', label: 'Destino' },
  { id: 'aventura', label: 'Qué veremos' },
  { id: 'refugio', label: 'Alojamiento' },
  { id: 'mapa', label: 'Mapa' },
  { id: 'actividades', label: 'Actividades' },
  { id: 'comer', label: 'Dónde comer' },
  { id: 'cuenta-atras', label: 'Cuenta atrás' },
  { id: 'final', label: 'Final' },
]

/** Navegación visible y directa: evita el menú superpuesto que no respondía bien en móvil. */
export function SiteNav() {
  return (
    <header className="nav nav-simple">
      <button className="nav-brand" onClick={() => scrollToId('inicio')}>Nuestra aventura</button>
      <nav className="nav-links" aria-label="Secciones del viaje">
        {LINKS.map((link) => (
          <button key={link.id} onClick={() => scrollToId(link.id)}>{link.label}</button>
        ))}
      </nav>
    </header>
  )
}
