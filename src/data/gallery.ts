export type GalleryItem = {
  id: string
  image: string
  label: string
  caption: string
  alt: string
  width: number
  height: number
  tone: 'cool' | 'warm'
  objectPosition?: string
  wide?: boolean
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'arrival',
    image: 'exterior',
    label: 'The arrival',
    caption: 'Dark timber and glass at dusk',
    alt: 'Dark timber house with full-height glass at dusk, lit from within, seen across a lawn beneath a large tree',
    width: 1920,
    height: 1280,
    tone: 'cool',
    wide: true,
  },
  {
    id: 'lounge',
    image: 'lounge',
    label: 'The lounge',
    caption: 'Glass, grey linen and the mountain beyond',
    alt: 'Timber-lined lounge with a grey sofa and glass doors opening onto a wooden terrace with a dining table and mountain view',
    width: 1920,
    height: 1280,
    tone: 'warm',
    wide: true,
  },
  {
    id: 'kitchen',
    image: 'kitchen',
    label: 'The kitchen',
    caption: 'Oak, black stone and warm light',
    alt: 'Pale oak kitchen with a long black-stone island, black countertops and warm under-cabinet lighting',
    width: 1920,
    height: 1280,
    tone: 'warm',
  },
  {
    id: 'bedrooms',
    image: 'bedrooms',
    label: 'The bedrooms',
    caption: 'Four rooms under sloping timber roofs',
    alt: 'Vaulted timber bedroom with a grey linen bed beneath a sloped wooden ceiling and sheer curtains',
    width: 1920,
    height: 1280,
    tone: 'warm',
    objectPosition: 'center 45%',
  },
  {
    id: 'sauna',
    image: 'sauna',
    label: 'The sauna',
    caption: 'Cedar, stone and a small round window',
    alt: 'Cedar-lined sauna with wooden benches, a stone heater and a round window',
    width: 1920,
    height: 1280,
    tone: 'warm',
  },
  {
    id: 'winter',
    image: 'fjord',
    label: 'The fjord at dusk',
    caption: 'Still water, steep peaks and a soft amber sky',
    alt: 'Steep dark Norwegian fjord mountains framing a snow-dusted valley and calm water under a warm dusk sky',
    width: 1920,
    height: 1280,
    tone: 'cool',
    objectPosition: 'center 55%',
  },
  {
    id: 'waterside',
    image: 'waterside',
    label: 'On the water',
    caption: 'A timber pier at the edge of the fjord',
    alt: 'Wooden pier stretching into calm fjord water toward distant Norwegian mountains at sunset',
    width: 1920,
    height: 2880,
    tone: 'warm',
    objectPosition: 'center 60%',
    wide: true,
  },
  {
    id: 'summer',
    image: 'booking',
    label: 'The house in summer',
    caption: 'A timber cabin in a green Norwegian valley',
    alt: 'Dark timber cabin with a turf roof in a green Norwegian valley beneath a wooded mountain',
    width: 1920,
    height: 2878,
    tone: 'cool',
    objectPosition: 'center 45%',
    wide: true,
  },
]
