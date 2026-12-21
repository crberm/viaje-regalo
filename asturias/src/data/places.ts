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
  { id: 'especiales', label: 'Lugares especiales', short: 'Especiales', color: '#B0674F' },
  { id: 'comer', label: 'Dónde comer y producto local', short: 'Comer rico', color: '#A65D37' },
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

  // ——— Más rincones para tener alternativas y decidir sobre la marcha
  {
    id: 'playa-guadamia', name: 'Playa de Guadamía', category: 'playas', priority: 'recomendable', scene: 'cliffs',
    description: 'Una entrada de mar encajada entre paredes de roca. Con marea baja aparecen piscinas naturales; combina muy bien con los Bufones de Pría.',
    lat: 43.4512, lng: -4.9891, mapsQuery: 'Playa de Guadamía, Llames de Pría, Asturias',
  },
  {
    id: 'playa-ballota', name: 'Playa de Ballota', category: 'playas', priority: 'cerca', scene: 'beach',
    description: 'Una de las playas más fotogénicas de Llanes, con el islote del Castro frente a la arena y vistas desde el mirador de La Boriza.',
    lat: 43.4055, lng: -4.7132, mapsQuery: 'Playa de Ballota, Llanes, Asturias',
  },
  {
    id: 'playa-barro', name: 'Playa de Barro', category: 'playas', priority: 'cerca', scene: 'beach',
    description: 'Playa resguardada, de arena clara y aguas tranquilas cuando acompaña la mar. Buena para pasar unas horas sin hacer una ruta larga.',
    lat: 43.4355, lng: -4.8274, mapsQuery: 'Playa de Barro, Llanes, Asturias',
  },
  {
    id: 'playa-borizu', name: 'Playa de Borizu', category: 'playas', priority: 'cerca', scene: 'beach',
    description: 'Arenal precioso junto a Celorio, con islotes y lenguas de arena que cambian con las mareas.',
    lat: 43.4269, lng: -4.7955, mapsQuery: 'Playa de Borizu, Celorio, Llanes, Asturias',
  },
  {
    id: 'playa-huelga', name: 'Playa de La Huelga', category: 'playas', priority: 'cerca', scene: 'cliffs',
    description: 'Pequeña playa junto a la desembocadura del río San Cecilio, con un paisaje verde y rocoso muy especial.',
    lat: 43.4452, lng: -4.9102, mapsQuery: 'Playa de La Huelga, Villahormes, Asturias',
  },
  {
    id: 'playa-toro', name: 'Playa de Toró', category: 'playas', priority: 'cerca', scene: 'beach',
    description: 'Playa urbana de Llanes reconocible por sus rocas redondeadas que sobresalen de la arena. Fácil de combinar con el casco antiguo.',
    lat: 43.4211, lng: -4.7505, mapsQuery: 'Playa de Toró, Llanes, Asturias',
  },
  {
    id: 'cuevona-cuevas', name: 'La Cuevona de Cuevas', category: 'especiales', priority: 'recomendable', scene: 'gorge',
    description: 'Una cueva natural atravesada por una carretera local: se pasa entre estalactitas y formaciones de roca. Id despacio y con precaución.',
    lat: 43.4387, lng: -4.9804, mapsQuery: 'La Cuevona de Cuevas del Agua, Ribadesella, Asturias',
  },
  {
    id: 'paseo-san-pedro', name: 'Paseo de San Pedro', category: 'miradores', priority: 'recomendable', scene: 'cliffs',
    description: 'Paseo sencillo sobre los acantilados de Llanes, con vistas al Cantábrico y a la villa. Muy buena opción para última hora de la tarde.',
    lat: 43.4219, lng: -4.7577, mapsQuery: 'Paseo de San Pedro, Llanes, Asturias',
  },
  {
    id: 'cubos-memoria', name: 'Cubos de la Memoria', category: 'especiales', priority: 'cerca', scene: 'village',
    description: 'La obra de Agustín Ibarrola colorea los bloques del puerto de Llanes. Parada breve para pasear por el puerto.',
    lat: 43.4212, lng: -4.7524, mapsQuery: 'Cubos de la Memoria, Puerto de Llanes, Asturias',
  },
  {
    id: 'poncebos', name: 'Poncebos', category: 'pueblos', priority: 'recomendable', scene: 'mountain',
    description: 'Punto de partida clásico para la Ruta del Cares y el funicular de Bulnes. Carretera de montaña y aparcamiento limitado en días concurridos.',
    lat: 43.2992, lng: -4.8187, mapsQuery: 'Poncebos, Cabrales, Asturias',
  },
  {
    id: 'ruta-cares', name: 'Ruta del Cares (inicio)', category: 'miradores', priority: 'recomendable', scene: 'gorge',
    description: 'La espectacular senda del desfiladero entre Poncebos y Caín. Es una ruta larga si se hace completa; podéis plantear solo un tramo y valorar el esfuerzo.',
    lat: 43.2990, lng: -4.8180, mapsQuery: 'Inicio Ruta del Cares, Poncebos, Asturias',
  },
  {
    id: 'arenas-cabrales', name: 'Arenas de Cabrales', category: 'pueblos', priority: 'recomendable', scene: 'village',
    description: 'Pueblo con ambiente de montaña y buena base para conocer la zona de Cabrales, probar sus quesos y acercarse a Poncebos.',
    lat: 43.3039, lng: -4.8165, mapsQuery: 'Arenas de Cabrales, Asturias',
  },
  {
    id: 'mirador-udaondo', name: 'Mirador Pedro Udaondo', category: 'miradores', priority: 'recomendable', scene: 'mountain',
    description: 'Mirador de Asiego con una de las vistas más conocidas del Picu Urriellu (Naranjo de Bulnes).',
    lat: 43.3165, lng: -4.8402, mapsQuery: 'Mirador Pedro Udaondo, Asiego, Cabrales, Asturias',
  },
  {
    id: 'cueva-avin', name: 'Cueva y entorno de Avín', category: 'especiales', priority: 'cerca', scene: 'gorge',
    description: 'Una visita muy cercana al alojamiento para descubrir el paisaje kárstico del valle. Comprobad horarios y visitas guiadas antes de ir.',
    lat: 43.3355, lng: -4.9552, mapsQuery: 'Cueva de Avín, Onís, Asturias',
  },
  {
    id: 'santa-marina', name: 'Playa de Santa Marina', category: 'playas', priority: 'recomendable', scene: 'sea',
    description: 'La playa urbana de Ribadesella, con paseo marítimo y elegantes casas indianas. Perfecta para combinar con el pueblo.',
    lat: 43.4638, lng: -5.0618, mapsQuery: 'Playa de Santa Marina, Ribadesella, Asturias',
  },
  {
    id: 'mirador-boriza', name: 'Mirador de La Boriza', category: 'miradores', priority: 'cerca', scene: 'cliffs',
    description: 'Mirador elevado entre Andrín y Ballota con una panorámica preciosa de la costa de Llanes.',
    lat: 43.4050, lng: -4.7048, mapsQuery: 'Mirador de La Boriza, Llanes, Asturias',
  },

  // ——— Comer: restaurantes, sidrerías y productores de la zona
  {
    id: 'sidreria-moreno', name: 'Sidrería Restaurante Moreno', category: 'comer', priority: 'recomendable', scene: 'village',
    description: 'En Benia de Onís, muy cerca del apartamento. Cocina casera y raciones contundentes; destacan la fabada y el cabritu. Precio orientativo publicado: 20–30 € por persona. Valoración online: 4,5/5.',
    lat: 43.3360, lng: -4.9510, mapsQuery: 'Sidrería Restaurante Moreno, Benia de Onís, Asturias',
  },
  {
    id: 'camping-picos-bar', name: 'Bar-Restaurante Camping Picos de Europa', category: 'comer', priority: 'cerca', scene: 'village',
    description: 'En Avín, prácticamente al lado del alojamiento. Cocina sencilla y casera; puede ser una opción cómoda para una comida sin desplazamiento.',
    lat: 43.3340, lng: -4.9565, mapsQuery: 'Cafetería Camping Picos de Europa, Avín, Asturias',
  },
  {
    id: 'la-huerta-benia', name: 'Bar Parrilla La Huerta', category: 'comer', priority: 'cerca', scene: 'village',
    description: 'En Benia de Onís. Parrilla y cocina asturiana de ambiente informal; buena opción para preguntar por carnes y platos del día.',
    lat: 43.3363, lng: -4.9498, mapsQuery: 'Bar Parrilla La Huerta, Benia de Onís, Asturias',
  },
  {
    id: 'queseria-vega-ario', name: 'Quesería Vega de Ario', category: 'comer', priority: 'recomendable', scene: 'village',
    description: 'Productor familiar de Gamonéu DOP en Benia de Onís. Parada interesante para comprar queso local y conocer mejor el producto.',
    lat: 43.3355, lng: -4.9501, mapsQuery: 'Quesería Vega de Ario, Benia de Onís, Asturias',
  },
  {
    id: 'finca-prunal', name: 'Quesería Finca La Prunal', category: 'comer', priority: 'recomendable', scene: 'mountain',
    description: 'Pequeña quesería y ganadería en Bobia, especializada en Gamonéu del Valle. Ofrece visitas y degustaciones bajo reserva/consulta previa.',
    lat: 43.3314, lng: -4.9870, mapsQuery: 'Ganadería Quesería Finca La Prunal, Bobia, Onís, Asturias',
  },
  {
    id: 'queseria-demues', name: 'La Quesería Demués', category: 'comer', priority: 'cerca', scene: 'mountain',
    description: 'Pequeño proyecto quesero en Demués. Buena idea para descubrir quesos artesanos de la zona; confirmad apertura antes de acercaros.',
    lat: 43.3235, lng: -4.9845, mapsQuery: 'La Quesería Demués, Onís, Asturias',
  },
  {
    id: 'bodegon-dobra', name: 'Bodegón del Dobra', category: 'comer', priority: 'recomendable', scene: 'waterfall',
    description: 'Restaurante rural en la carretera del Dobra, con cocina casera y menú del día mencionado por comensales. Muy buena combinación con la zona de la Olla de San Vicente.',
    lat: 43.3135, lng: -5.1260, mapsQuery: 'Bodegón del Dobra, Tornín, Cangas de Onís, Asturias',
  },
  {
    id: 'puente-dobra-rest', name: 'Restaurante Puente Dobra', category: 'comer', priority: 'cerca', scene: 'waterfall',
    description: 'Junto a la confluencia de los ríos Dobra y Sella, cerca del acceso a la Olla de San Vicente. Cocina de producto y terraza en entorno natural.',
    lat: 43.3125, lng: -5.1290, mapsQuery: 'Restaurante Puente Dobra, Cangas de Onís, Asturias',
  },
  {
    id: 'sidreria-ribeles', name: 'Sidrería Ribeles', category: 'comer', priority: 'recomendable', scene: 'village',
    description: 'En Arenas de Cabrales. Sidrería tradicional con raciones generosas; se mencionan fabada, carnes y platos con Cabrales. Buena parada al visitar Cabrales.',
    lat: 43.3040, lng: -4.8175, mapsQuery: 'Sidrería Ribeles, Arenas de Cabrales, Asturias',
  },
  {
    id: 'sidreria-polesu', name: 'Sidrería El Polesu', category: 'comer', priority: 'recomendable', scene: 'village',
    description: 'En Cangas de Onís, en un antiguo llagar. Cocina asturiana, sidra escanciada, cachopo, fabada, tortos y quesos.',
    lat: 43.3504, lng: -5.1289, mapsQuery: 'Sidrería El Polesu, Cangas de Onís, Asturias',
  },
  {
    id: 'vega-redonda', name: 'Sidrería Vega Redonda', category: 'comer', priority: 'recomendable', scene: 'village',
    description: 'En el paseo del río Güeña, Cangas de Onís. Sidrería informal de cocina asturiana; suelen destacar fabada, quesos y raciones para compartir.',
    lat: 43.3500, lng: -5.1295, mapsQuery: 'Sidrería Vega Redonda, Cangas de Onís, Asturias',
  },
  {
    id: 'molin-pedrera', name: 'El Molín de la Pedrera', category: 'comer', priority: 'recomendable', scene: 'village',
    description: 'En Cangas de Onís, junto al río. Cocina asturiana con un punto más elaborado; destacan los postres caseros como tarta de queso y torrija.',
    lat: 43.3507, lng: -5.1298, mapsQuery: 'El Molín de la Pedrera, Cangas de Onís, Asturias',
  },
  {
    id: 'balbona', name: 'Balbona Picos de Europa', category: 'comer', priority: 'cerca', scene: 'village',
    description: 'Sidrería-restaurante en Cangas de Onís. Carta de clásicos asturianos: fabada, quesos, pescados y platos para compartir.',
    lat: 43.3507, lng: -5.1280, mapsQuery: 'Balbona Picos de Europa, Cangas de Onís, Asturias',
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
