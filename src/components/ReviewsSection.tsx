import { reviews, trustPillars } from '../data/reviews'
import { SectionHeading } from './primitives'

export function ReviewsSection() {
  return (
    <section className="section section--reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        {reviews.length > 0 ? (
          <>
            <SectionHeading
              id="reviews-title"
              eyebrow="Guest notes"
              title="What guests"
              accent="have said"
              lead="Real words from people who have stayed at HAVN, with their names and seasons of stay."
              tone="dark"
            />
            <div className="reviews-grid">
              {reviews.map((review) => (
                <blockquote className="review" key={`${review.name}-${review.season}`}>
                  <p>“{review.quote}”</p>
                  <footer>
                    <cite>{review.name}</cite>
                    <span>{review.context} · {review.season}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </>
        ) : (
          <>
            <SectionHeading
              id="reviews-title"
              eyebrow="What to expect"
              title="A stay"
              accent="at HAVN"
              lead="Quiet rooms, long views and a sauna at the end of the day. Here is what the house is built to give you."
              tone="dark"
            />
            <div className="trust-grid">
              {trustPillars.map((pillar, index) => (
                <article className="trust-item" key={pillar.title}>
                  <span className="trust-item__index">0{index + 1}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.detail}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
