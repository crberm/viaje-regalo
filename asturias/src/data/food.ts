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
export const RESTAURANTS: Restaurant[] = [
  {
    id: 'moreno', name: 'Sidrería Moreno', location: 'Benia de Onís', cuisine: 'Cocina casera asturiana, fabada y platos tradicionales',
    priceForTwo: 'Referencia publicada: 20–30 € por persona; puede superar nuestro presupuesto', dishes: ['Fabada', 'Cabrito', 'Platos de cuchara'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sidrer%C3%ADa+Moreno+Benia+de+On%C3%ADs',
  },
  {
    id: 'casa-maria', name: 'Restaurante Casa María', location: 'Mestas de Con', cuisine: 'Cocina casera asturiana y raciones',
    priceForTwo: 'Consultar carta; conocido por buena relación calidad-precio', dishes: ['Cachopo', 'Arroz con leche', 'Platos caseros'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restaurante+Casa+Mar%C3%ADa+Mestas+de+Con',
  },
  {
    id: 'nogales', name: 'Sidrería Los Nogales de Caño', location: 'Caño, Cangas de Onís', cuisine: 'Sidrería y cocina casera en entorno tranquilo',
    priceForTwo: 'Consultar carta', dishes: ['Fabada', 'Escalopines al Cabrales', 'Croquetas'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sidrer%C3%ADa+Los+Nogales+de+Ca%C3%B1o',
  },
  {
    id: 'casa-sanchez', name: 'Bar Casa Sánchez', location: 'Tornín', cuisine: 'Bar-restaurante de cocina tradicional',
    priceForTwo: 'Consultar carta', dishes: ['Croquetas', 'Platos caseros', 'Postres tradicionales'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bar+Casa+S%C3%A1nchez+Torn%C3%ADn+Asturias',
  },
  {
    id: 'vega-redonda', name: 'Sidrería Vega Redonda', location: 'Cangas de Onís', cuisine: 'Sidrería tradicional junto al río Güeña',
    priceForTwo: 'Consultar menú y carta', dishes: ['Fabes con pantrucu', 'Almejas a la sidra', 'Quesos del oriente'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sidrer%C3%ADa+Vega+Redonda+Cangas+de+On%C3%ADs',
  },
]

export interface RestaurantIdea {
  id: string
  title: string
  hint: string
  query: string
}

/** Ideas de qué buscar mientras no hay recomendaciones verificadas. */
export const RESTAURANT_IDEAS: RestaurantIdea[] = [
  { id: 'sidreria', title: 'Una sidrería de pueblo', hint: 'Para la fabada, el chorizo a la sidra y escanciar sidra.', query: 'sidrería cerca de Avín, Onís, Asturias' },
  { id: 'casa-comidas', title: 'Una casa de comidas con menú', hint: 'Cocina casera y platos de cuchara, sin turistadas.', query: 'casa de comidas menú del día cerca de Cangas de Onís, Asturias' },
  { id: 'queseria', title: 'Un sitio de quesos y tortos', hint: 'Para picar, compartir y probar de todo.', query: 'quesería cerca de Cangas de Onís, Asturias' },
]
