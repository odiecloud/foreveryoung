import React, { useState, useEffect, useMemo, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useScopedTours, useCountries, useRegions, useRecommendedTourId } from '../hooks/useConvex'
import TourCard from '../components/TourCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { Search, Mountain, Users, Ship, Building2, Leaf, Trophy, Mic2, Bus, Train, ArrowRight, Globe } from 'lucide-react'
import { useRequireSubscription } from '../hooks/useRequireSubscription'

// Detect MIME type from raw base64 magic bytes
const detectBase64Mime = (b64) => {
  try {
    const head = atob(b64.slice(0, 16))
    // PNG magic: \x89PNG
    if (head.startsWith('\x89PNG')) return 'image/png'
    // GIF magic: GIF87a or GIF89a
    if (head.startsWith('GIF8')) return 'image/gif'
    // WEBP: RIFF....WEBP
    if (head.startsWith('RIFF') && head.slice(8, 12) === 'WEBP') return 'image/webp'
    // JPEG: starts with \xFF\xD8
    if (head.charCodeAt(0) === 0xFF && head.charCodeAt(1) === 0xD8) return 'image/jpeg'
  } catch { /* ignore */ }
  return 'image/jpeg' // default fallback
}

// Resolves any image value (URL, base64 with prefix, raw base64) to a valid src string
const getImageSrc = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== 'string') return null
  // Already a valid data URI
  if (imageUrl.startsWith('data:')) return imageUrl
  // Absolute URL
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) return imageUrl
  // Real local path: starts with / AND has an image extension (not raw base64 /9j/...)
  if (imageUrl.startsWith('/') && /\.(jpe?g|png|gif|webp|svg|avif)(\?.*)?$/i.test(imageUrl)) return imageUrl
  // If it starts with /9j/ it's a raw JPEG base64 (not a real path)
  // Anything else that's reasonably long is treated as raw base64
  if (imageUrl.length > 100) {
    // Strip any accidental data URI prefix that got doubled
    const clean = imageUrl.startsWith('/9j/') ? imageUrl : imageUrl.replace(/^data:[^,]+,/, '')
    const mime = detectBase64Mime(clean)
    return `data:${mime};base64,${clean}`
  }
  return null
}

// Continents matching the Discover navbar tab
const NAVBAR_CONTINENTS = [
  { label: 'Africa',          slug: 'africa' },
  { label: 'Asia',            slug: 'asia' },
  { label: 'Asia Pacific',    slug: 'oceania' },
  { label: 'Caribbean',       slug: 'caribbean' },
  { label: 'Central America', slug: 'central-america' },
  { label: 'Europe',          slug: 'europe' },
  { label: 'Middle East',     slug: 'middle-east' },
  { label: 'North America',   slug: 'north-america' },
  { label: 'South America',   slug: 'south-america' },
]

const CONTINENT_IMAGES = {
  'africa':          '/images/africa.jpg',
  'asia':            '/images/christian-joudrey-9bdt03k4ujw-unsplash.jpg',
  'oceania':         '/images/philip-davis-D36S9FOHl-g-unsplash.jpg',
  'caribbean':       '/images/stlucia.jpg',
  'central-america': '/images/costarica.jpg',
  'europe':          '/images/joss-woodhead-3wFRlwS91yk-unsplash.jpg',
  'middle-east':     '/images/abdulrhman-alkhnaifer-kUANvJwGN4M-unsplash.jpg',
  'north-america':   '/images/sophia-simoes-caxORE4n3ic-unsplash.jpg',
  'south-america':   '/images/lisanto-D-zjBZPoWGk-unsplash.jpg',
}

// All continents are clickable — they all have pages
const CONTINENTS_WITH_TOURS = new Set(['africa', 'asia', 'oceania', 'caribbean', 'central-america', 'europe', 'middle-east', 'north-america', 'south-america'])

const FONT = "'Inter', system-ui, sans-serif"

