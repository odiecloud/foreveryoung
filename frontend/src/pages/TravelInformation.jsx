import { Link } from 'react-router-dom'
import sections from '../data/publicSitemap.json'

const information = {
  booking: {
    title: 'Booking Help',
    sections: [
      ['Request a trip', 'Choose a travel category and share your destination, dates and group size. Save the reference displayed after submission.'],
      ['Review your quote', 'The travel team will check availability and provide the price, inclusions and payment terms. Review those details before committing.'],
      ['Confirm or change your plans', 'Your reservation is confirmed when you receive a written confirmation. For changes or cancellations, contact us with your reference and review the terms on your quote.'],
    ],
  },
  accessibility: {
    title: 'Accessible Travel',
    sections: [
      ['Tell us what would help', 'Share practical requirements such as step-free transfers, room access, rest breaks or dietary accommodations. Please keep medical records out of the booking form.'],
      ['Ask about specific arrangements', 'We can ask suppliers about route conditions, vehicle boarding, bathroom access and assistance. Confirm the details for your itinerary before booking.'],
    ],
  },
}

export default function TravelInformation({ page }) {
  const content = information[page]
  return (
    <main className="mx-auto max-w-6xl px-6 py-14 text-slate-900">
      <h1 className="mb-8 text-4xl font-extrabold">{content?.title || 'Sitemap'}</h1>
      {content ? (
        <>
          {content.sections.map(([title, body]) => (
            <section className="mb-6 max-w-2xl" key={title}>
              <h2 className="mb-2 text-xl font-bold">{title}</h2>
              <p className="leading-relaxed text-slate-700">{body}</p>
            </section>
          ))}
          <div className="flex gap-5 font-semibold text-sky-800">
            <Link className="underline" to="/book-travel">Book Travel</Link>
            <Link className="underline" to="/contact">Contact us</Link>
          </div>
        </>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(sections).map(([title, links]) => (
            <section key={title}>
              <h2 className="mb-3 text-xl font-bold">{title}</h2>
              <ul className="space-y-2">
                {links.map(({ path, label }) => <li key={path}><Link className="text-sky-800 underline" to={path}>{label}</Link></li>)}
              </ul>
            </section>
          ))}
        </div>
      )}
    </main>
  )
}
