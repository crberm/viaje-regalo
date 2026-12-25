import type { CSSProperties, ReactNode } from 'react'
import { Photo } from './Photo'
import type { SceneKind } from './Scene'

interface PolaroidProps {
  id: string
  kind: SceneKind
  alt: string
  caption?: ReactNode
  tilt?: number
  ratio?: string
  tape?: boolean
  className?: string
  children?: ReactNode
}

/** Fotografía con marco tipo Polaroid y trocito de cinta. */
export function Polaroid({ id, kind, alt, caption, tilt = 0, ratio = '4 / 5', tape = true, className = '', children }: PolaroidProps) {
  return (
    <figure className={`polaroid ${className}`.trim()} style={{ '--tilt': `${tilt}deg` } as CSSProperties}>
      {tape && <span className="tape" aria-hidden="true" />}
      <div className="polaroid-img" style={{ aspectRatio: ratio }}>
        <Photo id={id} kind={kind} alt={alt} />
        {children}
      </div>
      {caption && <figcaption className="hand">{caption}</figcaption>}
    </figure>
  )
}
