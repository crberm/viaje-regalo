// Convierte las fotos de /fotos-originales a WebP (máx. 1800 px) en src/assets/photos
import { readdir, mkdir } from 'node:fs/promises'
import { extname, basename } from 'node:path'
import sharp from 'sharp'

const IN = 'fotos-originales'
const OUT = 'src/assets/photos'
await mkdir(OUT, { recursive: true })
const files = (await readdir(IN)).filter((f) => /\.(jpe?g|png|webp|avif|heic)$/i.test(f))
if (!files.length) console.log(`No hay fotos en ${IN}/`)
for (const f of files) {
  const name = basename(f, extname(f))
  await sharp(`${IN}/${f}`).rotate().resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${OUT}/${name}.webp`)
  console.log('✓', name)
}
