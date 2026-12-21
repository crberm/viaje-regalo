import type { SceneKind } from '../components/Scene'
import { HOME } from '../config'

export type CategoryId = 'playas' | 'agua' | 'miradores' | 'pueblos' | 'especiales'
export type Priority = 'imprescindible' | 'recomendable' | 'cerca'

export interface CategoryMeta {
  id: CategoryId
  label: string
  short: string
  color: string
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'playas', label: 'Playas y calas', short: 'Playas', color: '#536B78' },
  { id: 'agua', label: 'Pozas, ríos y cascadas', short: 'Pozas y ríos', color: '#788C78' },
  { id: 'miradores', label: 'Miradores y rutas', short: 'Miradores', color: '#263D32' },
  { id: 'pueblos', label: 'Pueblos', short: 'Pueblos', color: '#B08E5E' },
  { id: 'especiales', label: 'Lugares especiales', short: 'Especiales', color: '#B0674F' },
]

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  CategoryId,
  CategoryMeta
>

export const PRIORITY_LABEL: Record<Priority, string> = {
  imprescindible: 'Imprescindible',
  recomendable: 'Muy recomendable',
  cerca: 'Si queda cerca',
}

export const PRIORITY_ORDER: Record<Priority, number> = { imprescindible: 0, recomendable: 1, cerca: 2 }

export interface Place {
  id: string
  name: string
  category: CategoryId
  priority: Priority
  description: string
  lat: number
  lng: number
  scene: SceneKind
  /** Texto con el que se busca en Google Maps (más fiable que unas coordenadas aproximadas). */
  mapsQuery?: string
}

/**
 * Coordenadas aproximadas (verificadas contra fuentes públicas, ±1 km). Los enlaces a Google Maps
 * usan el nombre del lugar, así que siempre llevan al sitio correcto aunque el pin esté algo desplazado.
 * La prioridad y las descripciones se pueden editar con total libertad.
 */
