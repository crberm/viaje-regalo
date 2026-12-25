import type { SVGProps } from 'react'

/** Pequeñas ilustraciones lineales hechas a mano (trazo currentColor). */
type P = SVGProps<SVGSVGElement>

const base = (p: P): P => ({
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
  ...p,
})

export const MountainDoodle = (p: P) => (
  <svg viewBox="0 0 80 50" {...base(p)}>
    <path d="M4 44 24 14l9 13 8-10 35 27z" />
    <path d="m19 22 5 4 4-3M54 28l6 4" />
    <circle cx="62" cy="9" r="4" />
  </svg>
)

export const FlowerDoodle = (p: P) => (
  <svg viewBox="0 0 50 70" {...base(p)}>
    <path d="M25 66c1-14 0-26-1-36" />
    <path d="M24 52c-8-1-12-6-13-12 7 0 11 4 13 12ZM25 44c6-1 10-5 12-11-6-1-10 3-12 11Z" />
    <circle cx="24" cy="22" r="4" />
    <path d="M24 18c-3-6-1-12 3-14 3 4 2 10-3 14ZM28 22c6-2 12 0 14 4-4 3-10 2-14-4ZM24 26c-1 6-6 10-11 9-1-5 3-10 11-9ZM20 22c-6 1-12-2-14-6 5-3 11-1 14 6Z" />
  </svg>
)

export const HeartDoodle = (p: P) => (
  <svg viewBox="0 0 40 36" {...base(p)}>
    <path d="M20 33C8 24 3 17 4 11c1-6 9-8 13-3l3 4 3-4c4-5 12-3 13 3 1 6-4 13-16 22Z" />
  </svg>
)

export const MapDoodle = (p: P) => (
  <svg viewBox="0 0 70 54" {...base(p)}>
    <path d="m4 10 19-6 24 7 19-6v39l-19 6-24-7-19 6Z" />
    <path d="M23 4v39M47 11v39" />
    <path d="M30 30c4-8 8 2 12-4" strokeDasharray="2 4" />
    <path d="m52 20 4 4m0-4-4 4" />
  </svg>
)

export const CompassDoodle = (p: P) => (
  <svg viewBox="0 0 60 60" {...base(p)}>
    <circle cx="30" cy="30" r="25" />
    <circle cx="30" cy="30" r="21" strokeDasharray="1 5" />
    <path d="m38 22-6 14-10 4 6-14Z" />
    <path d="M30 5v5M30 50v5M5 30h5M50 30h5" />
  </svg>
)

export const WaveDoodle = (p: P) => (
  <svg viewBox="0 0 90 30" {...base(p)}>
    <path d="M2 10c8-8 14-8 22 0s14 8 22 0 14-8 22 0 14 8 20 2" />
    <path d="M10 24c8-8 14-8 22 0s14 8 22 0 14-8 22 0" opacity=".6" />
  </svg>
)

export const SprigDoodle = (p: P) => (
  <svg viewBox="0 0 40 80" {...base(p)}>
    <path d="M20 78C18 56 20 30 22 4" />
    <path d="M20 62c-8 0-13-4-15-10 8-1 13 3 15 10ZM21 50c8 0 13-4 15-10-8-1-13 3-15 10ZM21 36c-7-1-11-5-12-11 7 0 11 4 12 11ZM22 26c7-1 11-5 12-11-7 0-11 4-12 11Z" />
  </svg>
)

export const ArrowDoodle = (p: P) => (
  <svg viewBox="0 0 80 50" {...base(p)}>
    <path d="M4 8c22-6 50 0 60 28" />
    <path d="m52 30 12 7 6-13" />
  </svg>
)

export const StarDoodle = (p: P) => (
  <svg viewBox="0 0 30 30" {...base(p)}>
    <path d="M15 3v24M3 15h24M7 7l16 16M23 7 7 23" strokeWidth={1.3} />
  </svg>
)

export const HouseDoodle = (p: P) => (
  <svg viewBox="0 0 50 44" {...base(p)}>
    <path d="m5 22 20-17 20 17" />
    <path d="M10 20v20h30V20M21 40V28h8v12" />
  </svg>
)

export const CalendarDoodle = (p: P) => (
  <svg viewBox="0 0 50 46" {...base(p)}>
    <rect x="5" y="9" width="40" height="33" rx="5" />
    <path d="M5 19h40M16 4v9M34 4v9" />
    <path d="M14 28h4m6 0h4m6 0h4M14 35h4m6 0h4" />
  </svg>
)

export const MoonDoodle = (p: P) => (
  <svg viewBox="0 0 44 44" {...base(p)}>
    <path d="M34 28A16 16 0 0 1 16 6a16 16 0 1 0 18 22Z" />
    <path d="m34 8 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" />
  </svg>
)

export const PinDoodle = (p: P) => (
  <svg viewBox="0 0 40 50" {...base(p)}>
    <path d="M20 46C20 46 6 30 6 19a14 14 0 0 1 28 0c0 11-14 27-14 27Z" />
    <circle cx="20" cy="19" r="5" />
  </svg>
)

export const PencilDoodle = (p: P) => (
  <svg viewBox="0 0 30 30" {...base(p)}>
    <path d="m5 25 1.5-6L21 4.5a2.5 2.5 0 0 1 3.5 3.5L10 22.5Z" />
    <path d="m18 8 4 4" />
  </svg>
)

export const CheckIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base({ strokeWidth: 2.2, ...p })}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)

export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" {...base({ strokeWidth: 2, ...p })}>
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
)

export const CloseIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base({ strokeWidth: 2, ...p })}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const Divider = ({ className = '' }: { className?: string }) => (
  <div className={`divider ${className}`.trim()} aria-hidden="true">
    <span />
    <MountainDoodle width={34} />
    <span />
  </div>
)
