import React from 'react'
import { HiArrowRight, HiCalendar } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const SLUG_MAP = {
  'Rwanda': 'discover-rw', 'Kenya': 'discover-ke', 'Ghana': 'discover-gh',
  'Morocco': 'discover-ma', 'Tanzania': 'discover-tz', 'South Africa': 'discover-za',
  'Uganda': 'discover-ug', 'Nigeria': 'discover-ng', 'Egypt': 'discover-eg',
}
const COUNTRY_SLUGS = new Set(Object.values(SLUG_MAP))

const getCountryHref = (name) => {
  const slug = SLUG_MAP[name]
  if (!slug) return `/tours/all?country=${encodeURIComponent(name.toLowerCase())}`
  const isLocalDev = typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(window.location.hostname))
  if (isLocalDev) return `/subdomains/country/${slug}`
  const publicSubdomain = slug.startsWith('visit-') ? `discover-${slug.slice(6)}` : slug
  const parts = window.location.hostname.split('.')
  const base = parts.length >= 2 ? parts.slice(-2).join('.') : 'iforeveryoungtours.com'
  return `https://${publicSubdomain}.${base}`
}

const ByCountry = () => {
  const countries = [
    { name: 'Rwanda',       img: 'Rwanda.jpg',       highlights: 'Gorillas, Volcanoes, Lakes',         desc: 'Land of a thousand hills &#8212; iconic gorilla treks and stunning scenery.' },
    { name: 'Kenya',        img: 'Kenya.jpg',        highlights: 'Safari, Wildlife, Beaches',           desc: 'Home of the Maasai Mara &#8212; Africa&#39;s premier safari destination.' },
    { name: 'Ghana',        img: 'Ghana.jpg',        highlights: 'Culture, History, Heritage',          desc: 'Gateway to West Africa with rich heritage and warm hospitality.' },
    { name: 'Morocco',      img: 'Morroco.jpg',      highlights: 'Deserts, Mountains, Medinas',         desc: 'Ancient medinas, golden Sahara dunes and vibrant souks.' },
    { name: 'Tanzania',     img: 'Tanzania.jpg',     highlights: 'Kilimanjaro, Zanzibar, Safari',       desc: 'Serengeti wildebeest migration and the spice island of Zanzibar.' },
    { name: 'South Africa', img: 'southAfrica.jpg',  highlights: 'Wildlife, Winelands, Cape Coast',    desc: 'Big Five safari, world-class wines and dramatic coastlines.' },
    { name: 'Uganda',       img: 'Uganda.jpg',       highlights: 'Gorillas, Bwindi, White Nile',        desc: 'Pearl of Africa &#8212; mountain gorillas and the source of the Nile.' },
    { name: 'Nigeria',      img: 'Nigeria.jpg',      highlights: 'Culture, Music, Commerce',            desc: 'West Africa&#39;s cultural powerhouse with vibrant cities and art.' },
    { name: 'Egypt',        img: 'Egypt.jpg',        highlights: 'Pyramids, Nile, Ancient History',     desc: 'Walk among pharaohs &#8212; pyramids, temples and the timeless Nile.' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: FONT }}>
      {/* HERO SECTION */}
      <section
        className="text-white text-center animate-fade-in"
        style={{
          paddingTop: 'calc(7rem + 48px)',
          paddingBottom: '80px',
          paddingLeft: '24px',
          paddingRight: '24px',
          backgroundImage: 'url(/images/Tours%20by%20Country.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(12, 74, 110, 0.5)' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Tours by Country</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Explore dedicated destination experiences with local expertise and authentic insights
          </p>
        </div>
      </section>

      {/* COUNTRIES GRID */}
      <section style={{ padding: '64px 24px 80px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '26px' }}>
            {countries.map((country, idx) => (
              <div
                key={idx}
                style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 44px rgba(14,165,233,0.16)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}
              >
                {/* Image */}
                <div style={{ height: '200px', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)', position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={`/images/${country.img}`}
                    alt={country.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={e => e.currentTarget.style.display = 'none'}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.3) 0%,transparent 60%)' }} />
                  <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '3px 10px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)' }}>
                    <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Africa</span>
                  </div>
                </div>
                {/* Body */}
                <div style={{ padding: '20px 22px 22px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', lineHeight: 1.3, fontFamily: FONT }}>{country.name}</h3>
                  <p style={{ fontSize: '0.78rem', color: '#0ea5e9', fontWeight: 600, marginBottom: '8px', fontFamily: FONT }}>{country.highlights}</p>
                  <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.55, marginBottom: '16px', fontFamily: FONT }}>{country.desc}</p>
                  <a
                    href={getCountryHref(country.name)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '9px 20px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.82rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', fontFamily: FONT, width: '100%', justifyContent: 'center', boxSizing: 'border-box' }}
                  >
                    Explore {country.name} <HiArrowRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Ready to Explore?</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Select a destination and customize your perfect itinerary today.</p>
          <a href="/tours/all" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiCalendar size={22} style={{ color: '#ffffff' }} /> View All Departures
          </a>
        </div>
      </section>
    </div>
  )
}

export default ByCountry
