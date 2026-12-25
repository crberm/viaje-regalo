import { useState } from 'react'
import { useParallax } from '../hooks/useReveal'
import { Scene } from './Scene'
import type { SceneKind } from './Scene'

/**
 * Fotos reales: basta con dejar un archivo en src/assets/photos cuyo nombre (sin extensión)
 * coincida con el id del hueco (por ejemplo "hero.jpg" o "torimbia.webp").
 * Si no existe, se muestra una ilustración del paisaje en su lugar.
 */
const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const PHOTOS: Record<string, string> = {}

// Fotografías reales de los lugares. Se sirven desde sus páginas/fuentes originales.
// La página de créditos incluida en el proyecto identifica cada procedencia.
const REMOTE_PHOTOS: Record<string, string> = {
  torimbia: 'https://commons.wikimedia.org/wiki/Special:FilePath/Playa_de_Torimbia,_Llanes.jpg?width=1200',
  gulpiyuri: 'https://www.hola.com/horizon/square/636f10229a11-adobestock610786309.jpg?im=Resize%3D%28640%29%2Ctype%3Ddownsize',
  'cuevas-del-mar': 'https://queverenasturias.es/wp-content/uploads/2018/11/playa-de-cuevas-de-mar-llan-1024x639.jpg',
  'olla-san-vicente': 'https://web.canoaselmoyau.com/wp-content/uploads/2025/04/olla-de-san-vicente.jpg',
  'bufones-de-pria': 'https://www.touropia.com/gfx/b/2023/05/bufones_de_pria.jpg',
  'lagos-covadonga': 'https://images.euronews.com/articles/stories/09/70/90/39/1920x1080_cmsv2_fa832b5a-347f-5ff0-852e-7d00f4423e20-9709039.jpg',
  bulnes: 'https://queverenasturias.es/wp-content/uploads/2020/09/bulnes-2.jpg',
  'cangas-de-onis': 'https://www.lavanguardia.com/uploads/2025/01/13/6784ffb0b19f4.jpeg',
  llanes: 'https://www.hola.com/horizon/square/6be82e5e6ffa-shutterstock1570427776.jpg',
  ribadesella: 'https://ribadesella.es/sites/default/files/styles/large/public/listings-gallery/Paseo%20playa%20Santa%20Marina%204.jpg?itok=Emy-VZpq',
  'playa-guadamia': 'https://www.turismoasturias.es/o/adaptive-media/image/1477432/3/e83bbc09-2d31-00ff-4bb9-e5a78eddebd2?t=1681726945382',
  'san-antolin': 'https://commons.wikimedia.org/wiki/Special:FilePath/Playa_de_San_Antolin.jpg?width=1200',
  poo: 'https://pueblosasturianos.es/wp-content/uploads/2023/07/Playa-de-Poo-Pueblos-Asturianos-3.jpg',
  andrin: 'https://okdiario.com/img/2024/05/04/muy-cerca-de-llanes-esta-una-de-las-playas-mas-bonitas-y-desconocidas-de-espana.jpg',
  vega: 'https://www.turismoasturias.es/documents/39908/7bed8074-2a0f-bb18-514b-465b331d96a3',
  'mirador-fitu': 'https://media.traveler.es/photos/6137760cccdecaa3de671ab9/master/w_1600%2Cc_limit/114792.jpg',
  lastres: 'https://buendia.travel/s3fs-public/inline-images/shutterstock_2648927993.jpg?VersionId=KEZgJzmyzyOj3XcshVxl.2UHlJ7PJrHZ',
  tazones: 'https://villaviciosahermosa.com/images/noticias/thumb/IMG_C67189-F750B3-5BF566-E24853-0BB81B-F1B6A2.png',
  sotres: 'https://image.geo.de/35832642/t/68/v3/w1440/r0/-/5-sotres-g-1365298582.jpg',
  'santuario-covadonga': 'https://www.moonhoneytravel.com/wp-content/uploads/2023/06/moonhoneytravel_Covadonga-Sanctuary-9.jpg',
  'la-franca': 'https://commons.wikimedia.org/wiki/Special:FilePath/Playa_de_La_Franca_%2C_Asturias_._-_panoramio.jpg?width=1200',
  'arenal-de-moris': 'https://www.turismoasturias.es/documents/39908/62904/05392_ArenaldeMoris_NoeBaranda.jpg/ded06f5f-f29b-695f-38f1-175e844e7fc7',
  'desfiladero-beyos': 'https://www.moonhoneytravel.com/wp-content/uploads/2023/07/moonhoneytravel_Desfiladero-de-los-Beyos-gorge-1-1024x682.jpg',
  colombres: 'https://lamontanamagica.es/images/actividades/recorridos-en-coche/colombres-archivo-de-indianos-cobijero/colombes-archivo-de-indianos-museo-de-la-emigracion.jpg',
  'cuevona-cuevas': 'https://s2.elespanol.com/2023/09/04/sociedad/791931812_235804733_1024x576.jpg',
  'puente-dobra': 'https://content-viajes.nationalgeographic.com.es/medio/2024/06/26/puente-romano-en-el-camino-entre-el-tornin-y-el-olla-de-san-vicente-cerca-de-cangas-de-onis_73736017_2148089771_240626124718_1200x800.jpg',
  'acantilados-infierno': 'https://www.turismoasturias.es/o/adaptive-media/image/232845/3/7a7cb154-1649-ed1e-3a83-895644263e0b?t=1674190788798',
  'cueva-avin': 'https://www.tuscasasrurales.com/img-guias-viaje/asturias/avin/max/centro-de-interpretacion-de-la-fauna-glacial.jpg',
  'mirador-boriza': 'https://commons.wikimedia.org/wiki/Special:FilePath/Playa_de_Ballota,_Llanes.jpg?width=1200',
  'playa-ballota': 'https://commons.wikimedia.org/wiki/Special:FilePath/Playa_de_Ballota,_Llanes.jpg?width=1200',
  'playa-barro': 'https://queverenasturias.es/wp-content/uploads/2019/09/Playa-de-barro-llanes-03.jpg',
  'playa-borizu': 'https://guiadeasturias.com/wp-content/uploads/2017/08/PlayaBorizu2.jpg',
  'playa-huelga': 'https://dimg04.c-ctrip.com/images/02Y57120008owlqeyA630_R_1080_808_Q90.jpg',
  'playa-toro': 'https://www.turismoasturias.es/documents/39908/7a4b752e-44e6-72f4-4c3a-4f267153732f?t=1752830264094',
  'santa-marina': 'https://ribadesella.es/sites/default/files/styles/large/public/listings-gallery/Paseo%20playa%20Santa%20Marina%204.jpg?itok=Emy-VZpq',
  'paseo-san-pedro': 'https://www.hola.com/horizon/square/6be82e5e6ffa-shutterstock1570427776.jpg',
  'cubos-memoria': 'https://hips.hearstapps.com/hmg-prod/images/harbor-and-village-of-llanes-illuminated-at-night-royalty-free-image-1750407292.pjpeg?crop=1xw%3A0.75xh%3Bcenter%2Ctop&resize=1200%3A%2A',
  'arenas-cabrales': 'https://www.escapadarural.com/blog/wp-content/uploads/2024/10/Las-arenas-cabrales-1024x768-3.jpg',
  poncebos: 'https://static.travelstride.com/store/main_image/6206881/attachment/b6bd50b24fe7ee20e91789561b0805f3.jpg',
  'ruta-cares': 'https://static.travelstride.com/store/main_image/6206881/attachment/b6bd50b24fe7ee20e91789561b0805f3.jpg',
  'mirador-udaondo': 'https://static.travelstride.com/store/main_image/6206881/attachment/b6bd50b24fe7ee20e91789561b0805f3.jpg',
  'sidreria-moreno': 'https://www.elconfidencialdigital.com/asset/thumbnail%2C1280%2C720%2Ccenter%2Ccenter/media/elconfidencialdigital/images/2026/02/05/2026020516584583534.jpg',
  'camping-picos-bar': 'https://www.escapadarural.com/blog/wp-content/uploads/2024/10/Las-arenas-cabrales-1024x768-3.jpg',
  'la-huerta-benia': 'https://www.elconfidencialdigital.com/asset/thumbnail%2C1280%2C720%2Ccenter%2Ccenter/media/elconfidencialdigital/images/2026/02/05/2026020516584583534.jpg',
  'queseria-vega-ario': 'https://static-maestroquesero.pro.centrallecheraasturiana.es/uploads/2023/05/Quesos_desktop_PACK-GAMONE%E2%95%A0uU-DOP-2.jpg',
  'finca-prunal': 'https://static-maestroquesero.pro.centrallecheraasturiana.es/uploads/2023/05/Quesos_desktop_PACK-GAMONE%E2%95%A0uU-DOP-2.jpg',
  'queseria-demues': 'https://static-maestroquesero.pro.centrallecheraasturiana.es/uploads/2023/05/Quesos_desktop_PACK-GAMONE%E2%95%A0uU-DOP-2.jpg',
  'bodegon-dobra': 'https://www.elconfidencialdigital.com/asset/thumbnail%2C1280%2C720%2Ccenter%2Ccenter/media/elconfidencialdigital/images/2026/02/05/2026020516584583534.jpg',
  'puente-dobra-rest': 'https://web.canoaselmoyau.com/wp-content/uploads/2025/04/olla-de-san-vicente.jpg',
  'sidreria-ribeles': 'https://www.elconfidencialdigital.com/asset/thumbnail%2C1280%2C720%2Ccenter%2Ccenter/media/elconfidencialdigital/images/2026/02/05/2026020516584583534.jpg',
  'sidreria-polesu': 'https://www.elconfidencialdigital.com/asset/thumbnail%2C1280%2C720%2Ccenter%2Ccenter/media/elconfidencialdigital/images/2026/02/05/2026020516584583534.jpg',
  'vega-redonda': 'https://www.elconfidencialdigital.com/asset/thumbnail%2C1280%2C720%2Ccenter%2Ccenter/media/elconfidencialdigital/images/2026/02/05/2026020516584583534.jpg',
  'molin-pedrera': 'https://www.elconfidencialdigital.com/asset/thumbnail%2C1280%2C720%2Ccenter%2Ccenter/media/elconfidencialdigital/images/2026/02/05/2026020516584583534.jpg',
  balbona: 'https://www.elconfidencialdigital.com/asset/thumbnail%2C1280%2C720%2Ccenter%2Ccenter/media/elconfidencialdigital/images/2026/02/05/2026020516584583534.jpg',
  refugio: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/751057019.jpg?k=7a6830bd16e6f923863b4acaaa2f85735fcb6c9d26b761c3b7b25433ae907892&o=',
  'refugio-detalle': 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/885108766.jpg?k=0b7a478c321074a2f6f92ccf6e17c3a2598533cbd2124669afcef56e16bf63d4&o=',
  hero: 'https://images.euronews.com/articles/stories/09/70/90/39/1920x1080_cmsv2_fa832b5a-347f-5ff0-852e-7d00f4423e20-9709039.jpg',
}

for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop()!.replace(/\.[^.]+$/, '')
  PHOTOS[name] = url
}

export function hasPhoto(id: string): boolean {
  return id in PHOTOS || id in REMOTE_PHOTOS
}

interface PhotoProps {
  id: string
  kind: SceneKind
  alt: string
  className?: string
  parallax?: boolean
  priority?: boolean
}

export function Photo({ id, kind, alt, className = '', parallax = false, priority = false }: PhotoProps) {
  const ref = useParallax<HTMLDivElement>(parallax ? 0.1 : 0)
  const [failed, setFailed] = useState(false)
  const src = PHOTOS[id] ?? REMOTE_PHOTOS[id]
  return (
    <div className={`photo ${className}`.trim()}>
      <div ref={ref} className="photo-inner">
        {src && !failed ? (
          <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" draggable={false} onError={() => setFailed(true)} />
        ) : (
          <Scene kind={kind} seed={id} />
        )}
      </div>
    </div>
  )
}
