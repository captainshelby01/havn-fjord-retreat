import { useEnquiry } from '../context/EnquiryContext'
import { enquiryHref, primaryNavigation } from '../data/navigation'

export function SiteFooter() {
  const { openEnquiry } = useEnquiry()

  return (
    <>
      <section className="section section--cta" id="enquire" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta__inner">
            <div>
              <p className="eyebrow eyebrow--dark">Your stay</p>
              <h2 className="cta__title" id="cta-title">
                <span>Plan your</span>
                <em>stay</em>
              </h2>
              <p className="cta__lead">
                Tell us the dates you have in mind and we will come back to you personally within
                twenty-four hours.
              </p>
            </div>
            <div className="cta__actions">
              <button className="button button--filled" type="button" onClick={openEnquiry}>
                Enquire about your stay <span aria-hidden="true">→</span>
              </button>
              <a className="button button--ghost" href="#the-house">
                Explore the house
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer__top">
            <div className="footer__brand">
              <span className="footer__mark">HAVN</span>
              <p>A quiet house between mountain and water.</p>
            </div>
            <nav className="footer__nav" aria-label="Footer navigation">
              {primaryNavigation.map((item) => (
                <a href={item.href} key={item.label}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="footer__contact">
              <span className="footer__label">Enquiries</span>
              <a href={enquiryHref}>stay@havn-retreat.no</a>
              <span className="footer__label">Location</span>
              <p>Sognefjord, Norway</p>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} HAVN Fjord Retreat</span>
            <span>Slow days, long views.</span>
          </div>
        </div>
      </footer>
    </>
  )
}
