import { useEnquiry } from '../context/EnquiryContext'
import { Eyebrow, ImageTile, MetaList, SectionHeading, TextLink } from './primitives'

const loungeMeta = [
  { label: 'Area', value: '46 m²' },
  { label: 'Glass', value: '11 metres' },
  { label: 'Fire', value: 'Wood-burning stove' },
]

const rooms = [
  {
    index: '02',
    name: 'The kitchen',
    image: 'kitchen',
    alt: 'Pale oak kitchen with a long black-stone island, black countertops and warm under-cabinet lighting',
    description:
      'An architect’s kitchen made for cooking together. Oak, black stone, and a window that never shows the same view twice.',
    meta: [
      { label: 'Area', value: '34 m²' },
      { label: 'Seats', value: '8 at the island' },
    ],
  },
  {
    index: '03',
    name: 'The bedrooms',
    image: 'bedrooms',
    alt: 'Vaulted timber bedroom with a grey linen bed beneath a sloped wooden ceiling and sheer curtains',
    description:
      'Four quiet rooms under sloping timber roofs. Linen beds, long views, and the sound of water at the edge of sleep.',
    meta: [
      { label: 'Rooms', value: '4' },
      { label: 'Sleeps', value: '8 guests' },
    ],
  },
  {
    index: '04',
    name: 'The sauna',
    image: 'sauna',
    alt: 'Cedar-lined sauna with wooden benches, a stone heater and a round window',
    description:
      'Wood-fired heat and cedar, then the cold blue of the fjord through a small window. Best in the hour before dark.',
    meta: [
      { label: 'Area', value: '12 m²' },
      { label: 'Heat', value: 'Wood-fired' },
    ],
  },
]

export function RoomsSection() {
  const { openEnquiry } = useEnquiry()

  return (
    <section className="section section--rooms" id="rooms" aria-labelledby="rooms-title">
      <div className="container">
        <SectionHeading
          id="rooms-title"
          eyebrow="Rooms and spaces"
          title="Rooms"
          accent="to linger in"
          lead="A handful of rooms, each turned toward the water. Warm materials, deep quiet, and nothing that asks for attention."
          tone="dark"
        />

        <div className="rooms__feature">
          <figure className="rooms__feature-media">
            <ImageTile
              name="lounge"
              alt="Timber-lined lounge with a grey sofa and glass doors opening onto a wooden terrace with a dining table and mountain view"
              tone="warm"
            />
            <figcaption>
              <Eyebrow tone="dark" rule={false}>
                The lounge
              </Eyebrow>
              <span>Timber · glass · mountain view</span>
            </figcaption>
          </figure>

          <div className="rooms__feature-copy">
            <Eyebrow tone="dark">The heart of the house</Eyebrow>
            <h3 className="rooms__feature-title">The lounge</h3>
            <p className="rooms__feature-lead">
              Eleven metres of glass face the landscape beyond. A wood stove, deep sofas, and
              quiet natural materials make a warm place to slow down.
            </p>
            <MetaList items={loungeMeta} />
            <TextLink onClick={openEnquiry}>Enquire about a stay</TextLink>
          </div>
        </div>

        <div className="rooms__grid-head">
          <div>
            <Eyebrow tone="dark">Around the house</Eyebrow>
            <h3>Rooms for every hour.</h3>
          </div>
          <p>
            From the first coffee to the last fire, there is a place in the house for each part
            of the day.
          </p>
        </div>

        <div className="room-grid">
          {rooms.map((room) => (
            <article className="room-card" key={room.name}>
              <ImageTile name={room.image} alt={room.alt} tone="warm" />
              <div className="room-card__body">
                <span className="room-card__index">{room.index}</span>
                <h4>{room.name}</h4>
                <p>{room.description}</p>
                <MetaList items={room.meta} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
