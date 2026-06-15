import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Clock, Users, Globe, ChevronRight, Star, Search } from 'lucide-react'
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
  { name: 'Rwanda',       slug: 'discover-rw', img: '/images/Rwanda.jpg',      desc: 'Land of a thousand hills — gorillas, culture, and breathtaking landscapes.' },
  { name: 'Kenya',        slug: 'discover-ke', img: '/images/Kenya.jpg',       desc: 'Safari capital of the world — the Maasai Mara, Amboseli, and coastal paradise.' },
  { name: 'Tanzania',     slug: 'discover-tz', img: '/images/Tanzania.jpg',    desc: 'Serengeti, Kilimanjaro, and Zanzibar — Africa\'s crown jewel.' },
  { name: 'Ghana',        slug: 'discover-gh', img: '/images/Ghana.jpg',       desc: 'Gateway to West Africa — rich history, vibrant culture, and warm hospitality.' },
  { name: 'South Africa', slug: 'discover-za', img: '/images/Southafrica.jpg', desc: 'The Rainbow Nation — Cape Town, Kruger, and world-class wine country.' },
  { name: 'Morocco',      slug: 'discover-ma', img: '/images/Morroco.jpg',     desc: 'Where the Sahara meets the Atlantic — ancient medinas and golden dunes.' },
]

const getImageSrc = (src) => {
  if (!src) return null
  if (src.startsWith('data:') || src.startsWith('http')) return src
  return `/images/${src}`
}

const getCountryHref = (slug) => {
  const host = typeof window !== 'undefined' ? window.location.hostname : ''
  const isLocalDev = host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host) || host === ''
  if (isLocalDev) return `/subdomains/country/${slug}`
  const domain = host.split('.').slice(-2).join('.')
  return `https://${slug}.${domain}`
}

const TourSkeleton = () => (
  <div className="africa-tours-grid">
    {[1,2,3].map(i => (
      <div key={i} style={{ borderRadius: '18px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', animation: 'skeleton-pulse 1.6s ease-in-out infinite', animationDelay: `${i * 0.15}s` }}>
        <div style={{ height: '175px', background: '#e2e8f0' }} />
        <div style={{ padding: '18px 20px 20px' }}>
          <div style={{ height: '14px', background: '#e2e8f0', borderRadius: '8px', marginBottom: '10px', width: '78%' }} />
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '6px', marginBottom: '6px' }} />
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '6px', width: '60%' }} />
        </div>
      </div>
    ))}
  </div>
)

