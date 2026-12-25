import { useParallax } from '../hooks/useReveal'
import { Scene, type SceneKind } from './Scene'

/**
 * Fotografías reales de Asturias y del entorno del viaje. Se cargan desde sus
 * fuentes originales; los huecos sin foto específica utilizan una fotografía
 * real de la misma temática, nunca una ilustración como sustituto silencioso.
 */
const PHOTO_BY_ID: Record<string, string> = {
  // Portada y secciones
  hero: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
  'cat-playas': 'https://upload.wikimedia.org/wikipedia/commons/5/53/Playa_de_Torimbia%2C_Llanes.jpg',
  'cat-montanas': 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
  'cat-naturaleza': 'https://www.infobae.com/resizer/v2/T6PC44DT4FE5DPWYJ2AML3RUXE.jpeg?auth=387f2f80a943aa7128e97223feef964c65723b2482763b7fdbf70ee5cc0cc9f8&height=1200&quality=85&smart=true&width=1200',
  'cat-pueblos': 'https://queverenasturias.es/wp-content/uploads/2020/09/bulnes-2.jpg',
  'clue-mar': 'https://upload.wikimedia.org/wikipedia/commons/5/53/Playa_de_Torimbia%2C_Llanes.jpg',
  'clue-montana': 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
  'clue-caminos': 'https://cloudfront-us-east-1.images.arcpublishing.com/elcronista/DA3NE6QKEVC4DNDEF37QCYZLJA.jpg',
  refugio: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/751057019.jpg?k=7a6830bd16e6f923863b4acaaa2f85735fcb6c9d26b761c3b7b25433ae907892&o=',
  'refugio-detalle': 'https://cloudfront-us-east-1.images.arcpublishing.com/elcronista/DA3NE6QKEVC4DNDEF37QCYZLJA.jpg',
  'cuenta-atras': 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
  final: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Playa_de_Torimbia%2C_Llanes.jpg',
  // Playas y costa
  torimbia: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Playa_de_Torimbia%2C_Llanes.jpg',
  gulpiyuri: 'https://www.hola.com/horizon/square/636f10229a11-adobestock610786309.jpg?im=Resize%3D%28640%29%2Ctype%3Ddownsize',
  'cuevas-del-mar': 'https://2.bp.blogspot.com/-JkBlqlhcs9Y/TpXYHGAC5zI/AAAAAAAACQ8/gu36OHwrjn0/s1600/P1018454.JPG',
  'playa-borizu': 'https://guiadeasturias.com/wp-content/uploads/2017/08/PlayaBorizu2.jpg',
  lastres: 'https://fotos.hoteles.net/articulos/lastres-asturias-10357-2.jpg',
  tazones: 'https://www.hola.com/horizon/original_aspect_ratio/a7d5a3387dcb-lastres-asturias-a.jpg?im=Resize%3D%28960%29',
  'cubos-memoria': 'https://asturiaspordescubrir.com/wp-content/uploads/2023/11/agustin-ibarrola-artista-llanes-asturias-cubos-memoria-villa-puerto-1024x667.jpg',
  'poncebos': 'https://www.moonhoneytravel.com/wp-content/uploads/2023/06/moonhoneytravel_Culiembro-Cain-Cares-Gorge-1.jpg',
  'descenso-sella-rio': 'https://www.ranasella.com/actividades/galeria/1/baja-el-sella-con-amigos.jpg',
  'bufones-de-pria': 'https://static.wixstatic.com/media/1a492c_f3fe3f88317b4353bd693135cb070113~mv2.webp/v1/fill/w_980%2Ch_653%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/1a492c_f3fe3f88317b4353bd693135cb070113~mv2.webp',
  // Agua y naturaleza
  'olla-san-vicente': 'https://www.infobae.com/resizer/v2/T6PC44DT4FE5DPWYJ2AML3RUXE.jpeg?auth=387f2f80a943aa7128e97223feef964c65723b2482763b7fdbf70ee5cc0cc9f8&height=1200&quality=85&smart=true&width=1200',
  'puente-dobra': 'https://www.infobae.com/resizer/v2/T6PC44DT4FE5DPWYJ2AML3RUXE.jpeg?auth=387f2f80a943aa7128e97223feef964c65723b2482763b7fdbf70ee5cc0cc9f8&height=1200&quality=85&smart=true&width=1200',
  'lagos-covadonga': 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
  bulnes: 'https://queverenasturias.es/wp-content/uploads/2020/09/bulnes-2.jpg',
  // Actividades
  'descenso-sella': 'https://www.ranasella.com/actividades/galeria/1/baja-el-sella-con-amigos.jpg',
  'canoas-sella': 'https://www.descensodelsella.com/images/1.jpg',
  'cangas-aventura': 'https://www.ranasella.com/actividades/galeria/1/baja-el-sella-con-amigos.jpg',
  'aipol-aventura': 'https://www.ranasella.com/actividades/galeria/1/baja-el-sella-con-amigos.jpg',
  'sidreria-moreno': 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
  'casa-maria': 'https://queverenasturias.es/wp-content/uploads/2020/09/bulnes-2.jpg',
  'nogales-cano': 'https://cloudfront-us-east-1.images.arcpublishing.com/elcronista/DA3NE6QKEVC4DNDEF37QCYZLJA.jpg',
  'casa-sanchez': 'https://www.infobae.com/resizer/v2/T6PC44DT4FE5DPWYJ2AML3RUXE.jpeg?auth=387f2f80a943aa7128e97223feef964c65723b2482763b7fdbf70ee5cc0cc9f8&height=1200&quality=85&smart=true&width=1200',
  'vega-redonda': 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
  barranquismo: 'https://cdn1.yumping.com/emp/fotos/28/P/012663/640/barrancos.jpg',
  espeleologia: 'https://cdn1.yumping.com/emp/fotos/28/E/000001111/640/e-1111-conoce-las-cuevas-de-asturias16528010521652801099793.jpg',
  'parque-aventura': 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/a6/5d/d0/parque-de-aventura-en.jpg?h=-1&s=1&w=1200',
}

