export interface Dish {
  id: string
  name: string
  note: string
}

export const DISHES: Dish[] = [
  { id: 'fabada', name: 'Fabada asturiana', note: 'Fabes con compango, a fuego lento.' },
  { id: 'pote', name: 'Pote asturiano', note: 'Guiso de berza, alubias y patata para días de lluvia.' },
  { id: 'cachopo', name: 'Cachopo para compartir', note: 'Dos filetes empanados rellenos de jamón y queso.' },
  { id: 'tortos', name: 'Tortos con picadillo', note: 'Tortas de maíz con picadillo de chorizo.' },
  { id: 'quesos', name: 'Quesos asturianos', note: 'Una tabla para ir probando de todo.' },
  { id: 'chorizo', name: 'Chorizo a la sidra', note: 'Con un buen pan para mojar.' },
  { id: 'pescados', name: 'Pescados y platos tradicionales', note: 'Lo que traiga el día del Cantábrico.' },
  { id: 'postres', name: 'Postres caseros', note: 'Arroz con leche, frisuelos, casadielles…' },
]

export interface Restaurant {
  id: string
  name: string
  location: string
  cuisine: string
  /** Texto libre, p. ej. "30–35 € entre las dos". Solo datos verificados. */
  priceForTwo: string
  dishes: string[]
  /** Enlace directo a Google Maps. */
  mapsUrl: string
}

/**
 * Aquí se añaden los sitios cuando estén verificados (nombre, precio, enlace…).
 * Mientras esté vacío, la web enseña huecos con búsquedas en Google Maps. No se inventa nada.
 */
export const RESTAURANTS: Restaurant[] = []

export interface RestaurantIdea {
  id: string
  title: string
  hint: string
  query: string
}

/** Ideas de qué buscar mientras no hay recomendaciones verificadas. */
export const RESTAURANT_IDEAS: RestaurantIdea[] = [
  { id: 'sidreria', title: 'Una sidrería de pueblo', hint: 'Para la fabada, el chorizo a la sidra y escanciar sidra.', query: 'sidrería cerca de Nieda, Cangas de Onís, Asturias' },
  { id: 'casa-comidas', title: 'Una casa de comidas con menú', hint: 'Cocina casera y platos de cuchara, sin turistadas.', query: 'casa de comidas menú del día cerca de Cangas de Onís, Asturias' },
  { id: 'queseria', title: 'Un sitio de quesos y tortos', hint: 'Para picar, compartir y probar de todo.', query: 'quesería cerca de Cangas de Onís, Asturias' },
]
