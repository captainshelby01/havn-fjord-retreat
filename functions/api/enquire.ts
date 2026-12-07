type Env = {
  RESEND_API_KEY?: string
  ENQUIRY_TO_EMAIL?: string
}

type EnquiryPayload = {
  arrival?: string
  departure?: string
  guests?: string
  name?: string
  email?: string
  message?: string
  website?: string
}

export async function onRequestPost(context: { request: Request; env: Env }) {
  try {
    const body = (await context.request.json()) as EnquiryPayload

    if (body.website) {
      return Response.json({ ok: true, reference: 'HAVN-0000' })
    }

    const arrival = String(body.arrival ?? '').trim()
    const departure = String(body.departure ?? '').trim()
    const guests = String(body.guests ?? '').trim()
    const name = String(body.name ?? '').trim()
    const email = String(body.email ?? '').trim()
    const message = String(body.message ?? '').trim()

    if (!arrival || !departure || !guests || !name || !email) {
      return Response.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    if (departure <= arrival) {
      return Response.json({ error: 'Departure must be after arrival.' }, { status: 400 })
    }

    const nights = Math.round(
      (new Date(departure).getTime() - new Date(arrival).getTime()) / (1000 * 60 * 60 * 24),
    )
    if (!Number.isFinite(nights) || nights < 3) {
      return Response.json({ error: 'Minimum stay is 3 nights.' }, { status: 400 })
    }

    const reference = `HAVN-${Math.random().toString(36).slice(2, 6).toUpperCase()}`

    if (context.env.RESEND_API_KEY) {
      const to = context.env.ENQUIRY_TO_EMAIL || 'stay@havn-retreat.no'
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'HAVN Enquiries <enquiries@havn-retreat.no>',
          to: [to],
          reply_to: email,
          subject: `Stay enquiry (${reference}) — ${arrival} to ${departure}`,
          text: [
            `Reference: ${reference}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Dates: ${arrival} to ${departure} (${nights} nights)`,
            `Guests: ${guests}`,
            '',
            message || 'No additional message.',
          ].join('\n'),
        }),
      })

      if (!emailRes.ok) {
        return Response.json({ error: 'Unable to send enquiry right now.' }, { status: 502 })
      }
    }

    return Response.json({ ok: true, reference, nights })
  } catch {
    return Response.json({ error: 'Invalid request payload.' }, { status: 400 })
  }
}
