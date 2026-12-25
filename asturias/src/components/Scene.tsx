import { useMemo } from 'react'
import type { ReactNode } from 'react'

/**
 * Ilustraciones de paisaje generadas en SVG con la paleta de la web.
 * Se usan como imagen de respaldo cuando todavía no hay una fotografía para ese hueco
 * (ver src/assets/photos/LEEME.md). Nunca pretenden pasar por fotografías reales.
 */
export type SceneKind =
  | 'coast' | 'sea' | 'mountain' | 'path' | 'beach' | 'waterfall' | 'village'
  | 'lake' | 'rural' | 'gorge' | 'cliffs' | 'sanctuary' | 'blowhole'

const C = {
  forest: '#263D32',
  sage: '#788C78',
  cream: '#F5F0E7',
  paper: '#E9E4D8',
  sand: '#C5A982',
  ocean: '#536B78',
}

const W = 1200
const H = 800

function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

type Rng = () => number
function rng(seed: number): Rng {
  let s = seed || 1
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

/** Colinas suaves hasta el borde inferior. */
function hills(r: Rng, y: number, amp: number, n = 6): string {
  const pts: [number, number][] = Array.from({ length: n + 1 }, (_, i) => [(i * W) / n, y + (r() - 0.5) * 2 * amp])
  let d = `M0 ${H} L${pts[0][0]} ${pts[0][1].toFixed(1)}`
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1]
    const [x, yy] = pts[i]
    d += ` Q${px.toFixed(1)} ${py.toFixed(1)} ${((px + x) / 2).toFixed(1)} ${((py + yy) / 2).toFixed(1)}`
  }
  const last = pts[pts.length - 1]
  return `${d} L${last[0]} ${last[1].toFixed(1)} L${W} ${H} Z`
}

/** Cumbres dentadas tipo Picos de Europa. */
function peaks(r: Rng, y: number, amp: number, n = 9): string {
  let d = `M0 ${H} L0 ${y}`
  const step = W / n
  for (let i = 0; i < n; i++) {
    const x0 = i * step
    const xm = x0 + step * (0.3 + r() * 0.4)
    const xe = x0 + step
    d += ` L${xm.toFixed(1)} ${(y - amp * (0.45 + r() * 0.55)).toFixed(1)} L${xe.toFixed(1)} ${(y + r() * amp * 0.25).toFixed(1)}`
  }
  return `${d} L${W} ${H} Z`
}

function Pines({ r, count, y0, y1, x0 = 0, x1 = W, scale = 1, fill = C.forest, opacity = 1 }: {
  r: Rng; count: number; y0: number; y1: number; x0?: number; x1?: number; scale?: number; fill?: string; opacity?: number
}) {
  const items = Array.from({ length: count }, () => {
    const x = x0 + r() * (x1 - x0)
    const y = y0 + r() * (y1 - y0)
    const h = (60 + r() * 60) * scale * (0.7 + (y - y0) / Math.max(1, y1 - y0) * 0.6)
    const w = h * 0.28
    return `M${x.toFixed(1)} ${(y - h).toFixed(1)} L${(x + w).toFixed(1)} ${y.toFixed(1)} L${(x - w).toFixed(1)} ${y.toFixed(1)} Z`
  })
  return <path d={items.join(' ')} fill={fill} opacity={opacity} />
}

function Waves({ r, y0, y1, count, x0 = 0, x1 = W, opacity = 0.5 }: {
  r: Rng; y0: number; y1: number; count: number; x0?: number; x1?: number; opacity?: number
}) {
  const paths = Array.from({ length: count }, () => {
    const x = x0 + r() * (x1 - x0 - 120)
    const y = y0 + r() * (y1 - y0)
    return `M${x.toFixed(0)} ${y.toFixed(0)} q15 -7 30 0 t30 0 t30 0 t30 0`
  })
  return <path d={paths.join(' ')} stroke={C.cream} strokeWidth={2.2} strokeLinecap="round" fill="none" opacity={opacity} />
}

