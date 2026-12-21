import { useEffect, useState } from 'react'
import { scrollToId } from '../state/PlacesContext'
import { CloseIcon } from './Doodles'

const LINKS = [
  { id: 'inicio', n: '00', label: 'Nuestro destino' },
  { id: 'aventura', n: '01', label: 'Nuestra aventura' },
  { id: 'refugio', n: '02', label: 'Nuestro refugio' },
  { id: 'mapa', n: '03', label: 'Nuestro mapa' },
  { id: 'comer', n: '04', label: 'Dónde comer' },
  { id: 'cuenta-atras', n: '05', label: 'La cuenta atrás' },
  { id: 'final', n: '06', label: 'Lo mejor del viaje' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(true)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('inicio')
      setDark((hero?.getBoundingClientRect().bottom ?? 0) > 70)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    window.setTimeout(() => scrollToId(id), 60)
  }

  return (
    <>
      <header className={`nav ${dark ? 'on-dark' : ''}`}>
        <button className="nav-brand" onClick={() => go('inicio')}>Nuestra aventura</button>
        <button className="nav-menu" onClick={() => setOpen(true)} aria-label="Abrir menú" aria-expanded={open}>
          <span>Menú</span>
          <i /><i />
        </button>
      </header>
      <div className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <button className="menu-close" onClick={() => setOpen(false)} aria-label="Cerrar menú" tabIndex={open ? 0 : -1}>
          <CloseIcon width={26} />
        </button>
        <nav>
          <p className="hand big menu-hand">Nuestro diario</p>
          <ul>
            {LINKS.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} tabIndex={open ? 0 : -1}>
                  <small>{l.n}</small>
                  <span>{l.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
