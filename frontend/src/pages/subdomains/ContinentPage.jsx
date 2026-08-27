import React, { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Clock, Users, Globe, ChevronRight, Star, Search } from 'lucide-react'
import Footer from '../../components/Footer'
import SubdomainNav from './SubdomainNav'
import { useRegionBySlug, useCountriesByRegion, useToursByRegionWithFallback } from '../../hooks/useApi'
import useReveal from '../../hooks/useReveal'
import { CONTINENT_COUNTRIES } from '../../data/continentCountries'

const FONT = "'Inter', system-ui, sans-serif"

const TOUR_CATEGORIES = [
  { label: 'All Tours', value: null },
  { label: 'Adventure', value: 'adventure_tours' },
  { label: 'Cultural', value: 'cultural_tours' },
  { label: 'City Breaks', value: 'city_break_tours' },
  { label: 'Agro Tours', value: 'agro_tours' },
  { label: 'Rail Tours', value: 'rail_tours' },
  { label: 'Cruises', value: 'cruises_tours' },
]

const NAVBAR_CONTINENTS = [
  { label: 'Africa', slug: 'africa' },
  { label: 'Asia', slug: 'asia' },
  { label: 'Asia Pacific', slug: 'oceania' },
  { label: 'Caribbean', slug: 'caribbean' },
  { label: 'Central America', slug: 'central-america' },
  { label: 'Europe', slug: 'europe' },
  { label: 'Middle East', slug: 'middle-east' },
  { label: 'North America', slug: 'north-america' },
  { label: 'South America', slug: 'south-america' },
]

const AVAILABLE_COUNTRIES = new Set(['Rwanda', 'United States', 'Canada', 'Jordan'])

const SUBREGION_COUNTRIES = {
  'East Africa': ['Rwanda', 'Kenya', 'Tanzania', 'Uganda'],
  'West Africa': ['Ghana', 'Nigeria', 'Senegal'],
  'Southern Africa': ['South Africa', 'Zimbabwe', 'Botswana'],
  'North Africa': ['Morocco', 'Egypt', 'Tunisia'],
  'Central Africa': ['DRC', 'Cameroon', 'Gabon'],
  'South America': ['Brazil', 'Peru', 'Argentina', 'Colombia', 'Chile'],
  'Central America': ['Costa Rica', 'Panama', 'Belize'],
  'North America': ['United States', 'Canada', 'Mexico'],
  'Caribbean': ['Jamaica', 'Barbados', 'Bahamas', 'Cuba'],
  'Europe': ['France', 'Italy', 'Spain', 'Germany', 'Switzerland'],
  'Asia': ['Thailand', 'Japan', 'Vietnam', 'India'],
  'Middle East': ['UAE', 'Jordan', 'Oman'],
  'Oceania': ['Australia', 'New Zealand', 'Fiji'],
}

const isSubregionAvailable = (subregionName) => {
  const countries = SUBREGION_COUNTRIES[subregionName] || []
  return countries.some(country => AVAILABLE_COUNTRIES.has(country))
}

const detectBase64Mime = (b64) => {
  try {
    const head = atob(b64.slice(0, 16))
    if (head.startsWith('\x89PNG')) return 'image/png'
    if (head.startsWith('GIF8')) return 'image/gif'
    if (head.charCodeAt(0) === 0xFF && head.charCodeAt(1) === 0xD8) return 'image/jpeg'
  } catch { /* ignore */ }
  return 'image/jpeg'
}

const getImageSrc = (src) => {
  if (!src || typeof src !== 'string') return null
  if (src.startsWith('data:')) return src
  if (src.startsWith('http://') || src.startsWith('https://')) return src
  if (src.startsWith('/') && /\.(jpe?g|png|gif|webp|svg|avif)(\?.*)?$/i.test(src)) return src
  if (src.length > 100) {
    const clean = src.replace(/^data:[^,]+,/, '')
    const mime = detectBase64Mime(clean)
    return `data:${mime};base64,${clean}`
  }
  return null
}

const resolveTourImage = (tour) => {
  const src = getImageSrc(tour.imageUrl) || getImageSrc(tour.coverimagae)
  if (src) return src
  try {
    const imgs = JSON.parse(tour.tourImagesJson || '[]')
    if (Array.isArray(imgs) && imgs.length > 0) return getImageSrc(imgs[0]?.url || imgs[0]) || null
  } catch { /* ignore */ }
  return null
}

/**
 * Reusable continent page template.
 * Props:
 *   regionSlug      – DB slug for the region (e.g. "caribbean")
 *   regionName      – Display name (e.g. "The Caribbean")
 *   tagline         – Subtitle shown under the main heading
 *   heroImage       – Hero background path/URL
 *   accentFrom      – CSS gradient start colour (default: #0c1f32)
 *   accentTo        – CSS gradient end colour  (default: #0369a1)
 *   staticCountries – Fallback country cards when Convex has no data yet
 *                     [{ name, img, desc }]
 *   whyItems        – 4 "Why travel here" cards [{ icon, title, desc }]
 */
