import { FloorPlan } from './FloorPlan'
import { Eyebrow, ImageTile, MetaList, SectionHeading } from './primitives'

const facts = [
  { label: 'Bedrooms', value: '4' },
  { label: 'Sleeps', value: '8 guests' },
  { label: 'Area', value: '220 m²' },
  { label: 'Stay', value: 'Entire house' },
]

const amenities = [
  {
    title: 'Wood-burning stove',
    detail: 'A central hearth in the lounge, lit on arrival in colder months.',
  },
  {
    title: 'Eleven metres of glass',
    detail: 'Full-height glazing across the living spaces, facing the fjord.',
  },
  {
    title: 'Private sauna',
    detail: 'Wood-fired cedar sauna with a cold plunge on the terrace.',
  },
  {
    title: 'Architect’s kitchen',
    detail: 'Oak and black stone, with everything needed to cook for eight.',
  },
  {
    title: 'Waterside terrace',
    detail: 'A sheltered deck at the edge of the water, with outdoor seating.',
  },
  {
    title: 'Quiet by design',
    detail: 'No traffic, no neighbours in sight — only the mountain and the water.',
  },
]

export function TheHouseSection() {
  return (
    <section className="section section--house" id="the-house" aria-labelledby="house-title">
      <div className="container">
        <div className="house__intro">
          <div className="house__copy">
            <SectionHeading
              id="house-title"
              eyebrow="The architecture"
              title="Made for"
              accent="the long view"
              lead="A single dark-timber volume set against the mountain, with every room turned toward the water."
              tone="dark"
            />
            <p className="house__body">
              Built around one idea — that the landscape should be the main room — the house
              keeps its structure honest and its materials quiet. Oak, black steel, stone and
              linen are allowed to weather, so the place feels settled rather than styled.
            </p>
            <MetaList items={facts} />
          </div>
          <figure className="house__media">
            <ImageTile
              name="housekitchen"
              alt="Dark walnut kitchen with a pale stone island, warm under-cabinet light and floor-to-ceiling windows overlooking mountains"
              tone="warm"
            />
            <figcaption>
              <Eyebrow tone="dark" rule={false}>
                The kitchen
              </Eyebrow>
              <span>Walnut · stone · mountain view</span>
            </figcaption>
          </figure>
        </div>

        <div className="house__amenities">
          <div className="house__amenities-head">
            <Eyebrow tone="dark">What’s included</Eyebrow>
            <h3>Everything you need. Nothing you don’t.</h3>
          </div>
          <ul className="amenities-grid">
            {amenities.map((item, index) => (
              <li className="amenity" key={item.title} data-reveal style={{ transitionDelay: `${index * 60}ms` }}>
                <span className="amenity__index">0{index + 1}</span>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <FloorPlan />
      </div>
    </section>
  )
}
