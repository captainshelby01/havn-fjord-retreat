import { useEffect, useRef, useState, type FormEvent } from 'react'
import { setBackgroundInert } from '../lib/a11y'
import { submitEnquiry, trackEnquiryEvent } from '../lib/enquiry'

type Props = {
  open: boolean
  onClose: () => void
}

const NIGHTLY_RATE_EUR = 480
const MINIMUM_NIGHTS = 3

export function EnquiryDrawer({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null)
  const firstFieldRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error' | 'success'>('idle')
  const [arrival, setArrival] = useState('')
  const [departure, setDeparture] = useState('')
  const [error, setError] = useState('')
  const [reference, setReference] = useState<string | null>(null)
  const [fallback, setFallback] = useState(false)

  const nights =
    arrival && departure && departure > arrival
      ? Math.round((new Date(departure).getTime() - new Date(arrival).getTime()) / (1000 * 60 * 60 * 24))
      : 0

  useEffect(() => {
    if (!open) return

    setStatus('idle')
    setArrival('')
    setDeparture('')
    setError('')
    setReference(null)
    setFallback(false)
    triggerRef.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setBackgroundInert(true)
    firstFieldRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
      )
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      setBackgroundInert(false)
      document.removeEventListener('keydown', onKeyDown)
      triggerRef.current?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const clearInvalid = () =>
      form.querySelectorAll('[aria-invalid]').forEach((field) => field.removeAttribute('aria-invalid'))
    const markInvalid = (message: string, field: Element | RadioNodeList | null) => {
      setError(message)
      setStatus('error')
      trackEnquiryEvent('error')
      if (field instanceof HTMLElement) {
        field.setAttribute('aria-invalid', 'true')
        field.focus()
      }
    }

    if (status === 'submitting') return
    clearInvalid()
    if (!form.checkValidity()) {
      const invalid = form.querySelector(':invalid')
      markInvalid('Please complete the required fields.', invalid)
      return
    }

    const data = new FormData(form)
    const arrivalVal = String(data.get('arrival') ?? '')
    const departureVal = String(data.get('departure') ?? '')
    if (departureVal && arrivalVal && departureVal <= arrivalVal) {
      markInvalid('Departure needs to be after arrival.', form.elements.namedItem('departure'))
      return
    }
    if (nights > 0 && nights < MINIMUM_NIGHTS) {
      markInvalid(`Minimum stay is ${MINIMUM_NIGHTS} nights.`, form.elements.namedItem('departure'))
      return
    }
    if (String(data.get('website') ?? '')) return

    clearInvalid()
    setStatus('submitting')
    trackEnquiryEvent('submit')
    const result = await submitEnquiry({
      arrival: arrivalVal,
      departure: departureVal,
      guests: String(data.get('guests') ?? ''),
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    })
    setReference(result.reference ?? null)
    setFallback(result.fallback)
    setStatus('success')
    trackEnquiryEvent('success')
  }

  return (
    <div className="enquiry">
      <div
        className="enquiry__backdrop"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      />
      <div
        className="enquiry__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        ref={panelRef}
      >
        <button className="enquiry__close" type="button" aria-label="Close enquiry form" onClick={onClose}>
          ×
        </button>

        {status === 'success' ? (
          <div className="enquiry__success">
            <p className="eyebrow eyebrow--dark">{fallback ? 'Enquiry ready' : 'Enquiry sent'}</p>
            <h2 id="enquiry-title">Thank you.</h2>
            <p>
              {fallback
                ? 'Your email app should open with the details filled in. Send it and we will come back to you personally within twenty-four hours.'
                : 'We have your enquiry and will come back to you personally within twenty-four hours.'}
            </p>
            {reference && <p className="enquiry__reference">Reference: {reference}</p>}
            <p className="enquiry__fallback">
              It did not open? Email us directly at{' '}
              <a href="mailto:stay@havn-retreat.no">stay@havn-retreat.no</a>.
            </p>
            <button className="button button--ghost" type="button" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow eyebrow--dark">Your stay</p>
            <h2 id="enquiry-title">Enquire about a stay</h2>
            <p className="enquiry__note">
              This is an enquiry, not an instant reservation. We reply within twenty-four hours.
            </p>

            <form onSubmit={onSubmit}>
              <div className="enquiry__row">
                <label>
                  <span>Arrival</span>
                  <input
                    ref={firstFieldRef}
                    type="date"
                    name="arrival"
                    value={arrival}
                    onChange={(e) => setArrival(e.target.value)}
                    required
                    onFocus={() => trackEnquiryEvent('start')}
                  />
                </label>
                <label>
                  <span>Departure</span>
                  <input
                    type="date"
                    name="departure"
                    min={arrival || undefined}
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                    required
                  />
                </label>
              </div>

              {nights > 0 && (
                <div className="enquiry__estimate" aria-live="polite">
                  <span>
                    {nights} {nights === 1 ? 'night' : 'nights'}
                  </span>
                  <span>
                    {nights < MINIMUM_NIGHTS
                      ? `Minimum stay is ${MINIMUM_NIGHTS} nights`
                      : `Est. €${(nights * NIGHTLY_RATE_EUR).toLocaleString('en-US')} (€${NIGHTLY_RATE_EUR}/night)`}
                  </span>
                </div>
              )}

              <label>
                <span>Guests</span>
                <select name="guests" defaultValue="2" required>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                    <option value={count} key={count}>
                      {count} {count === 1 ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>Name</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>

              <label>
                <span>Email</span>
                <input type="email" name="email" autoComplete="email" required />
              </label>

              <label>
                <span>Anything else?</span>
                <textarea name="message" rows={4} />
              </label>

              <label className="enquiry__consent">
                <input type="checkbox" name="consent" required />
                <span>I agree to my details being used to reply to this enquiry.</span>
              </label>

              <div className="enquiry__honeypot" aria-hidden="true">
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              {status === 'error' && (
                <p className="enquiry__error" role="alert" id="enquiry-error">
                  {error}
                </p>
              )}

              <button className="button button--filled" type="submit" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Sending enquiry…' : 'Send enquiry'}{' '}
                <span aria-hidden="true">→</span>
              </button>
            </form>

            <p className="enquiry__fallback">
              Prefer email? <a href="mailto:stay@havn-retreat.no">stay@havn-retreat.no</a>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