const ContinentPage = ({
  regionSlug,
  regionName,
  tagline,
  heroImage,
  accentFrom = '#0c1f32',
  accentTo = '#0369a1',
  staticCountries = [],
  whyItems = [],
  countryNames = [],
  subRegions = [],
  showDestinationsSection = true,
}) => {
  useReveal()
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [heroSearch, setHeroSearch] = useState('')
  const [heroContinent, setHeroContinent] = useState('')
  const [heroCountry, setHeroCountry] = useState('')
  useEffect(() => { document.title = `${regionName} Tours | Forever Young Tours` }, [regionName])

  const region = useRegionBySlug(regionSlug)

  // Derive country names from staticCountries if not explicitly provided
  const resolvedCountryNames = countryNames.length > 0
    ? countryNames
    : CONTINENT_COUNTRIES[regionSlug] || staticCountries.map(c => c.name)

  const heroCountryList = useMemo(() => resolvedCountryNames, [resolvedCountryNames])

  const handleHeroSearch = (e) => {
    e.preventDefault()

    if (heroCountry) {
      const canonicalSlugMap = {
        'Rwanda': 'discover-rw', 'Kenya': 'discover-ke', 'Ghana': 'discover-gh', 'Morocco': 'discover-ma',
        'Tanzania': 'discover-tz', 'South Africa': 'discover-za', 'Uganda': 'discover-ug', 'Nigeria': 'discover-ng',
        'Egypt': 'discover-eg', 'United States': 'discover-us', 'Canada': 'discover-ca', 'Mexico': 'discover-mx',
      }
      const countrySlug = canonicalSlugMap[heroCountry] || `discover-${heroCountry.toLowerCase().replace(/[^a-z0-9]/g, '')}`
      const host = typeof window !== 'undefined' ? window.location.hostname : ''
      const isLocalDev = host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)
      if (isLocalDev) {
        navigate(`/subdomains/country/${countrySlug}`)
      } else {
        const publicHost = countrySlug.startsWith('visit-') ? `discover-${countrySlug.slice(6)}` : countrySlug
        window.location.assign(`https://${publicHost}.iforeveryoungtours.com`)
      }
      return
    }

    if (heroContinent) {
      navigate(`/discover/${heroContinent}`)
      return
    }

    const q = heroSearch.trim()
    if (q) {
      setSearchTerm(q)
      const destSection = document.querySelector('#destinations')
      if (destSection) destSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const convexCountries = useCountriesByRegion(region?._id) ?? []
  const rawTours = useToursByRegionWithFallback(region?._id, resolvedCountryNames)
  const isLoadingTours = region === undefined || (region !== null && rawTours === undefined)
  const allTours = rawTours ?? []
  const filteredTours = useMemo(() => {
    let tours = activeCategory ? allTours.filter(t => t.category === activeCategory) : allTours
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase()
      tours = tours.filter(t =>
        t.name?.toLowerCase().includes(term) ||
        t.description?.toLowerCase().includes(term)
      )
    }
    return tours
  }, [allTours, activeCategory, searchTerm])

  // Merge static fallback with live Convex countries
  const baseCountries = staticCountries.length > 0
    ? staticCountries.map(sc => {
      const cx = convexCountries.find(c => c.name?.toLowerCase() === sc.name.toLowerCase())
      return { ...sc, convexImg: sc.img ? null : cx?.imageUrl }
    })
    : convexCountries.map(c => ({ name: c.name, img: c.imageUrl, desc: c.description || '', convexImg: null }))

  const displayCountries = useMemo(() => {
    if (!searchTerm.trim()) return baseCountries
    const term = searchTerm.toLowerCase()
    return baseCountries.filter(c => c.name.toLowerCase().includes(term))
  }, [baseCountries, searchTerm])

  const getTourHref = (id) => {
    const isLocalDev = typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(window.location.hostname))
    return isLocalDev ? `/subdomains/${regionSlug}/tour/${id}` : `/tour/${id}`
  }

  const gradient = `linear-gradient(135deg, ${accentFrom} 0%, ${accentTo} 100%)`
  const gradientLight = `linear-gradient(160deg, rgba(12,31,50,0.72) 0%, rgba(3,105,161,0.42) 55%, rgba(14,165,233,0.22) 100%)`

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      {/* Responsive styles */}
      <style>{`
        .cp-hero {
          height: 100vh;
          min-height: 600px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cp-hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }
        .cp-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          text-align: center;
        }
        @media (max-width: 480px) {
          .cp-stats-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
        }
        .cp-countries-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
        @media (max-width: 640px) {
          .cp-countries-grid { grid-template-columns: 1fr; gap: 16px; }
        }
        .cp-tours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
        @media (max-width: 640px) {
          .cp-tours-grid { grid-template-columns: 1fr; gap: 16px; }
        }
        .cp-why-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          gap: 18px;
        }
        @media (max-width: 640px) {
          .cp-why-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
        }
        @media (max-width: 380px) {
          .cp-why-grid { grid-template-columns: 1fr; }
        }
        .cp-hero-btns {
          display: flex;
          gap: 12px;
          justify-content: center;
          flex-wrap: wrap;
        }
        .cp-hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 28px;
          border-radius: 9999px;
          background: white;
          font-weight: 800;
          font-size: clamp(0.82rem, 2.5vw, 0.95rem);
          text-decoration: none;
          box-shadow: 0 6px 28px rgba(0,0,0,0.28);
          transition: transform 0.2s;
          white-space: nowrap;
        }
        .cp-hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 28px;
          border-radius: 9999px;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255,255,255,0.38);
          color: white;
          font-weight: 700;
          font-size: clamp(0.82rem, 2.5vw, 0.95rem);
          text-decoration: none;
          transition: transform 0.2s;
          white-space: nowrap;
        }
        .cp-section-pad {
          padding: 80px 24px;
        }
        @media (max-width: 768px) {
          .cp-section-pad { padding: 56px 16px; }
        }
        @media (max-width: 480px) {
          .cp-section-pad { padding: 40px 14px; }
          .cp-hero-btn-primary, .cp-hero-btn-secondary { padding: 11px 20px; }
        }
        .cp-card-country {
          border-radius: 20px;
          overflow: hidden;
          background: white;
          border: 2px solid rgba(14,165,233,0.1);
          box-shadow: 0 4px 24px rgba(14,165,233,0.07);
          transition: all 0.3s ease;
        }
        .cp-card-country:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 44px rgba(14,165,233,0.18);
        }
        .cp-card-country:hover .cp-coming-soon-overlay {
          background: rgba(0,0,0,0.45) !important;
        }
        .cp-card-country:hover .cp-coming-soon-text {
          opacity: 1 !important;
        }
        .cp-filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          margin-bottom: 40px;
        }
        @media (max-width: 480px) {
          .cp-filter-bar { gap: 6px; margin-bottom: 28px; }
        }
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <SubdomainNav label={regionName} showBackButton />

      {/* ── HERO ── */}
      <section
        className="cp-hero"
        style={{
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background image */}
        <div
          className="cp-hero-bg"
          style={{
            backgroundImage: `url(${heroImage || '/images/damian-patkowski-T-LfvX-7IVg-unsplash.jpg'})`,
          }}
        />

        {/* Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(160deg, rgba(12,31,50,0.76) 0%, rgba(14,165,233,0.26) 100%)',
          }}
        />

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
            pointerEvents: 'none',
            userSelect: 'none',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              textAlign: 'center',
              transform: 'translateY(-2%)',
            }}
          >
            {/* Main giant word */}
            <span
              style={{
                display: 'block',
                fontFamily: FONT,
                fontSize: 'clamp(7rem, 22vw, 20rem)',
                fontWeight: 900,
                lineHeight: 0.78,
                letterSpacing: '-0.075em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                color: 'rgba(255,255,255,0.105)',
                textShadow: '0 6px 35px rgba(0,0,0,0.08)',
                filter: 'blur(0.15px)',
              }}
            >
              {regionName}
            </span>
            <div
              style={{
                position: 'absolute',
                left: '10%',
                right: '10%',
                bottom: '-20%',
                height: '45%',
                background:
                  'linear-gradient(to bottom, rgba(255,255,255,0.025), transparent)',
                filter: 'blur(18px)',
              }}
            />
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 10,
            textAlign: 'center',
            padding: '0 20px',
            maxWidth: '820px',
            margin: '0 auto',
            width: '100%',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              padding: '6px 18px',
              borderRadius: '9999px',
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'rgba(255,255,255,0.92)',
              fontSize: 'clamp(0.62rem, 1.5vw, 0.72rem)',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: '20px',
              fontFamily: FONT,
            }}
          >
            Forever Young Tours · {regionName}
          </span>

          <h1
            style={{
              fontSize: 'clamp(2.7rem, 6.3vw, 4.95rem)',
              fontWeight: 900,
              color: 'white',
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
              marginBottom: '20px',
              textShadow: '0 4px 20px rgba(0,0,0,0.4)',
              fontFamily: FONT,
            }}
          >
            <span
              style={{
                fontWeight: 300,
                letterSpacing: '0.04em',
                fontFamily:
                  "'Copperplate Light', 'Copperplate Gothic Light', 'Copperplate', sans-serif",
              }}
            >
              Discover
            </span>{' '}
            <span style={{ whiteSpace: 'nowrap' }}>{regionName}</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(0.92rem, 2.2vw, 1.15rem)',
              color: 'rgba(255,255,255,0.86)',
              lineHeight: 1.68,
              marginBottom: '36px',
              maxWidth: '580px',
              margin: '0 auto 36px',
              fontFamily: FONT,
            }}
          >
            {tagline}
          </p>

          <div className="tours-hero-search hero-search-wrap" style={{ marginTop: '22px', marginLeft: 0 }}>
            <style>{`
              .tours-hero-search { max-width: 980px; margin: 0 auto; }
              .tours-search-card { background: linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(236,249,255,0.88) 40%, rgba(217,235,255,0.8) 100%); border-radius: 24px; padding: 18px 20px; box-shadow: 0 28px 76px rgba(14,165,233,0.12); border: 1px solid rgba(190,219,255,0.92); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); position: relative; overflow: hidden; }
              .tours-search-card::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at top left, rgba(255,255,255,0.88), rgba(255,255,255,0) 42%), radial-gradient(circle at 85% 18%, rgba(56,189,248,0.12), rgba(56,189,248,0) 22%), linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0)); pointer-events: none; }
              .tours-search-row { display: flex; gap: 10px; align-items: flex-end; flex-wrap: wrap; position: relative; z-index: 1; }
              .tours-search-card * { position: relative; z-index: 1; }
              .tours-search-field { flex: 1; min-width: 140px; }
              .tours-search-field label { display: block; margin-bottom: 6px; font-size: 0.72rem; font-weight: 700; color: #334155; text-transform: uppercase; letter-spacing: 0.04em; font-family: Inter, sans-serif; }
              .tours-search-field input,
              .tours-search-field select { width: 100%; padding: 10px 12px; border-radius: 12px; border: 1px solid #d1d5db; font-size: 0.88rem; font-family: Inter, sans-serif; outline: none; background: white; box-shadow: inset 0 1px 2px rgba(15,23,42,0.05); }
              .tours-search-field input::placeholder { color: #94a3b8; }
              .tours-search-btn { flex-shrink: 0; padding: 10px 22px; border: none; border-radius: 12px; background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%); color: white; font-weight: 800; font-size: 0.92rem; font-family: Inter, sans-serif; cursor: pointer; transition: transform .2s ease, box-shadow .2s ease; white-space: nowrap; align-self: flex-end; }
              .tours-search-btn:hover { transform: translateY(-1px); box-shadow: 0 12px 22px rgba(14,165,233,0.22); }
              .tours-search-summary { margin-top: 16px; display: flex; gap: 10px; flex-wrap: wrap; }
              .tours-search-stat { background: #f8fafc; border-radius: 12px; border: 1px solid rgba(226,232,240,0.85); padding: 10px 12px; text-align: center; flex: 1; min-width: 72px; }
              .tours-search-stat strong { display: block; font-size: 1rem; color: #0f172a; margin-bottom: 3px; line-height: 1.05; }
              .tours-search-stat span { display: block; color: #64748b; font-size: 0.74rem; line-height: 1.4; }
              @media (max-width: 640px) {
                .tours-search-summary { display: flex; gap: 6px; margin-top: 10px; }
                .tailor-made-stat { display: none; }
                .tours-search-stat { padding: 7px 4px; min-width: 0; }
                .tours-search-stat strong { font-size: 0.82rem; }
                .tours-search-stat span { font-size: 0.62rem; }
                .tours-search-card { padding: 16px 14px; border-radius: 18px; animation: none; }
                .tours-search-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; align-items: end; }
                .tours-search-btn { grid-column: 1 / -1; width: 100%; padding: 11px; font-size: 0.9rem; border-radius: 12px; }
                .tours-search-field input, .tours-search-field select { padding: 9px 10px; font-size: 0.82rem; border-radius: 10px; }
                .tours-search-field label { font-size: 0.65rem; margin-bottom: 4px; }
              }
              @media (min-width: 641px) and (max-width: 1023px) {
                .tours-search-card { padding: 18px 20px; border-radius: 20px; animation: none; }
                .tours-search-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: end; }
                .tours-search-btn { grid-column: 1 / -1; width: 100%; padding: 11px; font-size: 0.9rem; border-radius: 12px; }
                .tours-search-field input, .tours-search-field select { padding: 10px 12px; font-size: 0.88rem; border-radius: 12px; }
                .tours-search-summary { gap: 8px; margin-top: 14px; }
                .tours-search-stat { padding: 8px 6px; }
                .tours-search-stat strong { font-size: 0.9rem; }
                .tours-search-stat span { font-size: 0.68rem; }
              }
              @media (max-width: 768px) {
                .tours-search-card { padding: 18px 16px; border-radius: 20px; }
                .tours-search-row { flex-direction: column; gap: 10px; }
                .tours-search-field { min-width: 0; width: 100%; }
                .tours-search-field input, .tours-search-field select { padding: 11px 12px; font-size: 0.88rem; border-radius: 12px; }
                .tours-search-btn { width: 100%; padding: 12px; font-size: 0.9rem; border-radius: 12px; }
                .tours-search-summary { gap: 8px; }
                .tours-search-stat { padding: 10px 8px; min-width: 60px; }
                .tours-search-stat strong { font-size: 0.95rem; }
                .tours-search-stat span { font-size: 0.7rem; }
              }
            `}</style>

            <div className="tours-search-card" style={{ marginLeft: 0, maxWidth: '100%' }}>
              <form onSubmit={handleHeroSearch}>
                <div className="tours-search-row">
                  <div className="tours-search-field" style={{ flex: '1.4' }}>
                    <label>Where do you want to go?</label>
                    <input type="text" placeholder="Search destinations, countries..." value={heroSearch} onChange={e => setHeroSearch(e.target.value)} />
                  </div>
                  <div className="tours-search-field">
                    <label>Continent</label>
                    <select value={heroContinent} onChange={e => { setHeroContinent(e.target.value); setHeroCountry('') }}>
                      <option value="">All Continents</option>
                      {NAVBAR_CONTINENTS.map(c => <option key={c.slug} value={c.slug}>{c.label}</option>)}
                    </select>
                  </div>
                  <div className="tours-search-field">
                    <label>Country</label>
                    <select value={heroCountry} onChange={e => setHeroCountry(e.target.value)}>
                      <option value="">All Countries</option>
                      {heroCountryList.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="tours-search-btn">Search</button>
                </div>
              </form>
              <div className="tours-search-summary">
                <div className="tours-search-stat"><strong translate="no">10,000+</strong><span>Destinations</span></div>
                <div className="tours-search-stat"><strong translate="no">195+</strong><span>Countries</span></div>
                <div className="tours-search-stat"><strong translate="no">7</strong><span>Continents</span></div>
                <div className="tours-search-stat"><strong translate="no">25+</strong><span>Destination Types</span></div>
                <div className="tours-search-stat tailor-made-stat"><strong>Made</strong><span>Just for You</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DESTINATIONS ── */}
      {showDestinationsSection && displayCountries.length > 0 && (
        <section id="destinations" className="reveal-section cp-section-pad" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(24px, 4vw, 36px)' }}>
              <span style={{
                display: 'inline-block', padding: '5px 16px', borderRadius: '9999px',
                background: '#dbeafe', color: '#1d4ed8',
                fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px',
              }}>Destinations</span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.035em', marginBottom: '12px', fontFamily: FONT }}>
                {regionName} Destinations
              </h2>
              <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>
                Explore the most incredible destinations across {regionName}.
              </p>
            </div>
            {/* Search Bar */}
            <div className="reveal-item" style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
              <div style={{ position: 'relative' }}>
                <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', zIndex: 1 }} />
                <input
                  type="text"
                  placeholder="Search countries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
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
            <div className="cp-countries-grid">
              {displayCountries.map((country, i) => {
                const img = country.img || (country.convexImg ? getImageSrc(country.convexImg) : null)
                // Complete country → discover-xx subdomain map (public slugs)
                const SLUG_MAP = {
                  // Africa – East
                  'Rwanda': 'discover-rw', 'Kenya': 'discover-ke', 'Tanzania': 'discover-tz',
                  'Uganda': 'discover-ug', 'Ethiopia': 'discover-et', 'Burundi': 'discover-bi',
                  'Djibouti': 'discover-dj', 'Eritrea': 'discover-er', 'Somalia': 'discover-so',
                  'South Sudan': 'discover-ss',
                  // Africa – West
                  'Nigeria': 'discover-ng', 'Ghana': 'discover-gh', 'Senegal': 'discover-sn',
                  'Ivory Coast': 'discover-ci', 'Cameroon': 'discover-cm', 'Mali': 'discover-ml',
                  'Burkina Faso': 'discover-bf', 'Guinea': 'discover-gn', 'Benin': 'discover-bj',
                  'Togo': 'discover-tg', 'Sierra Leone': 'discover-sl', 'Gambia': 'discover-gm',
                  'Cape Verde': 'discover-cv',
                  // Africa – North
                  'Egypt': 'discover-eg', 'Morocco': 'discover-ma', 'Tunisia': 'discover-tn',
                  'Algeria': 'discover-dz', 'Libya': 'discover-ly', 'Sudan': 'discover-sd',
                  // Africa – Southern
                  'South Africa': 'discover-za', 'Zimbabwe': 'discover-zw', 'Zambia': 'discover-zm',
                  'Mozambique': 'discover-mz', 'Botswana': 'discover-bw', 'Namibia': 'discover-na',
                  'Madagascar': 'discover-mg', 'Malawi': 'discover-mw', 'Angola': 'discover-ao',
                  'Lesotho': 'discover-ls', 'Eswatini': 'discover-sz', 'Mauritius': 'discover-mu',
                  'Seychelles': 'discover-sc', 'Comoros': 'discover-km',
                  // Africa – Central
                  'DR Congo': 'discover-cd', 'Republic of Congo': 'discover-cg', 'Gabon': 'discover-ga',
                  'Central African Republic': 'discover-cf', 'Equatorial Guinea': 'discover-gq',
                  'São Tomé and Príncipe': 'discover-st',
                  // Middle East
                  'United Arab Emirates': 'discover-ae', 'Saudi Arabia': 'discover-sa',
                  'Jordan': 'discover-jor', 'Oman': 'discover-om', 'Qatar': 'discover-qa',
                  'Israel': 'discover-il', 'Lebanon': 'discover-lb',
                  // South Asia
                  'India': 'discover-in', 'Nepal': 'discover-np', 'Sri Lanka': 'discover-lk',
                  'Maldives': 'discover-mv', 'Bhutan': 'discover-bt', 'Bangladesh': 'discover-bd',
                  'Pakistan': 'discover-pk',
                  // Southeast Asia
                  'Thailand': 'discover-th', 'Vietnam': 'discover-vn', 'Indonesia': 'discover-id',
                  'Philippines': 'discover-ph', 'Malaysia': 'discover-my', 'Cambodia': 'discover-kh',
                  'Myanmar': 'discover-mm', 'Laos': 'discover-la', 'Singapore': 'discover-sg',
                  // East Asia
                  'Japan': 'discover-jp', 'China': 'discover-cn', 'South Korea': 'discover-kr',
                  'Taiwan': 'discover-tw', 'Mongolia': 'discover-mn',
                  // Oceania
                  'Australia': 'discover-au', 'New Zealand': 'discover-nz', 'Fiji': 'discover-fj',
                  'Papua New Guinea': 'discover-pg', 'Vanuatu': 'discover-vu', 'Samoa': 'discover-ws',
                  // North America
                  'United States': 'discover-us', 'Canada': 'discover-ca', 'Mexico': 'discover-mx',
                  // Caribbean
                  'Jamaica': 'discover-jm', 'Cuba': 'discover-cu', 'Trinidad and Tobago': 'discover-tt',
                  'Barbados': 'discover-bb', 'Bahamas': 'discover-bs', 'Dominican Republic': 'discover-do',
                  'Saint Lucia': 'discover-lc',
                  // South America
                  'Brazil': 'discover-br', 'Argentina': 'discover-ar', 'Peru': 'discover-pe',
                  'Colombia': 'discover-co', 'Chile': 'discover-cl', 'Ecuador': 'discover-ec',
                  'Bolivia': 'discover-bo',
                  // Western Europe
                  'France': 'discover-fr', 'Germany': 'discover-de', 'Italy': 'discover-it',
                  'Spain': 'discover-es', 'Portugal': 'discover-pt', 'United Kingdom': 'discover-gb',
                  'Netherlands': 'discover-nl', 'Belgium': 'discover-be', 'Switzerland': 'discover-ch',
                  'Austria': 'discover-at', 'Ireland': 'discover-ie', 'Luxembourg': 'discover-lu',
                  // Northern Europe
                  'Norway': 'discover-no', 'Sweden': 'discover-se', 'Denmark': 'discover-dk',
                  'Finland': 'discover-fi', 'Iceland': 'discover-is', 'Estonia': 'discover-ee',
                  'Latvia': 'discover-lv', 'Lithuania': 'discover-lt',
                  // Southern Europe
                  'Greece': 'discover-gr', 'Turkey': 'discover-tr', 'Croatia': 'discover-hr',
                  'Cyprus': 'discover-cy', 'Malta': 'discover-mt', 'Montenegro': 'discover-me',
                  // Eastern Europe
                  'Poland': 'discover-pl', 'Czech Republic': 'discover-cz', 'Hungary': 'discover-hu',
                  'Romania': 'discover-ro', 'Bulgaria': 'discover-bg', 'Serbia': 'discover-rs',
                  'Slovakia': 'discover-sk',
                }
                const isAvailable = AVAILABLE_COUNTRIES.has(country.name)
                const countrySlug = SLUG_MAP[country.name] || `discover-${country.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 4)}`
                const host = typeof window !== 'undefined' ? window.location.hostname : ''
                const isLocalDev = host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)
                const publicHost = countrySlug.startsWith('visit-') ? `discover-${countrySlug.slice(6)}` : countrySlug
                const countryHref = isLocalDev
                  ? `/subdomains/country/${countrySlug}`
                  : `https://${publicHost}.iforeveryoungtours.com`
                const CardTag = isAvailable && isLocalDev ? Link : isAvailable ? 'a' : 'div'
                const cardProps = isAvailable && isLocalDev
                  ? { to: countryHref }
                  : isAvailable ? { href: countryHref }
                  : {}
                return (
                  <CardTag key={i} {...cardProps} className="reveal-item cp-card-country" style={{ textDecoration: 'none', display: 'block', position: 'relative', cursor: isAvailable ? 'pointer' : 'default' }}>
                    <div style={{ height: 'clamp(160px, 25vw, 210px)', overflow: 'hidden', position: 'relative' }}>
                      {img
                        ? <img src={img} alt={country.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                        : <div style={{ width: '100%', height: '100%', background: gradient }} />
                      }
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)' }} />
                      {!isAvailable && (
                        <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '5px 12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <span style={{ color: 'white', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.05em', fontFamily: FONT }}>COMING SOON</span>
                        </div>
                      )}
                      {!isAvailable && (
                        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)', transition: 'background 0.3s ease', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="cp-coming-soon-overlay">
                          <div style={{ textAlign: 'center', color: 'white', opacity: 0, transition: 'opacity 0.3s ease' }} className="cp-coming-soon-text">
                            <div style={{ fontSize: '1.2rem', fontWeight: 900, fontFamily: FONT }}>Coming Soon</div>
                            <div style={{ fontSize: '0.7rem', opacity: 0.85, fontFamily: FONT, marginTop: '3px' }}>Tours launching soon</div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
                      <h3 style={{ fontSize: 'clamp(1.05rem, 2.5vw, 1.25rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', letterSpacing: '-0.025em', fontFamily: FONT }}>{country.name}</h3>
                      {country.desc && <p style={{ fontSize: 'clamp(0.8rem, 1.8vw, 0.88rem)', color: '#587089', lineHeight: 1.62, marginBottom: '16px' }}>{country.desc}</p>}
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                        color: isAvailable ? '#0369a1' : '#999', fontWeight: 700, fontSize: '0.82rem',
                        padding: '6px 14px', borderRadius: '9999px',
                        background: isAvailable ? '#eff6ff' : '#f0f0f0', border: isAvailable ? '1.5px solid #bfdbfe' : '1.5px solid #ddd',
                        pointerEvents: 'none',
                      }}>
                        {isAvailable ? `Explore ${country.name}` : 'Coming Soon'} {isAvailable && <ArrowRight size={13} />}
                      </div>
                    </div>
                  </CardTag>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── SUB-REGIONS ── */}
      {!showDestinationsSection && subRegions.length > 0 && (
        <section id="regions" className="reveal-section cp-section-pad" style={{ background: '#ffffff' }}>
          <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(24px, 4vw, 36px)' }}>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Explore by Region</span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.035em', marginBottom: '12px', fontFamily: FONT }}>
                {regionName} Regions
              </h2>
              <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>
                Explore {regionName} by region to discover the unique character of each area.
              </p>
            </div>
            <style>{`
              .sr-coming-soon-overlay {
                position: absolute;
                inset: 0;
                background: rgba(0,0,0,0);
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.3s ease;
                zIndex: 5;
              }
              .sr-coming-soon-card:hover .sr-coming-soon-overlay {
                background: rgba(0,0,0,0.45);
              }
              .sr-coming-soon-text {
                color: white;
                text-align: center;
                opacity: 0;
                transition: opacity 0.3s ease;
                font-size: 1.2rem;
                font-weight: 900;
              }
              .sr-coming-soon-card:hover .sr-coming-soon-text {
                opacity: 1;
              }
            `}</style>
            <div className="cp-countries-grid">
              {subRegions.map((region, i) => {
                const isAvailable = isSubregionAvailable(region.name)
                const CardTag = isAvailable ? Link : 'div'
                const cardProps = isAvailable ? { to: region.to } : {}
                
                return (
                  <CardTag key={i} {...cardProps} className={`reveal-item cp-card-country ${!isAvailable ? 'sr-coming-soon-card' : ''}`} style={{ textDecoration: 'none', display: 'block', position: 'relative', cursor: isAvailable ? 'pointer' : 'default' }}>
                    <div style={{ height: 'clamp(140px, 20vw, 180px)', overflow: 'hidden', position: 'relative' }}>
                      {region.img
                        ? <img src={region.img} alt={region.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: isAvailable ? 'transform 0.6s ease' : 'none' }}
                          onMouseEnter={e => isAvailable && (e.currentTarget.style.transform = 'scale(1.07)')}
                          onMouseLeave={e => isAvailable && (e.currentTarget.style.transform = 'scale(1)')} />
                        : <div style={{ width: '100%', height: '100%', background: gradient }} />
                      }
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)' }} />
                      {!isAvailable && (
                        <>
                          <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '5px 12px', display: 'flex', alignItems: 'center', gap: '4px', zIndex: 10 }}>
                            <span style={{ color: 'white', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.05em', fontFamily: FONT }}>COMING SOON</span>
                          </div>
                          <div className="sr-coming-soon-overlay">
                            <div className="sr-coming-soon-text">Coming Soon</div>
                          </div>
                        </>
                      )}
                    </div>
                    <div style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
                      <h3 style={{ fontSize: 'clamp(1.05rem, 2.5vw, 1.2rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>{region.name}</h3>
                      {region.desc && <p style={{ fontSize: 'clamp(0.8rem, 1.8vw, 0.88rem)', color: '#587089', lineHeight: 1.62, marginBottom: '16px' }}>{region.desc}</p>}
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: isAvailable ? '#0369a1' : '#999', fontWeight: 700, fontSize: '0.82rem', padding: '6px 14px', borderRadius: '9999px', background: isAvailable ? '#fef3c7' : '#f0f0f0', border: isAvailable ? '1.5px solid #fde68a' : '1.5px solid #ddd', pointerEvents: 'none' }}>
                        {isAvailable ? `Explore ${region.name}` : 'Coming Soon'} {isAvailable && <ArrowRight size={13} />}
                      </div>
                    </div>
                  </CardTag>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── TOURS ── */}
      <section id="tours" className="reveal-section cp-section-pad" style={{ background: 'linear-gradient(180deg, #ecfeff 0%, #cffafe 100%)' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(24px, 4vw, 36px)' }}>
            <span style={{
              display: 'inline-block', padding: '5px 16px', borderRadius: '9999px',
              background: '#cffafe', color: '#0369a1',
              fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px',
            }}>Curated</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.035em', marginBottom: '12px', fontFamily: FONT }}>
              {regionName} Tours
            </h2>
            <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '480px', margin: '0 auto', lineHeight: 1.65 }}>
              Handpicked experiences across {regionName}'s most extraordinary destinations.
            </p>
          </div>
          {/* Tour Search Bar */}
          <div className="reveal-item" style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', zIndex: 1 }} />
              <input
                type="text"
                placeholder="Search tours..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
          <div className="reveal-item cp-filter-bar">
            {TOUR_CATEGORIES.map(cat => {
              const active = activeCategory === cat.value
              return (
                <button key={cat.label} onClick={() => setActiveCategory(cat.value)}
                  style={{
                    padding: 'clamp(6px, 1.5vw, 8px) clamp(12px, 2.5vw, 20px)',
                    borderRadius: '9999px', fontSize: 'clamp(0.72rem, 1.8vw, 0.82rem)',
                    fontWeight: 600, cursor: 'pointer', fontFamily: FONT,
                    border: active ? 'none' : '1.5px solid #cbd5e1',
                    background: active ? gradient : 'white',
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

          {isLoadingTours ? (
            <div className="cp-tours-grid">
              {[1, 2, 3].map(i => (
                <div key={i} style={{ borderRadius: '18px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', animation: 'skeleton-pulse 1.6s ease-in-out infinite', animationDelay: `${i * 0.15}s` }}>
                  <div style={{ height: '175px', background: '#e2e8f0' }} />
                  <div style={{ padding: '18px 20px' }}>
                    <div style={{ height: '14px', background: '#e2e8f0', borderRadius: '8px', marginBottom: '10px', width: '78%' }} />
                    <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '6px', width: '55%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredTours.length > 0 ? (
            <div className="cp-tours-grid">
              {filteredTours.map(tour => (
                <div key={tour._id} className="reveal-item"
                  style={{ background: 'white', borderRadius: '18px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.15)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}>
                  <div style={{ height: '175px', background: gradient, position: 'relative', overflow: 'hidden' }}>
                    {(() => { const imgSrc = resolveTourImage(tour); return imgSrc ? <img src={imgSrc} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} /> : null })()}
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
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                      <Link to={getTourHref(tour._id)} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 16px', borderRadius: '9999px', background: gradient, color: 'white', fontSize: '0.76rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)' }}>
                        View <ArrowRight size={11} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="reveal-item" style={{ textAlign: 'center', padding: 'clamp(48px, 8vw, 80px) 24px', background: 'white', borderRadius: '20px', border: '2px solid rgba(14,165,233,0.1)' }}>
              <Globe size={52} style={{ color: '#bae6fd', marginBottom: '18px' }} />
              <h3 style={{ fontSize: 'clamp(1.1rem, 3vw, 1.3rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>Tours Coming Soon</h3>
              <p style={{ color: '#587089', fontSize: 'clamp(0.88rem, 2vw, 1rem)', marginBottom: '24px', maxWidth: '400px', margin: '0 auto 24px', lineHeight: 1.65 }}>
                {activeCategory
                  ? 'No tours in this category yet — check back soon.'
                  : `We're curating exceptional ${regionName} tours. Become a member for early access and priority booking.`}
              </p>
              {!activeCategory && (
                <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 28px', borderRadius: '9999px', background: gradient, color: 'white', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 16px rgba(14,165,233,0.3)', fontSize: '0.9rem' }}>
                  Become a Member <ArrowRight size={14} />
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── WHY TRAVEL HERE ── */}
      {whyItems.length > 0 && (
        <section className="reveal-section cp-section-pad" style={{ background: 'white' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 56px)' }}>
              <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '10px', fontFamily: FONT }}>
                Why Travel {regionName} With Us
              </h2>
              <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '460px', margin: '0 auto', lineHeight: 1.65 }}>
                Premium, curated experiences built on deep local expertise.
              </p>
            </div>
            <div className="cp-why-grid">
              {whyItems.map(({ icon: Icon, title, desc }, i) => (
                <div key={i} className="reveal-item"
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
      )}

      {/* ── CTA ── */}
      <section className="reveal-section cp-section-pad" style={{ background: gradient, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '640px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '14px', fontFamily: FONT }}>
            Ready to Explore {regionName}?
          </h2>
          <p style={{ fontSize: 'clamp(0.92rem, 2vw, 1.1rem)', color: 'rgba(255,255,255,0.78)', marginBottom: '36px', lineHeight: 1.65 }}>
            Join Forever Young Tours for curated {regionName} experiences that go beyond tourism.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/membership" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(11px, 2vw, 14px) clamp(22px, 4vw, 32px)',
              borderRadius: '9999px', background: 'white', color: accentTo,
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

export default ContinentPage
