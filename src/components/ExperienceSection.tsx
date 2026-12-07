import { useState } from 'react'
import { useEnquiry } from '../context/EnquiryContext'
import { Eyebrow, ImageTile, MetaList, SectionHeading, TextLink } from './primitives'

const rituals = [
  {
    index: '01',
    eyebrow: 'In the house',
    title: 'Heat, then cold',
    description:
      'The sauna is wood-fired and slow to warm, which is part of it. Stay until the heat settles in, then step outside to the cold plunge and the blue of the fjord.',
    image: 'sauna',
    tone: 'warm' as const,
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
    tone: 'cool' as const,
    alt: 'Steep dark Norwegian fjord mountains framing a snow-dusted valley and calm water under a warm dusk sky',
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
    tone: 'warm' as const,
    alt: 'Timber-lined lounge with a grey sofa and glass doors opening onto a wooden terrace with a dining table and mountain view',
    caption: 'The lounge · the hearth',
    meta: [
      { label: 'Fire', value: 'Wood-burning stove' },
      { label: 'Company', value: 'Eight at most' },
    ],
  },
]

export function ExperienceSection() {
  const { openEnquiry } = useEnquiry()
  const [season, setSeason] = useState<'winter' | 'summer'>('winter')

  const displayedRituals = rituals.map((ritual, index) => {
    if (index !== 1 || season === 'winter') return ritual
    return {
      ...ritual,
      title: 'The midnight light',
      description:
        'In summer, dusk lingers past eleven. Swim from the waterside terrace, eat outside in the northern light, and watch the fjord turn glassy until morning.',
      image: 'booking',
      alt: 'Sheltered dark-timber waterside terrace overlooking emerald fjord water and green Norwegian mountains in summer',
      caption: 'The fjord · summer',
      meta: [
        { label: 'Light', value: 'Until 23:00' },
        { label: 'Setting', value: 'Waterside terrace' },
      ],
    }
  })

  return (
    <section
      className={`section section--experience section--experience-${season}`}
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <div className="experience__head">
          <SectionHeading
            id="experience-title"
            eyebrow="The experience"
            title="Days"
            accent="without an agenda"
            lead="There is no programme at HAVN. The house and the landscape set the pace, and the hours are yours to spend as you like."
            tone="dark"
          />
          <div className="season-toggle" role="group" aria-label="Preview season">
            <button
              type="button"
              className={season === 'winter' ? 'is-active' : undefined}
              aria-pressed={season === 'winter'}
              onClick={() => setSeason('winter')}
            >
              Winter dusk
            </button>
            <button
              type="button"
              className={season === 'summer' ? 'is-active' : undefined}
              aria-pressed={season === 'summer'}
              onClick={() => setSeason('summer')}
            >
              Summer light
            </button>
          </div>
        </div>

        <div className="experience__rows">
          {displayedRituals.map((ritual, index) => (
            <article
              className={`experience__row${index % 2 === 1 ? ' experience__row--reverse' : ''}`}
              key={ritual.eyebrow}
              data-reveal
            >
              <figure className="experience__media">
                <ImageTile name={ritual.image} alt={ritual.alt} tone={ritual.tone} />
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
          <TextLink onClick={openEnquiry}>Enquire about a stay</TextLink>
        </div>
      </div>
    </section>
  )
}