// Map display label → DB category value
const CATEGORIES = [
  { label: 'Adventure Tours',    value: 'adventure_tours',   icon: Mountain },
  { label: 'Cultural Tours',     value: 'cultural_tours',    icon: Users },
  { label: 'City Breaks',        value: 'city_break_tours',  icon: Building2 },
  { label: 'Agro Tours',         value: 'agro_tours',        icon: Leaf },
  { label: 'Cruises',            value: 'cruises_tours',     icon: Ship },
  { label: 'Sports Tourism',     value: 'sports_tours',      icon: Trophy },
  { label: 'Conferences & Expos',value: 'conference_tours',  icon: Mic2 },
  { label: 'Motorcoach Tours',   value: 'motorcoach_tours',  icon: Bus },
  { label: 'Rail Tours',         value: 'rail_tours',        icon: Train },
]

const Tours = () => {
  const navigate = useNavigate()
  const { requireSubscription } = useRequireSubscription()
  const toursRaw = useScopedTours('active')          // undefined = still loading
  const tours = Array.isArray(toursRaw) ? toursRaw : []
  const isLoading = toursRaw === undefined

  const allToursWithCanadaSample = tours

  const recommendedTourId = useRecommendedTourId()

  const [searchParams, setSearchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [selectedRegion, setSelectedRegion] = useState(searchParams.get('region') || '')
  const [selectedCountry, setSelectedCountry] = useState(searchParams.get('country') || '')
  const [selectedDate, setSelectedDate] = useState(searchParams.get('date') || '')
  const toursSectionRef = useRef(null)
  const [contCarouselIdx, setContCarouselIdx] = useState(0)
  const [contVisible, setContVisible] = useState(5)

  useEffect(() => {
    const updateContVisible = () => {
      if (window.innerWidth < 480) setContVisible(2)
      else if (window.innerWidth < 768) setContVisible(3)
      else setContVisible(5)
    }
    updateContVisible()
    window.addEventListener('resize', updateContVisible)
    return () => window.removeEventListener('resize', updateContVisible)
  }, [])

  const countries = useCountries('active') ?? []
  const regions = useRegions('active') ?? []

  const countriesById = useMemo(
    () => new Map(countries.map(c => [c._id, c])),
    [countries]
  )

  // Countries with pages — always show these + any from actual tours
  const COUNTRIES_WITH_PAGES = new Set([
    'rwanda', 'kenya', 'tanzania', 'ghana', 'south africa', 'morocco',
    'uganda', 'nigeria', 'egypt', 'united states', 'canada'
  ])

  // Only show countries that have pages or actual tours
  const uniqueCountries = useMemo(() => {
    const countryIdsWithTours = new Set(tours.map(t => t.countryId).filter(Boolean))
    const countryNamesWithTours = new Set(tours.flatMap(t => [
      (t.destinationCountry || '').toLowerCase(),
      (t.destination || '').toLowerCase()
    ]).filter(Boolean))

    const seen = new Set()
    return countries
      .filter(c => {
        const name = (c.name || '').trim()
        if (!name) return false
        return countryIdsWithTours.has(c._id) ||
               countryNamesWithTours.has(name.toLowerCase()) ||
               COUNTRIES_WITH_PAGES.has(name.toLowerCase())
      })
      .map(c => ({ ...c, normalizedName: c.name.trim() }))
      .filter(c => {
        const key = c.normalizedName.toLowerCase()
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })
      .sort((a, b) => a.normalizedName.localeCompare(b.normalizedName, undefined, { sensitivity: 'base' }))
  }, [countries, tours])

  useEffect(() => {
    setSearchTerm(searchParams.get('q') || '')
    setSelectedCategory(searchParams.get('category') || '')
    setSelectedRegion(searchParams.get('region') || '')
    setSelectedCountry(searchParams.get('country') || '')
    setSelectedDate(searchParams.get('date') || '')
  }, [searchParams])

  const selectedRegionCountryIds = useMemo(() => {
    if (!selectedRegion) return new Set()
    return new Set(countries.filter(c => c.regionId === selectedRegion).map(c => c._id))
  }, [countries, selectedRegion])

  const selectedRegionCountryNames = useMemo(() => {
    if (!selectedRegion) return new Set()
    return new Set(countries
      .filter(c => c.regionId === selectedRegion)
      .map(c => (c.name || '').toLowerCase())
      .filter(Boolean)
    )
  }, [countries, selectedRegion])

  const normalizedSearch = searchTerm.trim().toLowerCase()

  const filteredTours = useMemo(() => {
    return (tours || []).filter(tour => {
      const name = (tour.name || '').toLowerCase()
      const description = (tour.description || '').toLowerCase()
      const destination = (tour.destination || '').toLowerCase()
      const destinationCountry = (tour.destinationCountry || '').toLowerCase()
      const tourCategory = tour.category || ''

      const matchesSearch = !normalizedSearch ||
        name.includes(normalizedSearch) ||
        description.includes(normalizedSearch) ||
        destination.includes(normalizedSearch) ||
        destinationCountry.includes(normalizedSearch)

      const matchesCategory = !selectedCategory || tourCategory === selectedCategory

      const selectedCountryName = (countriesById.get(selectedCountry)?.name || '').toLowerCase()
      const matchesCountry = !selectedCountry ||
        tour.countryId === selectedCountry ||
        destinationCountry === selectedCountryName ||
        destination === selectedCountryName

      const matchesRegion = !selectedRegion ||
        tour.regionId === selectedRegion ||
        selectedRegionCountryIds.has(tour.countryId) ||
        selectedRegionCountryNames.has(destinationCountry) ||
        selectedRegionCountryNames.has(destination)

      const matchesDate = !selectedDate || (tour.startDate && new Date(tour.startDate) >= new Date(selectedDate))

      return matchesSearch && matchesCategory && matchesCountry && matchesRegion && matchesDate
    })
  }, [tours, normalizedSearch, selectedCategory, selectedCountry, selectedRegion, selectedDate, countriesById, selectedRegionCountryIds, selectedRegionCountryNames])

  const handleFilterSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (searchTerm) params.set('q', searchTerm)
    if (selectedCategory) params.set('category', selectedCategory)
    if (selectedRegion) params.set('region', selectedRegion)
    if (selectedCountry) params.set('country', selectedCountry)
    if (selectedDate) params.set('date', selectedDate)
    setSearchParams(params)
    setTimeout(() => {
      if (toursSectionRef.current) {
        const offset = 88
        const top = toursSectionRef.current.getBoundingClientRect().top + window.pageYOffset - offset
        window.scrollTo({ top, behavior: 'smooth' })
      }
    }, 90)
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedCategory('')
    setSelectedRegion('')
    setSelectedCountry('')
    setSelectedDate('')
    setSearchParams({})
  }

  const rawDestinationCount = useMemo(() => {
    return new Set((tours || []).map(t => (t.destinationCountry || t.destination || '').trim().toLowerCase()).filter(Boolean)).size
  }, [tours])

  const rawTypeCount = useMemo(() => {
    return new Set((tours || []).map(t => t.category).filter(Boolean)).size
  }, [tours])

  const toursCount = tours.length
  const countriesCount = countries.length
  const regionsCount = regions.length
  const activeFiltersCount = [searchTerm, selectedCategory, selectedRegion, selectedCountry, selectedDate].filter(Boolean).length
  const activeCategoryLabel = CATEGORIES.find(c => c.value === selectedCategory)?.label || ''

  const featuredTour = (() => {
    // If still loading recommendedTourId, try to show first available tour as preview
    if (recommendedTourId === undefined) {
      // Still loading — try first featured or active tour as a placeholder
      const firstFeatured = tours.find(t => t.featured) || tours[0] || null
      return firstFeatured
    }
    if (!recommendedTourId || recommendedTourId === 'null') {
      // No recommendation set — fallback to first featured/active tour
      return tours.find(t => t.featured) || tours[0] || null
    }
    const t = tours.find(x => x._id === recommendedTourId)
    return t ?? (tours.find(t => t.featured) || tours[0] || null)
  })()

  const showFeatured = !!featuredTour && !selectedCategory && !searchTerm

  const handleFeaturedClick = () => {
    if (!featuredTour) return
    requireSubscription(() => navigate(`/tour/${featuredTour._id}`))
  }

  const searchPlaceholder = 'Search destinations, cities...'

  return (
    <>
      {/* HERO */}
      <section style={{ minHeight: '760px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <div className="absolute inset-0">
          <img src="/images/rohit-varma-fMie92h_Hg0-unsplash.jpg" alt="Travel destinations" className="w-full h-full object-cover" style={{ minHeight: '760px' }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.04)' }} />
        <div className="max-w-6xl mx-auto w-full relative z-10" style={{ padding: 'clamp(6rem, 12vw, 8rem) 24px 4rem' }}>
          <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
            <h1 className="font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.7rem)', lineHeight: 1.05, letterSpacing: '-0.02em', textShadow: '0 16px 36px rgba(15, 23, 42, 0.28)' }}>
              Discover 10,000+ <span style={{ color: '#7dd3fc' }}>Destinations</span> Across All Continents
            </h1>
            <p className="text-white/90 mb-10 max-w-3xl mx-auto font-medium" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.95rem, 2vw, 1.2rem)', textShadow: '0 14px 32px rgba(15, 23, 42, 0.18)' }}>
              Your worldwide journey begins here. Explore cities, cultures, adventures and experiences that last a lifetime.
            </p>
          </div>

          <div className="tours-hero-search" style={{ marginTop: '36px' }}>
            <style>{`
              .tours-hero-search { max-width: 1120px; margin: 0 auto; }
              .tours-search-card { background: rgba(255,255,255,0.96); border-radius: 28px; padding: 24px 28px; box-shadow: 0 28px 90px rgba(15,23,42,0.12); border: 1px solid rgba(15,23,42,0.08); }
              .tours-search-row { display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap; }
              .tours-search-field { flex: 1; min-width: 140px; }
              .tours-search-field label { display: block; margin-bottom: 6px; font-size: 0.75rem; font-weight: 700; color: #334155; text-transform: uppercase; letter-spacing: 0.04em; font-family: Inter, sans-serif; }
              .tours-search-field input,
              .tours-search-field select { width: 100%; padding: 12px 14px; border-radius: 14px; border: 1px solid #d1d5db; font-size: 0.92rem; font-family: Inter, sans-serif; outline: none; background: white; box-shadow: inset 0 1px 2px rgba(15,23,42,0.05); }
              .tours-search-field input::placeholder { color: #94a3b8; }
              .tours-search-btn { flex-shrink: 0; padding: 12px 28px; border: none; border-radius: 14px; background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%); color: white; font-weight: 800; font-size: 0.95rem; font-family: Inter, sans-serif; cursor: pointer; transition: transform .2s ease, box-shadow .2s ease; white-space: nowrap; align-self: flex-end; }
              .tours-search-btn:hover { transform: translateY(-1px); box-shadow: 0 14px 26px rgba(14,165,233,0.25); }
              .tours-search-summary { margin-top: 20px; display: flex; gap: 12px; flex-wrap: wrap; }
              .tours-search-stat { background: #f8fafc; border-radius: 12px; border: 1px solid rgba(226,232,240,0.85); padding: 12px 16px; text-align: center; flex: 1; min-width: 80px; }
              .tours-search-stat strong { display: block; font-size: 1.1rem; color: #0f172a; margin-bottom: 4px; line-height: 1.05; }
              .tours-search-stat span { display: block; color: #64748b; font-size: 0.78rem; line-height: 1.5; }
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

            <div className="tours-search-card">
              <form onSubmit={handleFilterSubmit}>
                <div className="tours-search-row">
                  <div className="tours-search-field">
                    <label>Search</label>
                    <input type="text" placeholder={searchPlaceholder} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                  </div>
                  <div className="tours-search-field">
                    <label>Category</label>
                    <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
                      <option value="">All Types</option>
                      {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                    </select>
                  </div>
                  <div className="tours-search-field">
                    <label>Continent</label>
                    <select value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)}>
                      <option value="">All Continents</option>
                      {NAVBAR_CONTINENTS.map(c => {
                        const region = regions.find(r => r.slug === c.slug || r.name?.toLowerCase() === c.label.toLowerCase())
                        return <option key={c.slug} value={region?._id || c.slug}>{c.label}</option>
                      })}
                    </select>
                  </div>
                  <div className="tours-search-field">
                    <label>Country</label>
                    <select value={selectedCountry} onChange={e => setSelectedCountry(e.target.value)}>
                      <option value="">All Countries</option>
                      {uniqueCountries.map((c, idx) => <option key={`${c._id || c.normalizedName}-${idx}`} value={c._id}>{c.normalizedName}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="tours-search-btn">Search</button>
                </div>
              </form>
              <div className="tours-search-summary">
                <div className="tours-search-stat"><strong>{rawDestinationCount || 0}+</strong><span>Destinations</span></div>
                <div className="tours-search-stat"><strong>{countriesCount || 0}+</strong><span>Countries</span></div>
                <div className="tours-search-stat"><strong>{regionsCount || 0}+</strong><span>Continents</span></div>
                <div className="tours-search-stat"><strong>{rawTypeCount || 0}+</strong><span>Tour Types</span></div>
                <div className="tours-search-stat"><strong>24/7</strong><span>Support</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE BY CONTINENT */}
      <section style={{ padding: '36px 0 0', background: '#fff' }}>
        <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, letterSpacing: '-0.02em' }}>Explore by Continent</h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setContCarouselIdx(i => Math.max(0, i - 1))}
              disabled={contCarouselIdx === 0}
              style={{ width: '32px', height: '32px', borderRadius: '50%', background: contCarouselIdx === 0 ? '#f1f5f9' : 'white', border: '1.5px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', cursor: contCarouselIdx === 0 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
            >
              <svg width="14" height="14" fill="none" stroke={contCarouselIdx === 0 ? '#94a3b8' : '#0369a1'} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button
              onClick={() => setContCarouselIdx(i => Math.min(NAVBAR_CONTINENTS.length - contVisible, i + 1))}
              disabled={contCarouselIdx >= NAVBAR_CONTINENTS.length - contVisible}
              style={{ width: '32px', height: '32px', borderRadius: '50%', background: contCarouselIdx >= NAVBAR_CONTINENTS.length - contVisible ? '#f1f5f9' : 'white', border: '1.5px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', cursor: contCarouselIdx >= NAVBAR_CONTINENTS.length - contVisible ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, pointerEvents: contCarouselIdx >= NAVBAR_CONTINENTS.length - contVisible ? 'none' : 'auto' }}
            >
              <svg width="14" height="14" fill="none" stroke={contCarouselIdx >= NAVBAR_CONTINENTS.length - contVisible ? '#94a3b8' : '#0369a1'} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
        <style>{`
          .cont-track { display: flex; gap: 14px; transition: transform 0.4s cubic-bezier(0.22,1,0.36,1); }
          .cont-card { flex: 0 0 calc((100% - 4 * 14px) / 5); border-radius: 16px; overflow: hidden; position: relative; height: 130px; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; box-shadow: 0 4px 16px rgba(0,0,0,0.12); }
          .cont-card:hover { transform: translateY(-3px); box-shadow: 0 10px 28px rgba(0,0,0,0.22); }
          @media (max-width: 768px) {
            .cont-card { flex: 0 0 calc((100% - 2 * 14px) / 3) !important; height: 110px; }
          }
          @media (max-width: 480px) {
            .cont-card { flex: 0 0 calc((100% - 14px) / 2) !important; height: 100px; }
          }
        `}</style>
        <div style={{ overflow: 'hidden', padding: '0 24px 24px', maxWidth: '1152px', margin: '0 auto' }}>
          <div
            className="cont-track"
            style={{ transform: `translateX(calc(-${contCarouselIdx} * (calc((100% - ${(contVisible - 1)} * 14px) / ${contVisible}) + 14px)))` }}
          >
            {NAVBAR_CONTINENTS.map(cont => {
              const img = CONTINENT_IMAGES[cont.slug]
              return (
                <div
                  key={cont.slug}
                  className="cont-card"
                  onClick={() => navigate(`/discover/${cont.slug}`)}
                >
                  {img ? <img src={img} alt={cont.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)' }} />}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.1) 60%)' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '10px 12px' }}>
                    <p style={{ color: 'white', fontWeight: 800, fontSize: '0.85rem', fontFamily: FONT, margin: 0, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>{cont.label}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* TOURS GRID */}
      <section ref={toursSectionRef} style={{ padding: '48px 24px 64px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)', minHeight: '400px' }}>
        <div style={{ maxWidth: '1152px', margin: '0 auto' }}>

          {!(selectedCategory || searchTerm || selectedCountry || selectedRegion || selectedDate) && (
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, letterSpacing: '-0.02em' }}>All Tours</h2>
              <p style={{ color: '#64748b', fontFamily: FONT, fontSize: '0.9rem', marginTop: '4px' }}>{tours.length} tour{tours.length !== 1 ? 's' : ''} available</p>
            </div>
          )}

          {(selectedCategory || searchTerm || selectedCountry || selectedRegion || selectedDate) && (
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, letterSpacing: '-0.02em' }}>
                {activeCategoryLabel || 'Search Results'}
              </h2>
              {!isLoading && (
                <p style={{ color: '#64748b', fontFamily: FONT, fontSize: '0.9rem', marginTop: '4px' }}>
                  {filteredTours.length} tour{filteredTours.length !== 1 ? 's' : ''} found
                </p>
              )}
            </div>
          )}

          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '60px 20px' }}>
              <LoadingSpinner size="sm" text="Loading tours..." />
            </div>
          ) : filteredTours.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <p style={{ fontSize: '1rem', color: '#64748b', fontFamily: FONT, marginBottom: '16px' }}>
                {searchTerm ? `No tours found matching "${searchTerm}"` : 'No tours found with the selected filters.'}
              </p>
              <p style={{ fontSize: '0.9rem', color: '#94a3b8', fontFamily: FONT, marginBottom: '24px' }}>Try adjusting your filters or clear them to show all tours.</p>
              <button
                onClick={clearFilters}
                style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', border: 'none', borderRadius: '9999px', fontWeight: 600, cursor: 'pointer', fontFamily: FONT }}
              >
                View All Tours
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '26px' }}>
              {filteredTours.map((tour, idx) => (
                <TourCard key={tour._id || idx} tour={tour} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* TOUR TYPES INFO */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: FONT, textAlign: 'center', marginBottom: '64px' }}>
            Types of Tours
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Mountain,  title: 'Adventure Tours',  desc: "Thrilling experiences in nature's most magnificent settings" },
              { icon: Users,     title: 'Cultural Tours',   desc: 'Immerse yourself in traditions, heritage, and local communities' },
              { icon: Ship,      title: 'Cruises',          desc: 'Luxury ocean voyages with unparalleled comfort and elegance' },
              { icon: Building2, title: 'City Breaks',      desc: 'Urban exploration with sophisticated experiences' },
            ].map((type, i) => (
              <div key={i} className="card text-center hover:shadow-2xl transition-all duration-300 group">
                <div className="flex justify-center mb-6">
                  <div className="p-4 rounded-full bg-gradient-to-br from-sky-100 to-blue-100 group-hover:from-sky-200 group-hover:to-blue-200 transition-all">
                    <type.icon className="w-8 h-8 text-sky-600" />
                  </div>
                </div>
                <h4 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: FONT, marginBottom: '12px' }}>{type.title}</h4>
                <p style={{ fontSize: '0.98rem', color: '#587089', fontFamily: FONT, lineHeight: 1.6 }}>{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Tours
