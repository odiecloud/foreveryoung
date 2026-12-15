import categories from '../../src/data/bookingCategories.json'

const categorySlugs = new Set(categories.map(category => category.slug))
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const clean = value => typeof value === 'string' ? value.trim() : ''
const json = (body, status) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(value)
  const today = new Date()
  today.setUTCHours(0, 0, 0, 0)
  // A traveler can be one calendar day behind UTC.
  today.setUTCDate(today.getUTCDate() - 1)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value && date >= today
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin')
  if (origin !== new URL(request.url).origin) {
    return json({ error: 'Submit requests from the Forever Young Tours website.' }, 403)
  }
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') {
    return json({ error: 'Expected JSON.' }, 415)
  }
  if (!env.BOOKING_REQUESTS) return json({ error: 'Booking requests are unavailable.' }, 503)

  let data
  try {
    const declaredLength = Number(request.headers.get('Content-Length'))
    if (declaredLength > 12000) return json({ error: 'Request is too large.' }, 413)
    const body = await request.text()
    if (body.length > 12000) return json({ error: 'Request is too large.' }, 413)
    data = JSON.parse(body)
  } catch {
    return json({ error: 'Invalid request.' }, 400)
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return json({ error: 'Invalid request.' }, 400)
  }

  const id = clean(data.id).toLowerCase()
  const category = clean(data.category)
  const name = clean(data.name)
  const email = clean(data.email).toLowerCase()
  const destination = clean(data.destination)
  const departure = clean(data.departure)
  const travelers = Number(data.travelers)
  const days = data.days === '' || data.days == null ? null : Number(data.days)
  const notes = clean(data.notes)
  const tour = clean(data.tour)

  if (!uuid.test(id) || !categorySlugs.has(category) ||
      !name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      !destination || destination.length > 160 || (departure && !validDate(departure)) ||
      !Number.isInteger(travelers) || travelers < 1 || travelers > 500 ||
      (days !== null && (!Number.isInteger(days) || days < 1 || days > 365)) ||
      notes.length > 2000 || tour.length > 160) {
    return json({ error: 'Check your trip and contact details.' }, 400)
  }

  const values = [id, category, name, email, destination, departure || null, travelers, days, notes, tour]
  const fingerprint = Array.from(new Uint8Array(await crypto.subtle.digest(
    'SHA-256', new TextEncoder().encode(JSON.stringify(values)),
  )), byte => byte.toString(16).padStart(2, '0')).join('')

  try {
    const database = env.BOOKING_REQUESTS
    const result = await database.prepare(`
      INSERT INTO booking_requests
        (id, category, name, email, destination, departure, travelers, days, notes, tour, fingerprint)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO NOTHING
    `).bind(...values, fingerprint).run()
    if (result.meta.changes === 0) {
      const existing = await database.prepare('SELECT fingerprint FROM booking_requests WHERE id = ?')
        .bind(id).first()
      if (existing?.fingerprint !== fingerprint) return json({ error: 'Request reference conflicts.' }, 409)
    }
    return json({ reference: id, status: 'received' }, result.meta.changes === 0 ? 200 : 201)
  } catch {
    return json({ error: 'Booking requests are unavailable.' }, 503)
  }
}
