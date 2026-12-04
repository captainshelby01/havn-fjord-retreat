import { Eyebrow, ImageTile, SectionHeading, TextLink } from './primitives'

export function IntroductionSection() {
  return (
    <section className="section section--intro" id="introduction" aria-labelledby="introduction-title">
      <div className="container">
        <div className="intro__grid">
          <div className="intro__copy">
            <SectionHeading
              id="introduction-title"
              eyebrow="A place apart"
              title="An address"
              accent="worth the journey"
              lead="HAVN sits where the mountain falls into the Sognefjord — a single house built for the long view and the quiet hours in between."
              tone="dark"
            />
            <div className="intro__body">
              <p>
                Reached by a narrow road that ends at the water, the house was designed to
                disappear into its setting and open up to it at the same time. From the road it
                reads as dark timber and glass. From inside, every room is a frame for the fjord.
              </p>
              <p>
                It is a place for slow days: coffee as the light crosses the water, a fire lit
                before dusk, and evenings measured by the movement of the mountains rather than
                the clock.
              </p>
            </div>
            <TextLink onClick={() => document.getElementById('the-house')?.scrollIntoView({ behavior: 'smooth' })}>
              Discover the house
            </TextLink>
          </div>

          <figure className="intro__media">
            <ImageTile
              name="fjord"
              alt="Snow-covered fjord at dusk with a small red cabin on the shore and snowy mountains under a soft pink sky"
            />
            <figcaption className="intro__caption">
              <Eyebrow tone="dark" rule={false}>
                Sognefjord · Norway
              </Eyebrow>
              <span>61° 04′ N — 7° 11′ E</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