function Birds({ r, n = 3, y = 220 }: { r: Rng; n?: number; y?: number }) {
  const d = Array.from({ length: n }, () => {
    const x = 120 + r() * 900
    const yy = y + r() * 90
    return `M${x.toFixed(0)} ${yy.toFixed(0)} q9 -9 18 0 q9 -9 18 0`
  }).join(' ')
  return <path d={d} stroke={C.forest} strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={0.5} />
}

function Sky({ sunX = 820, sunY = 250, sunR = 70 }: { sunX?: number; sunY?: number; sunR?: number }) {
  return (
    <>
      <rect width={W} height={H} fill={C.cream} />
      <rect width={W} height={H * 0.55} fill={C.paper} opacity={0.55} />
      <circle cx={sunX} cy={sunY} r={sunR * 2} fill={C.sand} opacity={0.16} />
      <circle cx={sunX} cy={sunY} r={sunR} fill={C.sand} opacity={0.55} />
    </>
  )
}

function Flowers({ r, count, y0, y1 }: { r: Rng; count: number; y0: number; y1: number }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <circle key={i} cx={r() * W} cy={y0 + r() * (y1 - y0)} r={2 + r() * 3.5} fill={i % 3 === 0 ? C.sand : C.cream} opacity={0.85} />
      ))}
    </g>
  )
}