export const PLACES: Place[] = [
  // ——— Playas y calas
  {
    id: 'torimbia', name: 'Playa de Torimbia', category: 'playas', priority: 'imprescindible', scene: 'beach',
    description: 'Una cala abierta al Cantábrico entre prados y acantilados, cerca de Niembro. De las playas más bonitas del oriente.',
    lat: 43.4428, lng: -4.8526,
  },
  {
    id: 'gulpiyuri', name: 'Playa de Gulpiyuri', category: 'playas', priority: 'imprescindible', scene: 'lake',
    description: 'La famosa playa interior: un pequeño arenal en mitad de un prado, alimentado por el mar a través de la roca.',
    lat: 43.4476, lng: -4.8861,
  },
  {
    id: 'cuevas-del-mar', name: 'Playa de Cuevas del Mar', category: 'playas', priority: 'recomendable', scene: 'cliffs',
    description: 'Arenal protegido por islotes y formaciones rocosas con arcos y cuevas, junto a Nueva de Llanes.',
    lat: 43.4574, lng: -4.9366, mapsQuery: 'Playa de Cuevas del Mar, Llanes, Asturias',
  },
  {
    id: 'san-antolin', name: 'Playa de San Antolín', category: 'playas', priority: 'recomendable', scene: 'beach',
    description: 'Un arenal largo con dunas y un entorno verde, cerca de Naves. Buena para pasear con calma.',
    lat: 43.44, lng: -4.874, mapsQuery: 'Playa de San Antolín, Naves, Llanes, Asturias',
  },
  {
    id: 'poo', name: 'Playa de Poo', category: 'playas', priority: 'recomendable', scene: 'beach',
    description: 'Cala de arena a un paso de Llanes, perfecta para combinar playa y paseo por el pueblo.',
    lat: 43.4294, lng: -4.7852, mapsQuery: 'Playa de Poo, Llanes, Asturias',
  },
  {
    id: 'andrin', name: 'Playa de Andrín', category: 'playas', priority: 'cerca', scene: 'beach',
    description: 'Una playa recogida entre acantilados, en el concejo de Llanes.',
    lat: 43.4101, lng: -4.7076, mapsQuery: 'Playa de Andrín, Llanes, Asturias',
  },
  {
    id: 'vega', name: 'Playa de Vega', category: 'playas', priority: 'cerca', scene: 'sea',
    description: 'Un arenal tranquilo rodeado de campo, entre Ribadesella y Caravia.',
    lat: 43.48, lng: -5.1389, mapsQuery: 'Playa de Vega, Ribadesella, Asturias',
  },
  {
    id: 'la-franca', name: 'Playa de La Franca', category: 'playas', priority: 'cerca', scene: 'beach',
    description: 'Playa en el extremo oriental de Asturias, ya casi en Cantabria, con prados que llegan casi hasta la arena.',
    lat: 43.3935, lng: -4.5762, mapsQuery: 'Playa de La Franca, Ribadedeva, Asturias',
  },
  {
    id: 'arenal-de-moris', name: 'Arenal de Morís', category: 'playas', priority: 'cerca', scene: 'sea',
    description: 'Un arenal amplio en Caravia, con la marea baja dibuja una playa enorme.',
    lat: 43.4743, lng: -5.1768, mapsQuery: 'Arenal de Morís, Caravia, Asturias',
  },

  // ——— Pozas, ríos y cascadas
  {
    id: 'olla-san-vicente', name: 'Olla de San Vicente', category: 'agua', priority: 'recomendable', scene: 'waterfall',
    description: 'Una poza natural del río Sella donde darse un baño de agua fría rodeadas de verde.',
    lat: 43.2956, lng: -5.1181, mapsQuery: 'Olla de San Vicente, Cangas de Onís, Asturias',
  },
  {
    id: 'puente-dobra', name: 'Puente Viejo del Dobra', category: 'agua', priority: 'cerca', scene: 'waterfall',
    description: 'Un viejo puente de piedra sobre el río Dobra, en un rincón verde y silencioso.',
    lat: 43.312, lng: -5.13, mapsQuery: 'Puente Viejo del Dobra, Asturias',
  },

  // ——— Miradores y rutas
  {
    id: 'acantilados-infierno', name: 'Acantilados del Infierno', category: 'miradores', priority: 'recomendable', scene: 'cliffs',
    description: 'Un tramo de costa de acantilados en el concejo de Ribadesella, ideal para caminar con el mar al lado.',
    lat: 43.4597, lng: -5.0297, mapsQuery: 'Acantilados del Infierno, Ribadesella, Asturias',
  },
  {
    id: 'desfiladero-beyos', name: 'Desfiladero de los Beyos', category: 'miradores', priority: 'recomendable', scene: 'gorge',
    description: 'Un paso espectacular entre paredes de roca por el que baja el Sella, en el límite con León.',
    lat: 43.212, lng: -5.092, mapsQuery: 'Desfiladero de los Beyos, Asturias',
  },
  {
    id: 'lagos-covadonga', name: 'Lagos de Covadonga', category: 'miradores', priority: 'imprescindible', scene: 'lake',
    description: 'Los lagos Enol y Ercina, en plenos Picos de Europa. Montañas, vacas y mucho cielo.',
    lat: 43.2722, lng: -4.9911, mapsQuery: 'Lagos de Covadonga, Asturias',
  },
  {
    id: 'bulnes', name: 'Bulnes', category: 'miradores', priority: 'imprescindible', scene: 'mountain',
    description: 'Aldea de montaña a la que se llega a pie o en funicular, escondida bajo el Naranjo de Bulnes.',
    lat: 43.2352, lng: -4.8197, mapsQuery: 'Bulnes, Cabrales, Asturias',
  },
  {
    id: 'mirador-fitu', name: 'Mirador del Fitu', category: 'miradores', priority: 'recomendable', scene: 'mountain',
    description: 'Un mirador alto con el mar por un lado y las montañas por el otro.',
    lat: 43.4391, lng: -5.1935, mapsQuery: 'Mirador del Fitu, Asturias',
  },

  // ——— Pueblos
  {
    id: 'cangas-de-onis', name: 'Cangas de Onís', category: 'pueblos', priority: 'imprescindible', scene: 'village',
    description: 'La villa más cercana a nuestro refugio, con su puente y mucha vida en las calles.',
    lat: 43.3505, lng: -5.1319,
  },
  {
    id: 'llanes', name: 'Llanes', category: 'pueblos', priority: 'imprescindible', scene: 'village',
    description: 'Villa marinera con casco antiguo, puerto y paseo junto al mar.',
    lat: 43.4193, lng: -4.7551,
  },
  {
    id: 'ribadesella', name: 'Ribadesella', category: 'pueblos', priority: 'recomendable', scene: 'village',
    description: 'Pueblo a orillas de la ría del Sella, con puerto y paseo marítimo.',
    lat: 43.4615, lng: -5.0596,
  },
  {
    id: 'lastres', name: 'Lastres', category: 'pueblos', priority: 'recomendable', scene: 'village',
    description: 'Pueblo marinero colgado sobre el mar, de calles empinadas y vistas bonitas.',
    lat: 43.5139, lng: -5.2697,
  },
  {
    id: 'tazones', name: 'Tazones', category: 'pueblos', priority: 'cerca', scene: 'village',
    description: 'Un pequeño puerto pesquero de casas de colores asomadas a la bahía.',
    lat: 43.5455, lng: -5.3975, mapsQuery: 'Tazones, Villaviciosa, Asturias',
  },
  {
    id: 'colombres', name: 'Colombres', category: 'pueblos', priority: 'cerca', scene: 'village',
    description: 'Pueblo con mucho carácter, conocido por sus casonas de indianos.',
    lat: 43.3748, lng: -4.5402, mapsQuery: 'Colombres, Ribadedeva, Asturias',
  },
  {
    id: 'sotres', name: 'Sotres', category: 'pueblos', priority: 'cerca', scene: 'mountain',
    description: 'Una de las aldeas más altas de los Picos de Europa, en tierra de quesos.',
    lat: 43.2331, lng: -4.7492, mapsQuery: 'Sotres, Cabrales, Asturias',
  },

  // ——— Lugares especiales
  {
    id: 'bufones-de-pria', name: 'Bufones de Pría', category: 'especiales', priority: 'recomendable', scene: 'blowhole',
    description: 'Grietas en la roca por las que sale el mar a presión cuando hay oleaje. Un espectáculo de la naturaleza.',
    lat: 43.459, lng: -4.979, mapsQuery: 'Bufones de Pría, Llanes, Asturias',
  },
  {
    id: 'santuario-covadonga', name: 'Santuario de Covadonga', category: 'especiales', priority: 'imprescindible', scene: 'sanctuary',
    description: 'La Santa Cueva y la basílica, en un entorno de montaña de los más especiales de Asturias.',
    lat: 43.3086, lng: -5.0536, mapsQuery: 'Santuario de Covadonga, Asturias',
  },
]

export function placeMapsQuery(p: Place): string {
  return p.mapsQuery ?? `${p.name}, Asturias`
}

/** Distancia en línea recta (km) desde nuestro refugio. */
export function distanceFromHome(p: Place): number {
  const R = 6371
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(p.lat - HOME.lat)
  const dLng = toRad(p.lng - HOME.lng)
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(HOME.lat)) * Math.cos(toRad(p.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(a))
}
