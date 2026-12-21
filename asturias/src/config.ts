/**
 * Datos básicos del viaje. Todo lo que cambie (fechas, alojamiento…) se edita aquí.
 */

export const TRIP = {
  brand: 'Nuestra aventura',
  /** Momento exacto hasta el que cuenta el reloj (hora de Madrid, verano = +02:00). */
  countdownTarget: '2027-07-05T00:00:00+02:00',
  startLabel: '05 JULIO 2027',
  endLabel: '12 JULIO 2027',
  startPretty: '5 de julio de 2027',
} as const

export interface Accommodation {
  name: string
  badge: string
  location: string
  /** Formato AAAA-MM-DD */
  checkIn: string
  checkOut: string
}

export const DEFAULT_ACCOMMODATION: Accommodation = {
  name: 'Apartamentos Fuente La Pipa',
  badge: 'Nuestro refugio en los Picos de Europa',
  location: 'Barrio Avín, Onís, Asturias',
  checkIn: '2027-07-05',
  checkOut: '2027-07-12',
}

/** Coordenadas del alojamiento Fuente La Pipa, en Avín (Onís). */
export const HOME = { lat: 43.336677, lng: -4.95215, label: 'Nuestro refugio · Fuente La Pipa' }

/** Origen usado para los enlaces de "Cómo llegar". */
export const ORIGIN_QUERY = 'Apartamentos Fuente La Pipa, Barrio Avín, Onís, Asturias'

const NUM_WORDS = [
  'cero', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
  'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
]

export function parseDay(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1, 12)
}

export function formatDay(iso: string, opts?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('es-ES', opts ?? { day: 'numeric', month: 'long', year: 'numeric' }).format(
    parseDay(iso),
  )
}

export function nightsBetween(a: string, b: string): number {
  return Math.max(0, Math.round((parseDay(b).getTime() - parseDay(a).getTime()) / 86400000))
}

export function numberWord(n: number): string {
  return NUM_WORDS[n] ?? String(n)
}

export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function mapsDirectionsUrl(destination: string): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(ORIGIN_QUERY)}&destination=${encodeURIComponent(destination)}`
}
