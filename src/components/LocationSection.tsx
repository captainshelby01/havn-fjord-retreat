import { areaMapUrl, locationFacts, locationNotes } from '../data/location'
import { FjordConditions } from './FjordConditions'
import { Eyebrow, MetaList, SectionHeading } from './primitives'

export function LocationSection() {
  return (
    <section className="section section--location" id="location" aria-labelledby="location-title">
      <div className="container">
        <SectionHeading
          id="location-title"
          eyebrow="Finding HAVN"
          title="Off the"
          accent="beaten road"
          lead="The house is deliberately hard to stumble upon. That is part of its quiet — and worth knowing before you set out."
          tone="dark"
        />

        <div className="location__intro">
          <div className="location__copy">
            <p>
              HAVN sits on the Sognefjord, where the mountain falls straight into deep water.
              Guests usually arrive by car, taking the last road down to the shore with the
              fjord opening up ahead of them.
            </p>
            <p>
              We do not publish a pin at the door. Once your stay is confirmed, we send precise
              directions, parking information and check-in details — including what to expect on
              the road in winter.
            </p>
            <a className="inline-link" href={areaMapUrl} target="_blank" rel="noreferrer">
              Open the area in Google Maps <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="location__panel" data-reveal>
            <Eyebrow tone="dark">At a glance</Eyebrow>
            <MetaList items={locationFacts} />
            <FjordConditions />
          </div>
        </div>

        <div className="location__notes">
          {locationNotes.map((note, index) => (
            <article className="location__note" key={note.label} data-reveal style={{ transitionDelay: `${index * 80}ms` }}>
              <span className="location__index">0{index + 1}</span>
              <Eyebrow tone="dark" rule={false}>
                {note.label}
              </Eyebrow>
              <h3>{note.title}</h3>
              <p>{note.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
