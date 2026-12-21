const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function respond(res, status, body) {
  return res.status(status).json(body)
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return respond(res, 405, { error: 'Method not allowed.' })
  }

  if (!req.headers['content-type']?.includes('application/json')) {
    return respond(res, 415, { error: 'Submit the contact form as JSON.' })
  }

  const body = req.body
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return respond(res, 400, { error: 'The submitted form is invalid.' })
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const subject = typeof body.subject === 'string' ? body.subject.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (
    !name ||
    name.length > 120 ||
    !emailPattern.test(email) ||
    email.length > 254 ||
    !subject ||
    subject.length > 200 ||
    !message ||
    message.length > 5000
  ) {
    return respond(res, 400, { error: 'Check the form fields and try again.' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const recipient = process.env.CONTACT_EMAIL
  const sender = process.env.CONTACT_FROM

  if (!apiKey || !recipient || !sender) {
    console.error('Contact delivery is unavailable: Resend environment variables are missing.')
    return respond(res, 503, { error: 'Email delivery is not configured yet. Please email me directly instead.' })
  }

  let delivery
  try {
    delivery = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `Portfolio contact: ${subject.replace(/[\r\n]+/g, ' ')}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    })
  } catch (error) {
    console.error('Contact email provider request failed.', error)
    return respond(res, 502, { error: 'Your message could not be sent. Please try again or email me directly.' })
  }

  if (!delivery.ok) {
    console.error('Contact email provider rejected the message with status %d.', delivery.status)
    return respond(res, 502, { error: 'Your message could not be sent. Please try again or email me directly.' })
  }

  return respond(res, 200, { ok: true })
}
