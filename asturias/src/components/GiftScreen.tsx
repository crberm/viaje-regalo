import { useState } from 'react'
import { ArrowRight, FlowerDoodle, HeartDoodle, MountainDoodle, StarDoodle, SprigDoodle, WaveDoodle } from './Doodles'

interface Props {
  onOpened: () => void
}

/** Pantalla 1 — El regalo. Caja de papel kraft que se abre antes de pasar a las pistas. */
export function GiftScreen({ onOpened }: Props) {
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    window.setTimeout(onOpened, 2300)
  }

  return (
    <main className={`screen gift ${opening ? 'is-opening' : ''}`}>
      <FlowerDoodle className="dd dd-flower" />
      <MountainDoodle className="dd dd-mountain" />
      <WaveDoodle className="dd dd-wave" />
      <SprigDoodle className="dd dd-sprig" />
      <StarDoodle className="dd dd-star1" />
      <StarDoodle className="dd dd-star2" />
      <HeartDoodle className="dd dd-heart" />

      <div className="gift-inner">
        <p className="eyebrow gift-fade" style={{ animationDelay: '.1s' }}>Para ti · Navidad 2026</p>

        <div className="gift-box-wrap gift-fade" style={{ animationDelay: '.25s' }}>
          <svg className="gift-box" viewBox="0 0 320 300" role="img" aria-label="Una caja de regalo envuelta en papel kraft con un lazo verde">
            <ellipse cx="160" cy="268" rx="118" ry="11" fill="#263D32" opacity=".12" />

            {/* rayos y destellos al abrir */}
            <g className="rays" stroke="#C5A982" strokeWidth="3" strokeLinecap="round">
              {[-62, -42, -21, 0, 21, 42, 62].map((a) => (
                <line key={a} x1="160" y1="116" x2={160 + Math.sin((a * Math.PI) / 180) * 120} y2={116 - Math.cos((a * Math.PI) / 180) * 120} />
              ))}
            </g>

            {/* mapa que asoma */}
            <g className="peek">
              <rect x="108" y="96" width="104" height="70" rx="3" fill="#F5F0E7" stroke="#263D32" strokeWidth="1.6" />
              <path d="M126 150c10-22 22 4 34-12s22-6 30-26" fill="none" stroke="#536B78" strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" />
              <path d="m186 106 8 8m0-8-8 8" stroke="#B0674F" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            {/* cuerpo */}
            <rect x="60" y="134" width="200" height="130" rx="5" fill="#C5A982" />
            <rect x="214" y="134" width="46" height="130" rx="5" fill="#263D32" opacity=".08" />
            <rect x="148" y="134" width="24" height="130" fill="#263D32" />
            <g stroke="#263D32" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity=".55">
              <path d="M82 170c4-6 8-6 12 0M76 232l6-5 5 5M96 206l4 4m0-4-4 4" />
              <path d="M205 168l5 6m0-6-5 6M226 214c3-6 7-6 10 0M190 236l4-4 4 4" />
              <path d="M230 183c-3-5 4-8 6-3 2-5 9-2 6 3l-6 6Z" />
            </g>

            {/* etiqueta */}
            <g className="tag">
              <path d="M172 232c18 6 30 4 44-8" fill="none" stroke="#263D32" strokeWidth="1.4" />
              <g transform="rotate(10 224 236)">
                <path d="M200 222h44a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4h-44a4 4 0 0 1-4-4v-28a4 4 0 0 1 4-4Z" fill="#F5F0E7" />
                <circle cx="204" cy="230" r="2.4" fill="#C5A982" />
                <text x="222" y="248" textAnchor="middle" fontFamily="Caveat Variable, cursive" fontSize="21" fill="#263D32">para ti</text>
              </g>
            </g>

            {/* tapa */}
            <g className="lid">
              <rect x="48" y="102" width="224" height="40" rx="5" fill="#B39467" />
              <rect x="48" y="132" width="224" height="10" rx="3" fill="#263D32" opacity=".12" />
              <rect x="148" y="102" width="24" height="40" fill="#263D32" />
              <g className="bow">
                <path d="M160 102C132 70 98 74 104 96c5 17 36 10 56 6Z" fill="none" stroke="#263D32" strokeWidth="9" strokeLinejoin="round" />
                <path d="M160 102c28-32 62-28 56-6-5 17-36 10-56 6Z" fill="none" stroke="#263D32" strokeWidth="9" strokeLinejoin="round" />
                <path d="M160 104c-10 14-26 22-38 26M160 104c10 14 26 22 38 26" stroke="#263D32" strokeWidth="8" strokeLinecap="round" fill="none" />
                <circle cx="160" cy="101" r="10" fill="#263D32" />
              </g>
            </g>
          </svg>
        </div>

        <div className="gift-copy">
          <p className="gift-fade serif-italic" style={{ animationDelay: '.7s' }}>Este año quería regalarte algo diferente...</p>
          <p className="gift-fade" style={{ animationDelay: '1.3s' }}>Algo que no se pueda guardar en un cajón, ni colocar en una estantería.</p>
          <p className="gift-fade hand big" style={{ animationDelay: '1.9s' }}>Algo que podamos recordar siempre.</p>
        </div>

        <button className="btn btn-primary gift-fade gift-btn" style={{ animationDelay: '2.5s' }} onClick={open} disabled={opening}>
          <span>Abrir mi regalo</span>
          <ArrowRight className="btn-arrow" width={18} />
        </button>
      </div>
    </main>
  )
}