const Africa = () => {
  useReveal()
  const [activeCategory, setActiveCategory] = useState(null)
  const [countrySearchTerm, setCountrySearchTerm] = useState('')
  const [tourSearchTerm, setTourSearchTerm] = useState('')

  useEffect(() => { document.title = 'Africa Tours | Forever Young Tours' }, [])

  const region = useRegionBySlug('africa')
  const convexCountries = useCountriesByRegion(region?._id) ?? []

  const idTours = useToursByRegion(region?._id)
  const nameTours = useToursByDestinationCountries(AFRICA_COUNTRY_NAMES)

  const rawTours = (idTours && idTours.length > 0) ? idTours : nameTours
  const isLoadingTours = idTours === undefined && nameTours === undefined
  const allTours = rawTours ?? []

  const filteredTours = allTours.filter(tour => {
    const matchesCategory = activeCategory ? tour.category === activeCategory : true
    if (!tourSearchTerm.trim()) return matchesCategory
    const term = tourSearchTerm.toLowerCase()
    return matchesCategory && (tour.name?.toLowerCase().includes(term) || tour.description?.toLowerCase().includes(term))
  })

  const displayCountries = AFRICA_COUNTRIES.map(ac => {
    const cx = convexCountries.find(c => c.slug === ac.slug || c.name?.toLowerCase() === ac.name.toLowerCase())
    return { ...ac, convexImg: cx?.imageUrl }
  }).filter(country => {
    if (!countrySearchTerm.trim()) return true
    return country.name.toLowerCase().includes(countrySearchTerm.toLowerCase())
  })

  const gradient = 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)'

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <style>{`
        .africa-hero-bg {
          position: absolute;
          inset: 0;
          background-image: url(/images/africa.jpg);
          background-size: cover;
          background-position: center;
          background-attachment: scroll;
        }
        @media (min-width: 769px) {
          .africa-hero-bg { background-attachment: fixed; }
        }
        .africa-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          text-align: center;
        }
        .africa-countries-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
        .africa-tours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 22px;
        }
        .africa-why-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          gap: 18px;
        }
        .africa-section-pad { padding: 80px 24px; }
        .africa-filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          margin-bottom: 40px;
        }
        .africa-country-card {
          text-decoration: none;
          display: block;
          border-radius: '20px';
          overflow: hidden;
          background: white;
          border: 2px solid rgba(14,165,233,0.1);
          box-shadow: 0 4px 24px rgba(14,165,233,0.07);
          transition: all 0.3s ease;
          border-radius: 22px;
        }
        .africa-country-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 22px 48px rgba(14,165,233,0.2);
        }
        @media (max-width: 768px) {
          .africa-section-pad { padding: 56px 16px; }
          .africa-filter-bar { gap: 6px; margin-bottom: 28px; }
        }
        @media (max-width: 640px) {
          .africa-countries-grid { grid-template-columns: 1fr; gap: 14px; }
          .africa-tours-grid { grid-template-columns: 1fr; gap: 14px; }
          .africa-why-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
          .africa-stats-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
        }
        @media (max-width: 400px) {
          .africa-section-pad { padding: 40px 14px; }
          .africa-why-grid { grid-template-columns: 1fr; }
        }
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <SubdomainNav label="Africa" />

      {/* ── HERO ── */}
      <section style={{ height: '100vh', minHeight: '580px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="africa-hero-bg" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(12,31,50,0.76) 0%, rgba(3,105,161,0.48) 55%, rgba(14,165,233,0.26) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px', maxWidth: '840px', margin: '0 auto', width: '100%' }}>
          <span style={{
            display: 'inline-block', padding: '6px 18px', borderRadius: '9999px',
            background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.92)',
            fontSize: 'clamp(0.6rem, 1.5vw, 0.72rem)', fontWeight: 700,
            letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '22px',
            fontFamily: FONT,
          }}>
            Forever Young Tours · Africa
          </span>
          <h1 style={{
            fontSize: '70px', fontWeight: 900, color: 'white',
            lineHeight: 0.98, letterSpacing: '-0.04em', marginBottom: '20px',
            textShadow: '0 4px 20px rgba(0,0,0,0.4)', fontFamily: FONT,
          }}>
            <span style={{ fontWeight: 300, letterSpacing: '0.1em' }}>DISCOVER</span> AFRICA
          </h1>
          <p style={{
            fontSize: 'clamp(0.9rem, 2.2vw, 1.18rem)', color: 'rgba(255,255,255,0.86)',
            lineHeight: 1.68, marginBottom: '38px', maxWidth: '600px',
            margin: '0 auto 38px', fontFamily: FONT,
          }}>
            The world's most extraordinary continent — ancient kingdoms, wild savannas, vibrant cities, and cultures that have shaped humanity for millennia.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#countries" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(10px, 2vw, 14px) clamp(20px, 4vw, 32px)',
              borderRadius: '9999px', background: 'white', color: '#0369a1',
              fontWeight: 800, fontSize: 'clamp(0.82rem, 2vw, 0.95rem)',
              textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)',
              transition: 'transform 0.2s', whiteSpace: 'nowrap',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Explore Countries <ArrowRight size={15} />
            </a>
            <a href="#tours" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(10px, 2vw, 14px) clamp(20px, 4vw, 32px)',
              borderRadius: '9999px', background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)', border: '2px solid rgba(255,255,255,0.38)',
              color: 'white', fontWeight: 700,
              fontSize: 'clamp(0.82rem, 2vw, 0.95rem)', textDecoration: 'none',
              transition: 'transform 0.2s', whiteSpace: 'nowrap',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Browse Tours <ChevronRight size={15} />
            </a>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', opacity: 0.6 }}>
          <span style={{ color: 'white', fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: '1px', height: '36px', background: 'linear-gradient(to bottom, white, transparent)' }} />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div style={{ background: gradient, padding: 'clamp(20px, 4vw, 32px) 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div className="africa-stats-grid">
            {[
              { val: '54',  lbl: 'Countries' },
              { val: '1.4B', lbl: 'People' },
              { val: allTours.length > 0 ? `${allTours.length}+` : '50+', lbl: 'Tours' },
              { val: '5★',  lbl: 'Rated' },
            ].map(({ val, lbl }) => (
              <div key={lbl}>
                <div style={{ fontSize: 'clamp(1.3rem, 3vw, 2.1rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, fontFamily: FONT }}>{val}</div>
                <div style={{ fontSize: 'clamp(0.6rem, 1.4vw, 0.72rem)', color: 'rgba(255,255,255,0.6)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px', fontFamily: FONT }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── COUNTRIES ── */}
      <section id="countries" className="reveal-section africa-section-pad" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(24px, 4vw, 36px)' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Destinations</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.035em', marginBottom: '12px', fontFamily: FONT }}>African Destinations</h2>
            <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>
              Click on any country to explore its curated tours, landscapes, and travel experiences.
            </p>
          </div>
          {/* Search Bar */}
          <div className="reveal-item" style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', zIndex: 1 }} />
              <input
                type="text"
                placeholder="Search countries..."
                value={countrySearchTerm}
                onChange={(e) => setCountrySearchTerm(e.target.value)}
                style={{
                  width: '100%', padding: '14px 16px 14px 48px', borderRadius: '12px',
                  border: '2px solid #e5e7eb', fontSize: '1rem', fontFamily: FONT,
                  background: 'white', transition: 'border-color 0.2s', outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
          </div>
          <div className="africa-countries-grid">
            {displayCountries.map(country => {
              const img = country.convexImg ? getImageSrc(country.convexImg) : country.img
              const href = getCountryHref(country.slug)
              return (
                <a key={country.slug} href={href} className="reveal-item africa-country-card">
                  <div style={{ height: 'clamp(170px, 25vw, 220px)', overflow: 'hidden', position: 'relative' }}>
                    {img
                      ? <img src={img} alt={country.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                      : <div style={{ width: '100%', height: '100%', background: gradient }} />
                    }
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.48) 0%, transparent 55%)' }} />
                    <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(0,0,0,0.38)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '4px 10px' }}>
                      <MapPin size={10} style={{ color: '#7dd3fc' }} />
                      <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.06em' }}>Africa</span>
                    </div>
                  </div>
                  <div style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
                    <h3 style={{ fontSize: 'clamp(1.05rem, 2.5vw, 1.3rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', letterSpacing: '-0.025em', fontFamily: FONT }}>{country.name}</h3>
                    <p style={{ fontSize: 'clamp(0.8rem, 1.8vw, 0.88rem)', color: '#587089', lineHeight: 1.62, marginBottom: '16px' }}>{country.desc}</p>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0369a1', fontWeight: 700, fontSize: '0.82rem', padding: '6px 14px', borderRadius: '9999px', background: '#eff6ff', border: '1.5px solid #bfdbfe' }}>
                      Explore {country.name} <ArrowRight size={13} />
                    </div>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── TOURS ── */}
      <section id="tours" className="reveal-section africa-section-pad" style={{ background: 'linear-gradient(180deg, #ecfeff 0%, #cffafe 100%)' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(24px, 4vw, 36px)' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#cffafe', color: '#0369a1', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Curated Experiences</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.035em', marginBottom: '12px', fontFamily: FONT }}>African Tours</h2>
            <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '480px', margin: '0 auto', lineHeight: 1.65 }}>
              Handpicked experiences across the continent's most extraordinary destinations.
            </p>
          </div>

          {/* Tour Search Bar */}
          <div className="reveal-item" style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', zIndex: 1 }} />
              <input
                type="text"
                placeholder="Search tours..."
                value={tourSearchTerm}
                onChange={(e) => setTourSearchTerm(e.target.value)}
                style={{
                  width: '100%', padding: '14px 16px 14px 48px', borderRadius: '12px',
                  border: '2px solid #e5e7eb', fontSize: '1rem', fontFamily: FONT,
                  background: 'white', transition: 'border-color 0.2s', outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
          </div>

          {/* Category filter */}
          <div className="reveal-item africa-filter-bar">
            {TOUR_CATEGORIES.map(cat => {
              const active = activeCategory === cat.value
              return (
                <button key={cat.label} onClick={() => setActiveCategory(cat.value)}
                  style={{
                    padding: 'clamp(6px, 1.5vw, 8px) clamp(12px, 2.5vw, 20px)',
                    borderRadius: '9999px', fontSize: 'clamp(0.72rem, 1.8vw, 0.82rem)',
                    fontWeight: 600, cursor: 'pointer', fontFamily: FONT,
                    border: active ? 'none' : '1.5px solid #cbd5e1',
                    background: active ? 'linear-gradient(135deg, #0ea5e9, #0369a1)' : 'white',
                    color: active ? 'white' : '#374151',
                    boxShadow: active ? '0 4px 16px rgba(14,165,233,0.32)' : 'none',
                    transition: 'all 0.2s',
                    transform: active ? 'translateY(-1px)' : 'none',
                  }}>
                  {cat.label}
                </button>
              )
            })}
          </div>

          {isLoadingTours ? <TourSkeleton /> : filteredTours.length > 0 ? (
            <div className="africa-tours-grid">
              {filteredTours.map(tour => (
                <div key={tour._id} className="reveal-item"
                  style={{ background: 'white', borderRadius: '18px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.15)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}>
                  <div style={{ height: '175px', background: gradient, position: 'relative', overflow: 'hidden' }}>
                    {tour.imageUrl && <img src={getImageSrc(tour.imageUrl)} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)' }} />
                    {tour.category && (
                      <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '3px 9px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)' }}>
                        <span style={{ color: 'white', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{tour.category.replace(/_/g, ' ')}</span>
                      </div>
                    )}
                    {tour.featured && (
                      <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(245,158,11,0.95)', padding: '3px 9px', borderRadius: '9999px' }}>
                        <span style={{ color: 'white', fontSize: '0.65rem', fontWeight: 700 }}>⭐ Featured</span>
                      </div>
                    )}
                  </div>
                  <div style={{ padding: 'clamp(14px, 3vw, 20px)' }}>
                    <h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '7px', lineHeight: 1.35, fontFamily: FONT }}>{tour.name}</h3>
                    {tour.description && <p style={{ fontSize: '0.8rem', color: '#587089', lineHeight: 1.58, marginBottom: '10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{tour.description}</p>}
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
                      {tour.durationDays && <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#587089' }}><Clock size={11} style={{ color: '#0ea5e9' }} />{tour.durationDays} days</span>}
                      {tour.maxParticipants && <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#587089' }}><Users size={11} style={{ color: '#0ea5e9' }} />Max {tour.maxParticipants}</span>}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      {tour.price && <span style={{ fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', fontWeight: 900, color: '#0369a1' }}>${tour.price}</span>}
                      <Link to={getTourHref(tour._id)} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 16px', borderRadius: '9999px', background: gradient, color: 'white', fontSize: '0.76rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', marginLeft: 'auto' }}>
                        View <ArrowRight size={11} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="reveal-item" style={{ textAlign: 'center', padding: 'clamp(40px, 7vw, 72px) 24px', background: 'white', borderRadius: '18px', border: '2px solid rgba(14,165,233,0.1)' }}>
              <Globe size={48} style={{ color: '#bae6fd', marginBottom: '16px' }} />
              <p style={{ color: '#587089', fontSize: 'clamp(0.88rem, 2vw, 1rem)', marginBottom: '22px' }}>
                {activeCategory ? 'No tours in this category yet — check back soon.' : 'African tours are coming soon. Become a member for early access.'}
              </p>
              {!activeCategory && (
                <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 26px', borderRadius: '9999px', background: gradient, color: 'white', fontWeight: 700, textDecoration: 'none', fontSize: '0.9rem' }}>
                  Become a Member <ArrowRight size={14} />
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── WHY AFRICA ── */}
      <section className="reveal-section africa-section-pad" style={{ background: 'white' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 56px)' }}>
            <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '10px', fontFamily: FONT }}>Why Travel Africa With Us</h2>
            <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '480px', margin: '0 auto', lineHeight: 1.65 }}>Premium, curated African experiences built on deep local expertise.</p>
          </div>
          <div className="africa-why-grid">
            {[
              { icon: Star, title: 'Luxury Standards', desc: 'Handpicked lodges, camps, and hotels that meet the highest international standards.' },
              { icon: Users, title: 'Expert Local Guides', desc: 'Licensed local guides with deep cultural knowledge and years of experience.' },
              { icon: Globe, title: 'All 54 Countries', desc: 'Access to tours across every corner of the African continent.' },
              { icon: MapPin, title: 'Off-the-Beaten Path', desc: 'Discover hidden gems beyond the mainstream tourist trail.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="reveal-item"
                style={{ background: '#f8fafc', borderRadius: '16px', padding: 'clamp(18px, 3vw, 26px)', border: '2px solid rgba(14,165,233,0.08)', transition: 'all 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#f0f9ff'; e.currentTarget.style.borderColor = 'rgba(14,165,233,0.22)' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = 'rgba(14,165,233,0.08)' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '13px', background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                  <Icon size={20} style={{ color: '#0369a1' }} />
                </div>
                <h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '7px', fontFamily: FONT }}>{title}</h3>
                <p style={{ fontSize: 'clamp(0.78rem, 1.8vw, 0.875rem)', color: '#587089', lineHeight: 1.62 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="reveal-section africa-section-pad" style={{ background: gradient, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '14px', fontFamily: FONT }}>Ready to Explore Africa?</h2>
          <p style={{ fontSize: 'clamp(0.92rem, 2vw, 1.1rem)', color: 'rgba(255,255,255,0.78)', marginBottom: '36px', lineHeight: 1.65 }}>
            Join Forever Young Tours for curated African experiences that go beyond tourism.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/membership" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(11px, 2vw, 14px) clamp(22px, 4vw, 32px)',
              borderRadius: '9999px', background: 'white', color: '#0369a1',
              fontWeight: 800, fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
              textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)',
            }}>
              Become a Member <ArrowRight size={15} />
            </Link>
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(11px, 2vw, 14px) clamp(22px, 4vw, 32px)',
              borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)',
              color: 'white', fontWeight: 700,
              fontSize: 'clamp(0.85rem, 2vw, 0.95rem)', textDecoration: 'none',
            }}>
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
