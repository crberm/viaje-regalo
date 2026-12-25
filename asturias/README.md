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

## Poner las fotos (importante)

La web **no incluye fotografías**: no se pueden inventar ni descargar sin comprobar su licencia.
Mientras tanto, cada hueco muestra una ilustración de paisaje con la paleta de la web.

Para sustituirlas, copia las fotos en `src/assets/photos/` con el nombre del hueco
(`hero.jpg`, `torimbia.jpg`, …). Lista completa en `src/assets/photos/LEEME.md`.
En cuanto exista el archivo, la foto reemplaza a la ilustración, sin tocar código.

Para optimizarlas automáticamente: deja los originales en `fotos-originales/` y ejecuta

```bash
npm run fotos
```

(redimensiona a 1800 px y convierte a WebP en `src/assets/photos/`).

Fotos con licencia libre: Wikimedia Commons, Unsplash o Pexels. Las del alojamiento, solo si son verificadas
(la web las marca como «Imagen ilustrativa del entorno»).

## Qué se edita y dónde

| Qué | Dónde |
|---|---|
| Fechas, cuenta atrás, alojamiento | `src/config.ts` (el alojamiento también se puede editar desde la propia web, solo en ese dispositivo) |
| Lugares del mapa, prioridad, descripciones, coordenadas | `src/data/places.ts` |
| Restaurantes (nombre, precio, enlace…) | `src/data/food.ts` → `RESTAURANTS` |
| Colores y tipografías | `src/styles/base.css` (variables `:root`) |

### Restaurantes
No hay ninguno inventado. Mientras `RESTAURANTS` esté vacío se enseñan tres huecos con búsquedas en Google Maps.
Cuando tengas un sitio verificado:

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
Usa Leaflet + OpenStreetMap (sin API key). Las coordenadas son aproximadas (±1 km) y los enlaces
«Abrir en Google Maps» / «Cómo llegar» buscan cada lugar por su nombre, así que siempre llevan al sitio correcto.
Las prioridades (imprescindible / muy recomendable / si queda cerca) son una propuesta: cámbialas a tu gusto.