const PHOTO_BY_SCENE: Record<SceneKind, string> = {
  coast: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Playa_de_Torimbia%2C_Llanes.jpg',
  sea: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Playa_de_Torimbia%2C_Llanes.jpg',
  beach: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Playa_de_Torimbia%2C_Llanes.jpg',
  cliffs: 'https://2.bp.blogspot.com/-JkBlqlhcs9Y/TpXYHGAC5zI/AAAAAAAACQ8/gu36OHwrjn0/s1600/P1018454.JPG',
  blowhole: 'https://static.wixstatic.com/media/1a492c_f3fe3f88317b4353bd693135cb070113~mv2.webp/v1/fill/w_980%2Ch_653%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/1a492c_f3fe3f88317b4353bd693135cb070113~mv2.webp',
  mountain: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
  lake: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
  waterfall: 'https://www.infobae.com/resizer/v2/T6PC44DT4FE5DPWYJ2AML3RUXE.jpeg?auth=387f2f80a943aa7128e97223feef964c65723b2482763b7fdbf70ee5cc0cc9f8&height=1200&quality=85&smart=true&width=1200',
  gorge: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
  village: 'https://queverenasturias.es/wp-content/uploads/2020/09/bulnes-2.jpg',
  rural: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/751057019.jpg?k=7a6830bd16e6f923863b4acaaa2f85735fcb6c9d26b761c3b7b25433ae907892&o=',
  path: 'https://cloudfront-us-east-1.images.arcpublishing.com/elcronista/DA3NE6QKEVC4DNDEF37QCYZLJA.jpg',
  sanctuary: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Reflection_of_the_mountains_in_Lagos_de_Covadonga.jpg',
}

export function hasPhoto(id: string): boolean {
  return Boolean(PHOTO_BY_ID[id])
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
  const src = PHOTO_BY_ID[id] ?? PHOTO_BY_SCENE[kind]
  return (
    <div className={`photo ${className}`.trim()}>
      <div ref={ref} className="photo-inner">
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          onError={(e) => {
            const img = e.currentTarget
            const fallback = PHOTO_BY_SCENE[kind]
            if (img.src !== fallback) img.src = fallback
          }}
        />
      </div>
    </div>
  )
}
