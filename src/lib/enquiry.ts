export type EnquiryData = {
  arrival: string
  departure: string
  guests: string
  name: string
  email: string
  message: string
}

export type EnquiryResult = {
  ok: boolean
  fallback: boolean
  reference?: string
}

export type EnquiryEvent = 'cta_click' | 'start' | 'submit' | 'error' | 'success'

export async function submitEnquiry(data: EnquiryData): Promise<EnquiryResult> {
  try {
    const response = await fetch('/api/enquire', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error(`Enquiry endpoint returned ${response.status}`)
    const body = (await response.json()) as { reference?: string }
    return { ok: true, fallback: false, reference: body.reference }
  } catch {
    openMailClient(data)
    return { ok: false, fallback: true }
  }
}

function openMailClient(data: EnquiryData) {
  const subject = `Stay enquiry — ${data.arrival} to ${data.departure}`
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Arrival: ${data.arrival}`,
    `Departure: ${data.departure}`,
    `Guests: ${data.guests}`,
    '',
    data.message || 'No additional message.',
  ].join('\n')
  window.location.href = `mailto:stay@havn-retreat.no?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

type AnalyticsLayer = { push: (event: Record<string, unknown>) => void }

export function trackEnquiryEvent(action: EnquiryEvent) {
  const layer = (window as Window & { dataLayer?: AnalyticsLayer }).dataLayer
  layer?.push({ event: `enquiry_${action}` })
}