function build(kind: SceneKind, r: Rng): ReactNode {
  switch (kind) {
    case 'coast': {
      return (
        <>
          <Sky sunX={760 + r() * 140} sunY={230} sunR={64} />
          <path d={peaks(r, 440, 170, 10)} fill={C.ocean} opacity={0.32} />
          <path d={peaks(r, 480, 120, 8)} fill={C.ocean} opacity={0.5} />
          <path d={hills(r, 530, 40, 6)} fill={C.sage} />
          <rect y={590} width={W} height={210} fill={C.ocean} />
          <rect y={590} width={W} height={26} fill={C.cream} opacity={0.18} />
          <Waves r={r} y0={625} y1={780} count={16} x0={300} />
          <path d="M0 800 L0 575 C170 525 400 560 560 650 C650 700 690 760 720 800 Z" fill={C.forest} />
          <path d="M0 575 C170 525 400 560 560 650" stroke={C.sage} strokeWidth={10} fill="none" opacity={0.7} />
          <path d="M470 640 C560 690 640 740 700 800" stroke={C.cream} strokeWidth={5} fill="none" opacity={0.55} strokeDasharray="2 14" strokeLinecap="round" />
          <Pines r={r} count={22} y0={620} y1={790} x0={0} x1={520} scale={1.15} fill="#1d3026" />
          <Birds r={r} />
        </>
      )
    }
    case 'sea': {
      return (
        <>
          <Sky sunX={600 + (r() - 0.5) * 200} sunY={390} sunR={82} />
          <path d="M0 440 Q220 380 400 440 Z" fill={C.sage} opacity={0.8} />
          <rect y={440} width={W} height={360} fill={C.ocean} />
          <rect y={440} width={W} height={70} fill={C.cream} opacity={0.18} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={600 - 150 + i * 22} y={462 + i * 24} width={300 - i * 44} height={5} rx={2.5} fill={C.sand} opacity={0.6 - i * 0.08} />
          ))}
          <Waves r={r} y0={520} y1={780} count={22} />
          <Birds r={r} n={4} y={200} />
        </>
      )
    }
    case 'mountain': {
      return (
        <>
          <Sky sunX={300 + r() * 500} sunY={210} sunR={54} />
          <path d={peaks(r, 360, 180, 8)} fill={C.ocean} opacity={0.3} />
          <path d={peaks(r, 450, 150, 9)} fill={C.ocean} opacity={0.55} />
          <path d={hills(r, 540, 45, 5)} fill={C.sage} />
          <path d={hills(r, 640, 50, 5)} fill={C.forest} />
          <Pines r={r} count={26} y0={640} y1={790} scale={1.3} fill="#1d3026" />
          <Flowers r={r} count={26} y0={700} y1={790} />
          <Birds r={r} n={2} />
        </>
      )
    }
    case 'path': {
      return (
        <>
          <Sky sunX={880} sunY={260} sunR={60} />
          <path d={hills(r, 400, 40, 5)} fill={C.ocean} opacity={0.35} />
          <path d={hills(r, 470, 45, 6)} fill={C.sage} />
          <path d={hills(r, 560, 50, 6)} fill={C.forest} opacity={0.92} />
          <path d="M520 800 C720 700 440 630 640 550 C750 505 640 470 700 440 L714 443 C664 480 780 520 670 570 C520 636 790 710 650 800 Z" fill={C.sand} />
          <Pines r={r} count={14} y0={560} y1={700} x0={60} x1={480} scale={0.9} fill="#1d3026" />
          <Pines r={r} count={10} y0={600} y1={740} x0={760} x1={1160} scale={1.1} fill="#1d3026" />
          <Flowers r={r} count={34} y0={650} y1={790} />
        </>
      )
    }
    case 'beach': {
      return (
        <>
          <Sky sunX={760 + r() * 120} sunY={240} sunR={58} />
          <rect y={350} width={W} height={450} fill={C.ocean} />
          <rect y={350} width={W} height={30} fill={C.cream} opacity={0.18} />
          <Waves r={r} y0={400} y1={600} count={16} x0={160} x1={1040} />
          <path d="M0 800 L0 640 Q600 470 1200 650 L1200 800 Z" fill={C.cream} opacity={0.5} />
          <path d="M0 800 L0 670 Q600 520 1200 680 L1200 800 Z" fill={C.sand} opacity={0.75} />
          <path d="M0 640 Q600 470 1200 650" stroke={C.cream} strokeWidth={6} fill="none" opacity={0.75} />
          <path d="M0 800 L0 260 Q150 300 210 470 Q250 600 340 800 Z" fill={C.forest} />
          <path d="M1200 800 L1200 330 Q1060 350 1000 500 Q960 640 880 800 Z" fill={C.forest} />
          <path d="M0 260 Q150 300 210 470" stroke={C.sage} strokeWidth={12} fill="none" opacity={0.8} />
          <path d="M1200 330 Q1060 350 1000 500" stroke={C.sage} strokeWidth={12} fill="none" opacity={0.8} />
          <ellipse cx={470} cy={560} rx={34} ry={20} fill={C.forest} opacity={0.8} />
          <ellipse cx={520} cy={575} rx={20} ry={12} fill={C.forest} opacity={0.7} />
          <Birds r={r} n={3} y={170} />
        </>
      )
    }
    case 'waterfall': {
      return (
        <>
          <rect width={W} height={H} fill={C.paper} />
          <path d={hills(r, 260, 50, 5)} fill={C.sage} opacity={0.65} />
          <path d={hills(r, 340, 60, 6)} fill={C.sage} />
          <Pines r={r} count={34} y0={300} y1={560} scale={1.4} fill={C.forest} opacity={0.9} />
          <path d="M470 220 L760 190 L820 560 L420 560 Z" fill={C.forest} />
          <path d="M470 220 L760 190 L780 270 L450 300 Z" fill={C.sage} opacity={0.8} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${580 + i * 28} 215 C${575 + i * 28} 330 ${590 + i * 28} 430 ${580 + i * 26} 575`} stroke={C.cream} strokeWidth={14 - i * 2.4} strokeLinecap="round" fill="none" opacity={0.85 - i * 0.12} />
          ))}
          <ellipse cx={620} cy={620} rx={400} ry={110} fill={C.ocean} />
          <ellipse cx={620} cy={620} rx={400} ry={110} fill={C.cream} opacity={0.12} />
          <ellipse cx={620} cy={585} rx={100} ry={22} fill={C.cream} opacity={0.5} />
          <Waves r={r} y0={600} y1={690} count={8} x0={320} x1={880} opacity={0.4} />
          <path d={hills(r, 700, 25, 5)} fill={C.forest} />
          <ellipse cx={160} cy={640} rx={90} ry={50} fill={C.forest} opacity={0.9} />
          <ellipse cx={1050} cy={660} rx={110} ry={56} fill={C.sage} />
          <ellipse cx={980} cy={690} rx={70} ry={34} fill={C.forest} />
        </>
      )
    }
    case 'village': {
      const houses = Array.from({ length: 9 }, (_, i) => {
        const w = 80 + r() * 50
        const h = 60 + r() * 55
        const x = 70 + i * 120 + (r() - 0.5) * 20
        const y = 600 - Math.sin(i * 0.7) * 30 + (r() - 0.5) * 14
        const body = [C.cream, C.paper, C.sand][i % 3]
        const roof = [C.forest, C.ocean, '#3c4d44'][(i + 1) % 3]
        return { w, h, x, y, body, roof, tower: i === 3 }
      })
      return (
        <>
          <Sky sunX={300} sunY={240} sunR={52} />
          <path d={peaks(r, 400, 130, 9)} fill={C.ocean} opacity={0.3} />
          <path d={hills(r, 470, 40, 6)} fill={C.sage} opacity={0.85} />
          <path d={hills(r, 560, 25, 5)} fill={C.sage} />
          {houses.map((h, i) => (
            <g key={i}>
              <rect x={h.x} y={h.y - h.h} width={h.w} height={h.h} fill={h.body} />
              <path d={`M${h.x - 8} ${h.y - h.h} L${h.x + h.w / 2} ${h.y - h.h - 42} L${h.x + h.w + 8} ${h.y - h.h} Z`} fill={h.roof} />
              <rect x={h.x + 14} y={h.y - h.h + 18} width={14} height={20} fill={C.forest} opacity={0.55} />
              <rect x={h.x + h.w - 28} y={h.y - h.h + 18} width={14} height={20} fill={C.forest} opacity={0.55} />
              <rect x={h.x + h.w / 2 - 9} y={h.y - 30} width={18} height={30} fill={C.forest} opacity={0.5} />
              {h.tower && (
                <>
                  <rect x={h.x + h.w + 10} y={h.y - 190} width={36} height={190} fill={C.paper} />
                  <path d={`M${h.x + h.w + 4} ${h.y - 190} L${h.x + h.w + 28} ${h.y - 250} L${h.x + h.w + 52} ${h.y - 190} Z`} fill={C.forest} />
                  <rect x={h.x + h.w + 22} y={h.y - 170} width={12} height={26} rx={6} fill={C.forest} opacity={0.6} />
                </>
              )}
            </g>
          ))}
          <path d={hills(r, 650, 30, 6)} fill={C.forest} />
          <Pines r={r} count={14} y0={660} y1={790} scale={1.2} fill="#1d3026" />
          <Flowers r={r} count={20} y0={700} y1={790} />
        </>
      )
    }
    case 'lake': {
      return (
        <>
          <Sky sunX={600} sunY={210} sunR={48} />
          <path d={peaks(r, 450, 220, 7)} fill={C.ocean} opacity={0.55} />
          <path d={hills(r, 470, 20, 6)} fill={C.sage} opacity={0.8} />
          <rect y={470} width={W} height={330} fill={C.ocean} opacity={0.85} />
          <g transform="translate(0 940) scale(1 -1)" opacity={0.22}>
            <path d={peaks(rng(hash('mirror')), 470, 160, 7)} fill={C.forest} />
          </g>
          <rect y={470} width={W} height={330} fill={C.cream} opacity={0.1} />
          <Waves r={r} y0={520} y1={650} count={10} opacity={0.35} />
          <path d={hills(r, 690, 28, 6)} fill={C.sage} />
          <path d={hills(r, 740, 20, 5)} fill={C.forest} />
          <Flowers r={r} count={22} y0={715} y1={790} />
        </>
      )
    }
    case 'rural': {
      return (
        <>
          <Sky sunX={940} sunY={220} sunR={56} />
          <path d={peaks(r, 380, 130, 9)} fill={C.ocean} opacity={0.3} />
          <path d={hills(r, 450, 45, 6)} fill={C.sage} opacity={0.9} />
          <path d={hills(r, 560, 40, 5)} fill={C.sage} />
          <Pines r={r} count={20} y0={520} y1={600} x0={700} x1={1180} scale={1} fill={C.forest} opacity={0.9} />
          {/* casa de piedra */}
          <g>
            <rect x={230} y={470} width={230} height={140} fill={C.paper} />
            <path d="M210 472 L345 392 L480 472 Z" fill={C.forest} />
            <rect x={265} y={520} width={34} height={44} fill={C.forest} opacity={0.6} />
            <rect x={385} y={520} width={34} height={44} fill={C.forest} opacity={0.6} />
            <rect x={326} y={540} width={38} height={70} fill={C.sand} />
          </g>
          {/* hórreo asturiano */}
          <g>
            <path d="M600 500 L690 438 L780 500 Z" fill={C.ocean} />
            <rect x={612} y={500} width={156} height={62} fill={C.sand} opacity={0.9} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1={630 + i * 26} y1={504} x2={630 + i * 26} y2={558} stroke={C.forest} strokeWidth={2} opacity={0.4} />
            ))}
            {[620, 700, 756].map((x) => (
              <rect key={x} x={x} y={562} width={8} height={48} fill={C.forest} />
            ))}
            <rect x={604} y={558} width={168} height={8} fill={C.forest} />
          </g>
          <path d={hills(r, 640, 35, 6)} fill={C.forest} opacity={0.95} />
          <path d="M0 740 L1200 725" stroke={C.cream} strokeWidth={3} strokeDasharray="1 16" strokeLinecap="round" opacity={0.7} />
          <Flowers r={r} count={34} y0={680} y1={790} />
        </>
      )
    }
    case 'gorge': {
      return (
        <>
          <rect width={W} height={H} fill={C.cream} />
          <rect width={W} height={300} fill={C.paper} />
          <path d={peaks(r, 330, 110, 6)} fill={C.ocean} opacity={0.3} />
          <path d="M0 0 L520 0 L470 180 L560 330 L500 520 L590 800 L0 800 Z" fill={C.ocean} opacity={0.88} />
          <path d="M1200 0 L700 0 L760 160 L690 330 L760 520 L690 800 L1200 800 Z" fill={C.forest} />
          <path d="M0 0 L520 0 L470 180 L560 330" stroke={C.cream} strokeWidth={3} fill="none" opacity={0.25} />
          <path d="M120 800 L120 450 L260 400 L330 800 Z" fill={C.forest} opacity={0.45} />
          <path d="M590 800 L640 600 C650 560 670 540 680 520 L690 800 Z" fill={C.ocean} />
          <path d="M600 800 C610 700 650 650 640 560" stroke={C.cream} strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" />
          <Pines r={r} count={14} y0={420} y1={760} x0={880} x1={1180} scale={1.5} fill="#1d3026" />
          <Pines r={r} count={8} y0={520} y1={780} x0={0} x1={260} scale={1.4} fill={C.forest} opacity={0.85} />
          <Birds r={r} n={2} y={120} />
        </>
      )
    }
    case 'cliffs': {
      return (
        <>
          <Sky sunX={940} sunY={220} sunR={50} />
          <rect y={430} width={W} height={370} fill={C.ocean} />
          <Waves r={r} y0={470} y1={780} count={20} x0={300} />
          <path d="M0 800 L0 380 Q220 350 420 400 Q470 470 520 560 Q540 680 600 800 Z" fill={C.sand} opacity={0.9} />
          <path d="M0 380 Q220 350 420 400 Q440 430 450 470 Q250 420 0 450 Z" fill={C.sage} />
          <path d="M0 520 Q250 500 480 560 M0 620 Q260 600 520 660" stroke={C.forest} strokeWidth={3} fill="none" opacity={0.25} />
          <path d="M640 800 Q700 700 760 640 Q840 590 920 640 Q1010 700 1060 800 Z" fill={C.forest} />
          <path d="M760 640 Q840 590 920 640" stroke={C.sage} strokeWidth={8} fill="none" />
          <path d="M520 785 q22 -14 44 0 t44 0 t44 0 t44 0 t44 0 t44 0" stroke={C.cream} strokeWidth={4} fill="none" opacity={0.8} strokeLinecap="round" />
          <path d="M1060 560 Q1200 520 1200 420 L1200 800 L1100 800 Z" fill={C.ocean} opacity={0.0} />
          <Birds r={r} n={4} y={200} />
        </>
      )
    }
    case 'sanctuary': {
      return (
        <>
          <Sky sunX={940} sunY={200} sunR={46} />
          <path d={peaks(r, 330, 170, 7)} fill={C.ocean} opacity={0.35} />
          <path d={hills(r, 460, 40, 5)} fill={C.sage} />
          <path d="M240 800 L300 250 Q600 150 900 250 L960 800 Z" fill={C.ocean} opacity={0.92} />
          <path d="M300 250 Q600 150 900 250" stroke={C.sage} strokeWidth={14} fill="none" opacity={0.7} />
          <path d="M470 800 L470 560 Q470 440 600 440 Q730 440 730 560 L730 800 Z" fill={C.forest} />
          <g>
            <rect x={540} y={640} width={120} height={95} fill={C.cream} />
            <path d="M525 642 L600 590 L675 642 Z" fill={C.sand} />
            <rect x={586} y={680} width={28} height={55} fill={C.forest} opacity={0.55} />
            <path d="M600 590 L600 560 M590 571 L610 571" stroke={C.cream} strokeWidth={4} strokeLinecap="round" />
          </g>
          <path d="M780 330 C770 430 800 520 780 640" stroke={C.cream} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} />
          <path d={hills(r, 730, 20, 6)} fill={C.forest} />
          <Pines r={r} count={18} y0={650} y1={790} x0={0} x1={420} scale={1.25} fill="#1d3026" />
          <Pines r={r} count={16} y0={650} y1={790} x0={780} x1={1200} scale={1.25} fill="#1d3026" />
        </>
      )
    }
    case 'blowhole': {
      return (
        <>
          <Sky sunX={300} sunY={250} sunR={56} />
          <rect y={400} width={W} height={400} fill={C.ocean} />
          <rect y={400} width={W} height={40} fill={C.cream} opacity={0.16} />
          <Waves r={r} y0={450} y1={640} count={16} />
          <path d="M0 800 L0 650 Q300 590 640 640 Q900 670 1200 620 L1200 800 Z" fill={C.sand} opacity={0.92} />
          <path d="M0 650 Q300 590 640 640 Q900 670 1200 620" stroke={C.sage} strokeWidth={14} fill="none" />
          <path d="M610 660 L640 740" stroke={C.forest} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
          <g stroke={C.cream} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.9}>
            <path d="M628 650 C620 560 600 480 560 420" />
            <path d="M634 650 C640 540 650 440 660 340" strokeWidth={12} />
            <path d="M640 650 C660 560 700 480 760 430" />
          </g>
          {[[552, 400], [572, 372], [668, 318], [690, 350], [770, 412], [790, 440], [650, 290]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={5 + (i % 3) * 2} fill={C.cream} opacity={0.85} />
          ))}
          <Birds r={r} n={3} y={160} />
        </>
      )
    }
  }
}

export function Scene({ kind, seed = 'x', className = '' }: { kind: SceneKind; seed?: string; className?: string }) {
  const content = useMemo(() => build(kind, rng(hash(seed + kind))), [kind, seed])
  return (
    <svg
      className={`scene ${className}`.trim()}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {content}
    </svg>
  )
}
