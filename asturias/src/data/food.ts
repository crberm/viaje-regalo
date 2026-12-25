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
  { id: 'quesos', name: 'Quesos asturianos', note: 'Gamonéu, Cabrales, Afuega’l Pitu… mejor probar los de la zona.' },
  { id: 'sidra', name: 'Sidra natural asturiana', note: 'La experiencia de verla escanciar y acompañar unas raciones.' },
  { id: 'arroz-leche', name: 'Arroz con leche', note: 'Postre tradicional, a menudo requemado por encima.' },
  { id: 'frixuelos', name: 'Frixuelos y casadielles', note: 'Dulces tradicionales para terminar alguna comida.' },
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
  { id: 'moreno', name: 'Sidrería Restaurante Moreno', location: 'Benia de Onís · muy cerca de Avín', cuisine: 'Sidrería y cocina casera asturiana', priceForTwo: '40–60 € estimados entre dos (20–30 € por persona; supera el objetivo de 40 €)', dishes: ['Fabada', 'cabritu', 'raciones'], mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sidreria+Restaurante+Moreno+Benia+de+Onis' },
  { id: 'bodegon-dobra', name: 'Bodegón del Dobra', location: 'Tornín · zona del río Dobra', cuisine: 'Cocina casera y menú del día', priceForTwo: 'Menú del día mencionado en reseñas; precio actual por confirmar', dishes: ['Menú del día', 'platos caseros'], mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bodegon+del+Dobra+Tornin' },
  { id: 'ribeles', name: 'Sidrería Ribeles', location: 'Arenas de Cabrales', cuisine: 'Sidrería tradicional', priceForTwo: 'Consultar carta', dishes: ['Fabada', 'carnes', 'platos con Cabrales'], mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sidreria+Ribeles+Arenas+de+Cabrales' },
  { id: 'polesu', name: 'Sidrería El Polesu', location: 'Cangas de Onís', cuisine: 'Sidrería en un antiguo llagar', priceForTwo: 'Consultar carta', dishes: ['Cachopo', 'fabada', 'tortos', 'quesos'], mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sidreria+El+Polesu+Cangas+de+Onis' },
  { id: 'vega-redonda', name: 'Sidrería Vega Redonda', location: 'Cangas de Onís · paseo del río Güeña', cuisine: 'Sidrería y cocina asturiana', priceForTwo: 'Consultar carta', dishes: ['Fabada', 'quesos', 'raciones'], mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sidreria+Vega+Redonda+Cangas+de+Onis' },
  { id: 'molin-pedrera', name: 'El Molín de la Pedrera', location: 'Cangas de Onís', cuisine: 'Cocina asturiana algo más elaborada', priceForTwo: 'Consultar carta; puede superar el presupuesto de 40 €', dishes: ['Quesos', 'platos asturianos', 'tarta de queso'], mapsUrl: 'https://www.google.com/maps/search/?api=1&query=El+Molin+de+la+Pedrera+Cangas+de+Onis' },
  { id: 'queseria-vega-ario', name: 'Quesería Vega de Ario', location: 'Benia de Onís', cuisine: 'Productor de queso Gamonéu DOP', priceForTwo: 'Compra/visita: consultar', dishes: ['Gamonéu'], mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Queseria+Vega+de+Ario+Benia+de+Onis' },
  { id: 'finca-prunal', name: 'Quesería Finca La Prunal', location: 'Bobia · Onís', cuisine: 'Quesería y ganadería; posible visita/degustación', priceForTwo: 'Consultar y reservar antes', dishes: ['Gamonéu del Valle'], mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Finca+La+Prunal+Bobia+Onis' },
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
  { id: 'casa-comidas', title: 'Una casa de comidas con menú', hint: 'Cocina casera y platos de cuchara, sin turistadas.', query: 'casa de comidas menú del día cerca de Avín, Onís, Asturias' },
  { id: 'queseria', title: 'Un sitio de quesos y tortos', hint: 'Para picar, compartir y probar de todo.', query: 'quesería cerca de Avín, Onís, Asturias' },
]
