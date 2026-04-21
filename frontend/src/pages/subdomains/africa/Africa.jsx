import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Clock, Users, Globe, ChevronRight, Star } from 'lucide-react'
import Footer from '../../../components/Footer'
import SubdomainNav from '../SubdomainNav'
import { useRegionBySlug, useCountriesByRegion, useToursByRegion, useToursByDestinationCountries } from '../../../hooks/useConvex'
import useReveal from '../../../hooks/useReveal'

const FONT = "'Inter', system-ui, sans-serif"

const TOUR_CATEGORIES = [
  { label: 'All Tours', value: null },
  { label: 'Adventure', value: 'adventure_tours' },
  { label: 'Cultural', value: 'cultural_tours' },
  { label: 'City Breaks', value: 'city_break_tours' },
  { label: 'Agro Tours', value: 'agro_tours' },
  { label: 'Rail Tours', value: 'rail_tours' },
  { label: 'Conferences', value: 'conference_tours' },
  { label: 'Cruises', value: 'cruises_tours' },
]

const AFRICA_COUNTRY_NAMES = ['Rwanda', 'Kenya', 'Tanzania', 'Ghana', 'South Africa', 'Morocco', 'Uganda', 'Nigeria', 'Egypt']

const getTourHref = (id) => {
  const isLocalDev = typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(window.location.hostname))
  return isLocalDev ? `/subdomains/africa/tour/${id}` : `/tour/${id}`
}

const AFRICA_COUNTRIES = [
  { name: 'Rwanda',       slug: 'visit-rw', img: '/images/Rwanda.jpg',     desc: 'Land of a thousand hills — gorillas, culture, and breathtaking landscapes.' },
  { name: 'Kenya',        slug: 'visit-ke', img: '/images/Kenya.jpg',      desc: 'Safari capital of the world — the Maasai Mara, Amboseli, and coastal paradise.' },
  { name: 'Tanzania',     slug: 'visit-tz', img: '/images/Tanzania.jpg',   desc: 'Serengeti, Kilimanjaro, and Zanzibar — Africa\'s crown jewel.' },
  { name: 'Ghana',        slug: 'visit-gh', img: '/images/Ghana.jpg',      desc: 'Gateway to West Africa — rich history, vibrant culture, and warm hospitality.' },
  { name: 'South Africa', slug: 'visit-za', img: '/images/Southafrica.jpg',desc: 'The Rainbow Nation — Cape Town, Kruger, and world-class wine country.' },
  { name: 'Morocco',      slug: 'visit-ma', img: '/images/Morroco.jpg',    desc: 'Where the Sahara meets the Atlantic — ancient medinas and golden dunes.' },
]

const getImageSrc = (src) => {
  if (!src) return null
  if (src.startsWith('data:') || src.startsWith('http')) return src
  return `/images/${src}`
}

// Returns correct href for a country slug depending on env
const getCountryHref = (slug) => {
  const host = typeof window !== 'undefined' ? window.location.hostname : ''
  const isLocalDev = host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host) || host === ''
  if (isLocalDev) return `/subdomains/country/${slug}`
  const domain = host.split('.').slice(-2).join('.')
  return `https://${slug}.${domain}`
}

