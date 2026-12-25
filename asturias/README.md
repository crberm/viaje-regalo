# Nuestra aventura · Asturias 2027

Web de regalo hecha con React + TypeScript + Vite. Lista para publicar en Vercel.

## Probarla en local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera /dist
```

Para volver a ver la sorpresa desde el principio (el progreso, favoritos y visitados se guardan en el móvil):
añade `?reset` a la dirección, por ejemplo `http://localhost:5173/?reset`, o pulsa «Volver a empezar» al final de la web.

## Publicar en Vercel

1. Sube la carpeta a un repositorio de GitHub (privado, si quieres).
2. En vercel.com → *Add New Project* → importa el repositorio. Vercel detecta Vite solo
   (`npm run build`, carpeta `dist`; ya está en `vercel.json`).
3. Pulsa *Deploy*. La web no necesita claves ni variables de entorno.

La web lleva `noindex`, así que Google no la indexa.

## Fotografías reales

La web ya incluye fotografías reales para los lugares principales, el alojamiento y la gastronomía.
Se cargan desde sus fuentes originales, por lo que necesitan conexión a Internet. Si alguna fuente deja de servir una imagen, el componente muestra automáticamente la ilustración de respaldo.

Las procedencias y páginas de referencia están documentadas en `src/assets/photos/LEEME.md`. Antes de reutilizar la web en un proyecto público o comercial, revisa las condiciones de uso de cada fotografía. También puedes añadir archivos propios en `src/assets/photos/` con el nombre del lugar (`torimbia.jpg`, `hero.webp`, etc.); los archivos locales tienen prioridad sobre las fotos remotas.

Para optimizar fotografías propias: deja los originales en `fotos-originales/` y ejecuta `npm run fotos` (redimensiona a 1800 px y convierte a WebP).

## Qué se edita y dónde

| Qué | Dónde |
|---|---|
| Fechas, cuenta atrás, alojamiento | `src/config.ts` (el alojamiento también se puede editar desde la propia web, solo en ese dispositivo) |
| Lugares del mapa, prioridad, descripciones, coordenadas | `src/data/places.ts` |
| Restaurantes (nombre, precio, enlace…) | `src/data/food.ts` → `RESTAURANTS` |
| Colores y tipografías | `src/styles/base.css` (variables `:root`) |

### Restaurantes
La selección inicial incluye restaurantes, sidrerías y queserías de Avín, Benia de Onís, Cangas de Onís, Tornín y Arenas de Cabrales. También están añadidos como pines en el mapa bajo la categoría «Comer rico». Los precios no publicados se muestran como pendientes de confirmar.
Para añadir otro establecimiento:

```ts
{
  id: 'ejemplo',
  name: 'Nombre del sitio',
  location: 'Pueblo, Asturias',
  cuisine: 'Cocina tradicional',
  priceForTwo: '30–35 € con bebida',
  dishes: ['Fabada', 'Tortos'],
  mapsUrl: 'https://maps.app.goo.gl/…',
}
```

### Mapa
Usa Leaflet + OpenStreetMap (sin API key). El mapa parte de las coordenadas del alojamiento Apartamentos Fuente La Pipa, en Avín. Las coordenadas de los puntos son aproximadas y los enlaces
«Abrir en Google Maps» / «Cómo llegar» buscan cada lugar por su nombre, así que siempre llevan al sitio correcto.
Las prioridades (imprescindible / muy recomendable / si queda cerca) son una propuesta: cámbialas a tu gusto.
