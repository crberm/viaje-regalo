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
for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop()!.replace(/\.[^.]+$/, '')
  PHOTOS[name] = url
}

export function hasPhoto(id: string): boolean {
  return id in PHOTOS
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
  const src = PHOTOS[id]
  return (
    <div className={`photo ${className}`.trim()}>
      <div ref={ref} className="photo-inner">
        {src ? (
          <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" draggable={false} />
        ) : (
          <Scene kind={kind} seed={id} />
        )}
      </div>
    </div>
  )
}