const TourSkeleton = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '26px' }}>
    {[1,2,3].map(i => (
      <div key={i} style={{ borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', animation: 'skeleton-pulse 1.6s ease-in-out infinite', animationDelay: `${i * 0.15}s` }}>
        <div style={{ height: '185px', background: '#e2e8f0' }} />
        <div style={{ padding: '20px 22px 22px' }}>
          <div style={{ height: '15px', background: '#e2e8f0', borderRadius: '8px', marginBottom: '10px', width: '78%' }} />
          <div style={{ height: '11px', background: '#e2e8f0', borderRadius: '6px', marginBottom: '6px' }} />
          <div style={{ height: '11px', background: '#e2e8f0', borderRadius: '6px', width: '60%' }} />
        </div>
      </div>
    ))}
  </div>
)

const Africa = () => {
  useReveal()
  const [activeCategory, setActiveCategory] = useState(null)

  useEffect(() => { document.title = 'Africa Tours | Forever Young Tours' }, [])

  const region = useRegionBySlug('africa')
  const convexCountries = useCountriesByRegion(region?._id) ?? []

  const idTours = useToursByRegion(region?._id)
  const nameTours = useToursByDestinationCountries(AFRICA_COUNTRY_NAMES)

  const rawTours = (idTours && idTours.length > 0) ? idTours : nameTours
  const isLoadingTours = idTours === undefined && nameTours === undefined
  const allTours = rawTours ?? []

  const filteredTours = activeCategory
    ? allTours.filter(t => t.category === activeCategory)
    : allTours

  const displayCountries = AFRICA_COUNTRIES.map(ac => {
    const cx = convexCountries.find(c => c.slug === ac.slug || c.name?.toLowerCase() === ac.name.toLowerCase())
    return { ...ac, convexImg: cx?.imageUrl }
  })

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <SubdomainNav label="Africa" />

      {/* ── HERO ── */}
      <section style={{ height: '100vh', minHeight: '640px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/africa.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(12,31,50,0.78) 0%, rgba(3,105,161,0.5) 55%, rgba(14,165,233,0.28) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 24px', maxWidth: '860px', margin: '0 auto' }}>
          <span style={{ display: 'inline-block', padding: '6px 20px', borderRadius: '9999px', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.92)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '24px' }}>
            Forever Young Tours · Africa
          </span>
          <h1 style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', fontWeight: 900, color: 'white', lineHeight: 0.98, letterSpacing: '-0.04em', marginBottom: '22px', textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
            Discover Africa
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2.2vw, 1.2rem)', color: 'rgba(255,255,255,0.86)', lineHeight: 1.68, marginBottom: '42px', maxWidth: '600px', margin: '0 auto 42px' }}>
            The world's most extraordinary continent — ancient kingdoms, wild savannas, vibrant cities, and cultures that have shaped humanity for millennia.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#countries" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)', transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Explore Countries <ArrowRight size={16} />
            </a>
            <a href="#tours" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', borderRadius: '9999px', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Browse Tours <ChevronRight size={16} />
            </a>
          </div>
        </div>
        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', opacity: 0.6 }}>
          <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, white, transparent)' }} />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div style={{ background: 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)', padding: '30px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', textAlign: 'center' }}>
          {[
            { val: '54',  lbl: 'Countries' },
            { val: '1.4B', lbl: 'People' },
            { val: allTours.length > 0 ? `${allTours.length}+` : '50+', lbl: 'Tours' },
            { val: '5★',  lbl: 'Rated' },
          ].map(({ val, lbl }) => (
            <div key={lbl}>
              <div style={{ fontSize: 'clamp(1.4rem, 3vw, 2.1rem)', fontWeight: 900, color: 'white', lineHeight: 1.1 }}>{val}</div>
              <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── COUNTRIES ── */}
      <section id="countries" className="reveal-section" style={{ padding: '96px 24px', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: '64px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '14px' }}>Destinations</span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.035em', marginBottom: '14px' }}>African Destinations</h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', maxWidth: '520px', margin: '0 auto', lineHeight: 1.65 }}>
              Click on any country to explore its curated tours, landscapes, and travel experiences.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '26px' }}>
            {displayCountries.map(country => {
              const img = country.convexImg ? getImageSrc(country.convexImg) : country.img
              const href = getCountryHref(country.slug)
              return (
                <a key={country.slug} href={href} className="reveal-item"
                  style={{ textDecoration: 'none', display: 'block', borderRadius: '24px', overflow: 'hidden', background: 'white', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 24px rgba(14,165,233,0.07)', transition: 'all 0.3s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 22px 50px rgba(14,165,233,0.2)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(14,165,233,0.07)' }}>
                  <div style={{ height: '218px', overflow: 'hidden', position: 'relative' }}>
                    {img
                      ? <img src={img} alt={country.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                      : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)' }} />
                    }
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)' }} />
                    <div style={{ position: 'absolute', top: '14px', left: '14px', display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(0,0,0,0.38)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '4px 11px' }}>
                      <MapPin size={11} style={{ color: '#7dd3fc' }} />
                      <span style={{ color: 'white', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em' }}>Africa</span>
                    </div>
                  </div>
                  <div style={{ padding: '24px 26px 26px' }}>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0c1f32', marginBottom: '9px', letterSpacing: '-0.025em' }}>{country.name}</h3>
                    <p style={{ fontSize: '0.88rem', color: '#587089', lineHeight: 1.62, marginBottom: '20px' }}>{country.desc}</p>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0369a1', fontWeight: 700, fontSize: '0.85rem', padding: '7px 16px', borderRadius: '9999px', background: '#eff6ff', border: '1.5px solid #bfdbfe' }}>
                      Explore {country.name} <ArrowRight size={14} />
                    </div>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── TOURS ── */}
      <section id="tours" className="reveal-section" style={{ padding: '96px 24px', background: 'linear-gradient(180deg, #ecfeff 0%, #cffafe 100%)' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: '52px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#cffafe', color: '#0369a1', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '14px' }}>Curated Experiences</span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.035em', marginBottom: '14px' }}>African Tours</h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>
              Handpicked experiences across the continent's most extraordinary destinations.
            </p>
          </div>

          {/* Category filter */}
          <div className="reveal-item" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '48px' }}>
            {TOUR_CATEGORIES.map(cat => {
              const active = activeCategory === cat.value
              return (
                <button key={cat.label} onClick={() => setActiveCategory(cat.value)}
                  style={{ padding: '8px 20px', borderRadius: '9999px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', fontFamily: FONT, border: active ? 'none' : '1.5px solid #cbd5e1', background: active ? 'linear-gradient(135deg, #0ea5e9, #0369a1)' : 'white', color: active ? 'white' : '#374151', boxShadow: active ? '0 4px 16px rgba(14,165,233,0.32)' : 'none', transition: 'all 0.2s', transform: active ? 'translateY(-1px)' : 'none' }}>
                  {cat.label}
                </button>
              )
            })}
          </div>

          {isLoadingTours ? <TourSkeleton /> : filteredTours.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '26px' }}>
              {filteredTours.map(tour => (
                <div key={tour._id} className="reveal-item"
                  style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 44px rgba(14,165,233,0.16)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}>
                  <div style={{ height: '185px', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', position: 'relative', overflow: 'hidden' }}>
                    {tour.imageUrl && <img src={getImageSrc(tour.imageUrl)} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)' }} />
                    {tour.category && (
                      <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '3px 10px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)' }}>
                        <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{tour.category.replace(/_/g, ' ')}</span>
                      </div>
                    )}
                    {tour.featured && (
                      <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(245,158,11,0.95)', padding: '3px 10px', borderRadius: '9999px' }}>
                        <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700 }}>⭐ Featured</span>
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '20px 22px 22px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', lineHeight: 1.35 }}>{tour.name}</h3>
                    {tour.description && <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.58, marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{tour.description}</p>}
                    <div style={{ display: 'flex', gap: '14px', marginBottom: '16px' }}>
                      {tour.durationDays && <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089' }}><Clock size={12} style={{ color: '#0ea5e9' }} />{tour.durationDays} days</span>}
                      {tour.maxParticipants && <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089' }}><Users size={12} style={{ color: '#0ea5e9' }} />Max {tour.maxParticipants}</span>}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0369a1' }}>${tour.price}</span>
                      <Link to={getTourHref(tour._id)} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)' }}>
                        View <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="reveal-item" style={{ textAlign: 'center', padding: '72px 24px', background: 'white', borderRadius: '20px', border: '2px solid rgba(14,165,233,0.1)' }}>
              <Globe size={52} style={{ color: '#bae6fd', marginBottom: '18px' }} />
              <p style={{ color: '#587089', fontSize: '1rem', marginBottom: '24px' }}>
                {activeCategory ? 'No tours in this category yet — check back soon.' : 'African tours are coming soon. Become a member for early access.'}
              </p>
              {!activeCategory && (
                <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 28px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontWeight: 700, textDecoration: 'none' }}>
                  Become a Member <ArrowRight size={14} />
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── WHY AFRICA ── */}
      <section className="reveal-section" style={{ padding: '96px 24px', background: 'white' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '12px' }}>Why Travel Africa With Us</h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Premium, curated African experiences built on deep local expertise.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '22px' }}>
            {[
              { icon: Star, title: 'Luxury Standards', desc: 'Handpicked lodges, camps, and hotels that meet the highest international standards.' },
              { icon: Users, title: 'Expert Local Guides', desc: 'Licensed local guides with deep cultural knowledge and years of experience.' },
              { icon: Globe, title: 'All 54 Countries', desc: 'Access to tours across every corner of the African continent.' },
              { icon: MapPin, title: 'Off-the-Beaten Path', desc: 'Discover hidden gems beyond the mainstream tourist trail.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="reveal-item"
                style={{ background: '#f8fafc', borderRadius: '18px', padding: '28px 24px', border: '2px solid rgba(14,165,233,0.08)', transition: 'all 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#f0f9ff'; e.currentTarget.style.borderColor = 'rgba(14,165,233,0.22)' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = 'rgba(14,165,233,0.08)' }}>
                <div style={{ width: '46px', height: '46px', borderRadius: '14px', background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Icon size={22} style={{ color: '#0369a1' }} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px' }}>{title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="reveal-section" style={{ padding: '96px 24px', background: 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '16px' }}>Ready to Explore Africa?</h2>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.78)', marginBottom: '42px', maxWidth: '480px', margin: '0 auto 42px' }}>
            Join Forever Young Tours for curated African experiences that go beyond tourism.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 34px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
              Become a Member <ArrowRight size={16} />
            </Link>
            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 34px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
              Custom Tour Request
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Africa
