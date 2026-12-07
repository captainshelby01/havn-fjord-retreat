import sharp from 'sharp'
import { mkdir, rename } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const sources = {
  exterior:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=88',
  lounge:
    'https://images.pexels.com/photos/30231966/pexels-photo-30231966.jpeg?auto=compress&cs=tinysrgb&w=2400',
  kitchen:
    'https://images.pexels.com/photos/10153053/pexels-photo-10153053.jpeg?auto=compress&cs=tinysrgb&w=2400',
  bedrooms:
    'https://images.pexels.com/photos/19737829/pexels-photo-19737829.jpeg?auto=compress&cs=tinysrgb&w=2400',
  sauna:
    'https://images.pexels.com/photos/36818215/pexels-photo-36818215.jpeg?auto=compress&cs=tinysrgb&w=2400',
  booking:
    'https://images.pexels.com/photos/34719463/pexels-photo-34719463.jpeg?auto=compress&cs=tinysrgb&w=2400',
  waterside:
    'https://images.pexels.com/photos/2690807/pexels-photo-2690807.jpeg?auto=compress&cs=tinysrgb&w=2400',
  fjord:
    'https://images.pexels.com/photos/35671454/pexels-photo-35671454.jpeg?auto=compress&cs=tinysrgb&w=2400',
  housekitchen:
    'https://images.pexels.com/photos/29925933/pexels-photo-29925933.jpeg?auto=compress&cs=tinysrgb&w=2400',
}

const widths = [960, 1440, 1920]
const outputDir = path.join(root, 'public/images')
await mkdir(outputDir, { recursive: true })

async function save(image, file) {
  const temp = `${file}.tmp`
  await image.toFile(temp)
  await rename(temp, file)
}

for (const [name, url] of Object.entries(sources)) {
  const response = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } })
  if (!response.ok) throw new Error(`${name}: ${response.status} ${response.statusText}`)
  const input = Buffer.from(await response.arrayBuffer())

  for (const width of widths) {
    const base = sharp(input).resize({ width, withoutEnlargement: true })
    await save(base.clone().avif({ quality: 52 }), path.join(outputDir, `${name}-${width}.avif`))
    await save(base.clone().webp({ quality: 76 }), path.join(outputDir, `${name}-${width}.webp`))
    await save(base.clone().jpeg({ quality: 78, mozjpeg: true }), path.join(outputDir, `${name}-${width}.jpg`))
  }

  if (name === 'exterior') {
    await save(
      sharp(input).resize({ width: 1200 }).jpeg({ quality: 80, mozjpeg: true }),
      path.join(root, 'public/og-image.jpg'),
    )
  }

  console.log(`prepared ${name}`)
}
