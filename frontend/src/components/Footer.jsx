import { Link } from 'react-router-dom'
import categories from '../data/bookingCategories.json'

const sections = [
  { title: 'Explore', links: [['Tours', '/tours/all'], ['Destinations', '/tours/by-country'], ['Travel calendar', '/calendar'], ['Travel blog', '/blog']] },
  { title: 'Plan your trip', links: [['Group travel', '/tours/group-travel'], ['Travel guides', '/resources/travel-guides'], ['Booking help', '/booking-help'], ['Accessible travel', '/accessible-travel']] },
  { title: 'Forever Young Tours', links: [['About', '/about'], ['Contact', '/contact'], ['Privacy policy', '/privacy'], ['Terms and conditions', '/terms'], ['Disclaimers', '/disclaimers'], ['Sitemap', '/sitemap']] },
]

export default function Footer() {
  return (
    <footer className="bg-[#0d1f2d] text-slate-200">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" aria-label="Forever Young Tours home">
              <img src="/images/fytlogo.png" alt="Forever Young Tours" width="100" height="100" />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-slate-300">
              Guided tours, group travel and custom itineraries.
            </p>
          </div>
          {sections.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-4 font-semibold text-white">{title}</h2>
              <ul className="space-y-2 text-sm">
                {links.map(([label, to]) => (
                  <li key={to}><Link className="hover:underline" to={to}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <nav aria-label="Book travel categories" className="mt-10 border-t border-slate-600 pt-7">
          <h2 className="mb-4 font-semibold text-white"><Link to="/book-travel">Book Travel</Link></h2>
          <ul className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3 lg:grid-cols-4">
            {categories.map(({ slug, label }) => (
              <li key={slug}><Link className="hover:underline" to={`/book-travel/${slug}`}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <p className="mt-8 border-t border-slate-600 pt-5 text-sm text-slate-300">
          © {new Date().getFullYear()} Forever Young Tours
        </p>
      </div>
    </footer>
  )
}
