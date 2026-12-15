import { useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import categories from '../data/bookingCategories.json'

const field = 'mt-1 block w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-slate-900'
const button = 'inline-flex rounded-full bg-sky-800 px-5 py-3 font-semibold text-white hover:bg-sky-900 disabled:opacity-60'

function BookingRequest({ category, tour }) {
  const [state, setState] = useState({ status: 'idle' })
  const request = useRef(null)
  const sending = useRef(false)
  const today = new Date()
  const minDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-')

  async function submit(event) {
    event.preventDefault()
    if (sending.current) return
    const values = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)))
    if (request.current?.values !== values) {
      request.current = { values, id: crypto.randomUUID() }
    }

    sending.current = true
    setState({ status: 'sending' })
    try {
      const response = await fetch('/api/booking-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...JSON.parse(values), category: category.slug, tour, id: request.current.id }),
      })
      if (!response.ok) throw new Error('Request failed')
      const receipt = await response.json()
      if (receipt.reference !== request.current.id) throw new Error('Missing receipt')
      setState({ status: 'received', reference: receipt.reference })
    } catch {
      setState({ status: 'error' })
    } finally {
      sending.current = false
    }
  }

  if (state.status === 'received') {
    return (
      <section className="rounded-2xl border border-teal-300 bg-teal-50 p-6" role="status">
        <h2 className="text-xl font-bold">Request received</h2>
        <p className="mt-2">Save your reference <strong className="break-all">{state.reference}</strong>.</p>
        <p className="mt-2">Forever Young Tours will review your request and contact you with availability and pricing.</p>
      </section>
    )
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-2xl font-bold">Request this trip</h2>
      {tour && <p className="mt-2">Selected tour {tour}</p>}
      <p className="mb-5 mt-2 text-slate-600">We’ll use these details to prepare a quote. Reservations are confirmed separately.</p>
      <fieldset disabled={state.status === 'sending'} className="grid gap-4 sm:grid-cols-2">
        <label>Full name<input className={field} name="name" autoComplete="name" required maxLength={120} /></label>
        <label>Email<input className={field} name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Destination or route<input className={field} name="destination" required maxLength={160} defaultValue={tour} /></label>
        <label>Travelers<input className={field} name="travelers" type="number" min="1" max="500" step="1" defaultValue="1" required /></label>
        <label>Preferred departure<input className={field} name="departure" type="date" min={minDate} /></label>
        <label>Trip length in days<input className={field} name="days" type="number" min="1" max="365" step="1" /></label>
        <label className="sm:col-span-2">Budget, currency and trip preferences
          <textarea className={field} name="notes" rows="4" maxLength={2000} />
        </label>
        <p className="text-sm text-slate-600 sm:col-span-2">
          See our <Link className="underline" to="/privacy">Privacy Policy</Link> for how we handle your details.
        </p>
        <div className="sm:col-span-2">
          <button className={button} type="submit">{state.status === 'sending' ? 'Sending…' : 'Send booking request'}</button>
        </div>
      </fieldset>
      {state.status === 'error' && <p role="alert" className="mt-4 text-red-800">We couldn’t confirm receipt. Try again or <Link className="underline" to="/contact">contact us</Link>.</p>}
    </form>
  )
}

export default function BookTravel() {
  const { category: slug } = useParams()
  const [params] = useSearchParams()
  const tour = (params.get('tour') || '').slice(0, 160)
  const category = categories.find(item => item.slug === slug)
  return (
    <main className="bg-slate-50 text-slate-900">
      <section className="bg-[#0d293a] text-white">
        <div className="mx-auto max-w-7xl px-6 py-14">
          {slug && <Link to="/book-travel" className="mb-5 inline-block underline">All travel categories</Link>}
          <h1 className="text-4xl font-extrabold sm:text-5xl">{category?.label || (slug ? 'Travel category unavailable' : 'Book Travel')}</h1>
          <p className="mt-4 max-w-2xl text-lg text-sky-100">
            {category?.description || 'Choose a travel category to browse tours or request a tailored trip.'}
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-6 py-10">
        {category ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <aside>
              <h2 className="text-xl font-bold">Plan your itinerary</h2>
              <p className="mb-4 mt-2 text-slate-600">Share your preferred dates and group size. We’ll use them to check options for your trip.</p>
              {category.catalogCategory && <Link className="font-semibold text-sky-800 underline" to={`/tours/all?category=${category.catalogCategory}`}>Browse matching tours</Link>}
              <p className="mt-4"><Link className="text-sky-800 underline" to="/booking-help">How booking works</Link></p>
            </aside>
            <BookingRequest key={category.slug + ':' + tour} category={category} tour={tour} />
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(item => (
              <li key={item.slug}>
                <Link to={`/book-travel/${item.slug}`} className="block h-full rounded-2xl border border-slate-300 bg-white p-5 shadow-sm hover:border-sky-700">
                  <h2 className="text-xl font-bold">{item.label}</h2>
                  <p className="mt-2 text-slate-600">{item.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
