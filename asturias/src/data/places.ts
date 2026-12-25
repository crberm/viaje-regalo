import type { SceneKind } from '../components/Scene'
import { HOME } from '../config'

export type CategoryId = 'playas' | 'agua' | 'miradores' | 'pueblos' | 'especiales' | 'comer'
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
  { id: 'especiales', label: 'Experiencias y lugares especiales', short: 'Experiencias', color: '#B0674F' },
  { id: 'comer', label: 'Dónde comer', short: 'Comer', color: '#A66B42' },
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
  {
    id: 'cangas-aventura', name: 'Cangas Aventura · Descenso del Sella', category: 'especiales', priority: 'recomendable', scene: 'waterfall',
    description: 'Base de turismo activo en Arriondas: descenso del Sella en canoa y otras actividades de aventura. Consultar recorridos, condiciones y tarifas para julio de 2027.',
    lat: 43.3509535, lng: -5.129294, mapsQuery: 'Cangas Aventura, Finca La Dehesa, Arriondas, Asturias',
  },
  {
    id: 'aipol-aventura', name: 'Aipol Aventura · Sella y barranquismo', category: 'especiales', priority: 'recomendable', scene: 'waterfall',
    description: 'Empresa de turismo activo en Arriondas. Organiza el descenso del Sella, barranquismo y espeleología. Confirmar actividades y disponibilidad para nuestras fechas.',
    lat: 43.387451, lng: -5.186676, mapsQuery: 'Aipol Aventura, Calle Juan Carlos I 18, Arriondas, Asturias',
  },

  // ——— Sitios para comer: pines aproximados en el mapa; abrir ficha para llegar
  {
    id: 'sidreria-moreno', name: 'Sidrería Moreno', category: 'comer', priority: 'cerca', scene: 'village',
    description: 'En Benia de Onís. Cocina casera asturiana y raciones abundantes; aparece recomendada por su menú del día y platos tradicionales. Consultar precio y menú al llegar.',
    lat: 43.3372, lng: -4.9635, mapsQuery: 'Sidrería Restaurante Moreno, Benia de Onís, Asturias',
  },
  {
    id: 'casa-maria', name: 'Restaurante Casa María', category: 'comer', priority: 'recomendable', scene: 'village',
    description: 'En Mestas de Con. Cocina asturiana casera, conocida por sus raciones generosas y cachopo. Buena opción para tener localizada en una ruta por la zona.',
    lat: 43.3455, lng: -4.9705, mapsQuery: 'Restaurante Casa María, Mestas de Con, Asturias',
  },
  {
    id: 'nogales-cano', name: 'Sidrería Los Nogales de Caño', category: 'comer', priority: 'recomendable', scene: 'rural',
    description: 'En Caño, en un entorno tranquilo con terraza y zona verde. Cocina casera, fabada, raciones y sidra. Conviene comprobar precios y horarios.',
    lat: 43.3452, lng: -5.1355, mapsQuery: 'Sidrería Los Nogales de Caño, Cangas de Onís, Asturias',
  },
  {
    id: 'casa-sanchez', name: 'Bar Casa Sánchez', category: 'comer', priority: 'recomendable', scene: 'rural',
    description: 'En Tornín, junto a la carretera y cerca del río. Bar-restaurante de cocina casera asturiana; práctico para combinar con planes por el Dobra.',
    lat: 43.3142, lng: -5.1195, mapsQuery: 'Bar Casa Sánchez, Tornín, Asturias',
  },
  {
    id: 'vega-redonda', name: 'Sidrería Vega Redonda', category: 'comer', priority: 'recomendable', scene: 'village',
    description: 'Junto al río Güeña, en Cangas de Onís. Sidrería tradicional con especialidades asturianas y menú del día; comprobar carta y precio actualizado.',
    lat: 43.3505, lng: -5.1322, mapsQuery: 'Sidrería Vega Redonda, Cangas de Onís, Asturias',
  },

  // ——— Más rincones para tener alternativas según la zona del día
  {
    id: 'playa-barro', name: 'Playa de Barro', category: 'playas', priority: 'recomendable', scene: 'beach',
    description: 'Playa de arena clara y aguas tranquilas en el concejo de Llanes, rodeada de prados y pequeñas islas rocosas.',
    lat: 43.4357, lng: -4.8305, mapsQuery: 'Playa de Barro, Llanes, Asturias',
  },
  {
    id: 'playa-borizu', name: 'Playa de Borizu', category: 'playas', priority: 'recomendable', scene: 'beach',
    description: 'Arenal precioso junto a Celorio, con islotes frente a la costa y un paisaje muy fotogénico con marea baja.',
    lat: 43.4278, lng: -4.8310, mapsQuery: 'Playa de Borizu, Celorio, Asturias',
  },
  {
    id: 'playa-ballota', name: 'Playa de Ballota', category: 'playas', priority: 'cerca', scene: 'beach',
    description: 'Una de las playas más bonitas del entorno de Llanes, con el islote del Castro y acantilados verdes.',
    lat: 43.4070, lng: -4.6900, mapsQuery: 'Playa de Ballota, Llanes, Asturias',
  },
  {
    id: 'bufones-guadamia', name: 'Acantilados y desembocadura de Guadamía', category: 'miradores', priority: 'recomendable', scene: 'cliffs',
    description: 'Paisaje de costa entre acantilados y praderas en el límite de Llanes y Ribadesella. Muy bonito para pasear con marea y mar adecuados.',
    lat: 43.4520, lng: -4.9990, mapsQuery: 'Playa de Guadamía, Llanes, Asturias',
  },
  {
    id: 'playa-la-huelga', name: 'Playa de La Huelga', category: 'playas', priority: 'cerca', scene: 'beach',
    description: 'Pequeña playa junto a la desembocadura del río San Cecilio, con un entorno verde y muy tranquilo.',
    lat: 43.4480, lng: -4.9300, mapsQuery: 'Playa de La Huelga, Llanes, Asturias',
  },
  {
    id: 'arenas-cabrales', name: 'Arenas de Cabrales', category: 'pueblos', priority: 'recomendable', scene: 'village',
    description: 'Pueblo ideal para acercarnos al mundo del queso Cabrales y usarlo como parada antes de explorar los Picos.',
    lat: 43.3050, lng: -4.8170, mapsQuery: 'Arenas de Cabrales, Asturias',
  },
  {
    id: 'poncebos', name: 'Poncebos · Inicio de la Ruta del Cares', category: 'miradores', priority: 'imprescindible', scene: 'gorge',
    description: 'Punto de partida clásico de la Ruta del Cares, una de las grandes rutas de montaña de Asturias. Revisar distancia, calor y dificultad antes de decidirnos.',
    lat: 43.2600, lng: -4.8180, mapsQuery: 'Poncebos, Cabrales, Asturias',
  },
  {
    id: 'mirador-udaondo', name: 'Mirador Pedro Udaondo', category: 'miradores', priority: 'recomendable', scene: 'mountain',
    description: 'Mirador en el entorno de Asiego con una panorámica espectacular del Picu Urriellu y el paisaje de Cabrales.',
    lat: 43.3070, lng: -4.8190, mapsQuery: 'Mirador Pedro Udaondo, Asiego, Cabrales, Asturias',
  },
  {
    id: 'paseo-san-pedro', name: 'Paseo de San Pedro', category: 'miradores', priority: 'cerca', scene: 'cliffs',
    description: 'Paseo sencillo sobre los acantilados de Llanes, perfecto para disfrutar de las vistas al Cantábrico.',
    lat: 43.4200, lng: -4.7540, mapsQuery: 'Paseo de San Pedro, Llanes, Asturias',
  },
  {
    id: 'cubos-memoria', name: 'Cubos de la Memoria', category: 'especiales', priority: 'cerca', scene: 'sea',
    description: 'La obra de Agustín Ibarrola en el puerto de Llanes: un paseo diferente junto al mar.',
    lat: 43.4210, lng: -4.7500, mapsQuery: 'Cubos de la Memoria, Llanes, Asturias',
  },
  {
    id: 'cuevas-agua', name: 'Cuevas del Agua', category: 'pueblos', priority: 'cerca', scene: 'village',
    description: 'Pequeña aldea a la que se accede por una cueva natural atravesada por la carretera. Una parada curiosa si estamos por Ribadesella.',
    lat: 43.4450, lng: -5.0750, mapsQuery: 'Cuevas del Agua, Ribadesella, Asturias',
  },
  {
    id: 'descenso-sella-rio', name: 'Descenso del Sella · Salida en Arriondas', category: 'especiales', priority: 'imprescindible', scene: 'sea',
    description: 'La actividad que queremos probar: bajar el Sella en canoa, parar a nuestro ritmo y disfrutar del río. En el mapa aparecen también varias empresas para comparar.',
    lat: 43.3880, lng: -5.1860, mapsQuery: 'Descenso del Sella salida en Arriondas, Asturias',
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
