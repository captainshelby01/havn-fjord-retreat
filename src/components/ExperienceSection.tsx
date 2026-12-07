import { Eyebrow, ImageTile, MetaList, SectionHeading, TextLink } from './primitives'

const rituals = [
  {
    index: '01',
    eyebrow: 'In the house',
    title: 'Heat, then cold',
    description:
      'The sauna is wood-fired and slow to warm, which is part of it. Stay until the heat settles in, then step outside to the cold plunge and the blue of the fjord.',
    image: 'sauna',
    alt: 'Cedar-lined sauna with wooden benches, a stone heater and a round window',
    caption: 'The sauna · wood-fired',
    meta: [
      { label: 'Heat', value: 'Wood-fired cedar' },
      { label: 'Ritual', value: 'Cold plunge on the terrace' },
    ],
  },
  {
    index: '02',
    eyebrow: 'On the water',
    title: 'The long morning',
    description:
      'Light arrives slowly here. Coffee on the terrace, a walk down to the water, and the particular quiet that comes before the day has properly begun.',
    image: 'fjord',
    alt: 'Snow-covered fjord at dusk with a small red cabin on the shore and snowy mountains under a soft pink sky',
    caption: 'The fjord · Sognefjord',
    meta: [
      { label: 'Start', value: 'First light' },
      { label: 'Setting', value: 'The water’s edge' },
    ],
  },
  {
    index: '03',
    eyebrow: 'After dark',
    title: 'Evenings by the fire',
    description:
      'A fire lit before dusk, something cooking slowly, and the mountains losing their edges one shade at a time. There is nowhere else to be.',
    image: 'lounge',
    alt: 'Timber-lined lounge with a grey sofa and glass doors opening onto a wooden terrace with a dining table and mountain view',
    caption: 'The lounge · the hearth',
    meta: [
      { label: 'Fire', value: 'Wood-burning stove' },
      { label: 'Company', value: 'Eight at most' },
    ],
  },
]

export function ExperienceSection() {
  return (
    <section className="section section--experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          id="experience-title"
          eyebrow="The experience"
          title="Days"
          accent="without an agenda"
          lead="There is no programme at HAVN. The house and the landscape set the pace, and the hours are yours to spend as you like."
          tone="dark"
        />

        <div className="experience__rows">
          {rituals.map((ritual, index) => (
            <article
              className={`experience__row${index % 2 === 1 ? ' experience__row--reverse' : ''}`}
              key={ritual.title}
            >
              <figure className="experience__media">
                <ImageTile name={ritual.image} alt={ritual.alt} />
                <figcaption>
                  <Eyebrow tone="dark" rule={false}>
                    {ritual.caption}
                  </Eyebrow>
                </figcaption>
              </figure>

              <div className="experience__copy">
                <Eyebrow tone="dark">{ritual.eyebrow}</Eyebrow>
                <h3 className="experience__title">{ritual.title}</h3>
                <p className="experience__description">{ritual.description}</p>
                <MetaList items={ritual.meta} />
              </div>
            </article>
          ))}
        </div>

        <div className="experience__outro">
          <p>No schedule, no host, no reason to be anywhere else.</p>
          <TextLink href="mailto:stay@havn-retreat.no?subject=Stay%20enquiry">
            Enquire about a stay
          </TextLink>
        </div>
      </div>
    </section>
  )
}
