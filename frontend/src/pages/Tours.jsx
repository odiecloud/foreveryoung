import React, { useState, useEffect, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useScopedTours, useCountries, useRegions } from '../hooks/useConvex'
import TourCard from '../components/TourCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { Search, Mountain, Users, Ship, Building2, Leaf, Trophy, Mic2, Bus, Train, ArrowRight, Sparkles, MapPin, Clock, DollarSign, Globe, Compass } from 'lucide-react'
import { useQuery } from 'convex/react'
import { api } from '../../../convex/_generated/api'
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
  const tours = toursRaw ?? []
  const isLoading = toursRaw === undefined

  const allToursWithCanadaSample = tours

  const recommendedTourId = useQuery(api.systemSettings.getRecommendedTourId, {})

  const [searchParams, setSearchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [selectedRegion, setSelectedRegion] = useState(searchParams.get('region') || '')
  const [selectedCountry, setSelectedCountry] = useState(searchParams.get('country') || '')
  const [selectedDate, setSelectedDate] = useState(searchParams.get('date') || '')

  const countries = useCountries('active') ?? []
  const regions = useRegions('active') ?? []

  const countriesById = useMemo(
    () => new Map(countries.map(c => [c._id, c])),
    [countries]
  )

  const uniqueCountries = useMemo(() => {
    const seen = new Set()
    const activeCountryIds = new Set(tours.map(t => t.countryId).filter(Boolean))
    const africanRegionIds = new Set(regions.filter(r => /africa/i.test(r.name || '')).map(r => r._id))

    return countries
      .filter(country => {
        const name = (country.name || '').trim()
        if (!name) return false
        const lower = name.toLowerCase()
        if (activeCountryIds.has(country._id)) return true
        if (africanRegionIds.has(country.regionId)) return true
        return ['united states', 'canada', 'mexico'].includes(lower)
      })
      .map(country => ({ ...country, normalizedName: country.name.trim() }))
      .filter(country => {
        const key = country.normalizedName.toLowerCase()
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })
      .sort((a, b) => {
        const priority = ['United States', 'Canada', 'Mexico']
        const aIdx = priority.findIndex(p => p.toLowerCase() === a.normalizedName.toLowerCase())
        const bIdx = priority.findIndex(p => p.toLowerCase() === b.normalizedName.toLowerCase())
        if (aIdx !== -1 || bIdx !== -1) {
          if (aIdx === -1) return 1
          if (bIdx === -1) return -1
          return aIdx - bIdx
        }
        return a.normalizedName.localeCompare(b.normalizedName, undefined, { sensitivity: 'base' })
      })
  }, [countries, tours, regions])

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

  return (
    <div>
      {/* HERO */}
      <section style={{ minHeight: '760px', background: 'linear-gradient(135deg, #0c4a6e 0%)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', marginTop: '-64px', paddingTop: '64px' }}>
        <div className="absolute inset-0">
          <img src="/images/rohit-varma-fMie92h_Hg0-unsplash.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.78 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.45) 0%, rgba(3,105,161,0.35) 60%, rgba(14,165,233,0.3) 100%)' }} />
        </div>
        <div className="max-w-6xl mx-auto w-full relative z-10" style={{ padding: 'clamp(4rem, 10vw, 7rem) 24px 4rem' }}>
          <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
            <h1 className="font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              Discover Our <span style={{ color: '#7dd3fc' }}>Global Tours</span>
            </h1>
            <p className="text-white/80 mb-10 max-w-3xl mx-auto font-medium" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.95rem, 2vw, 1.2rem)' }}>
              Curated travel experiences across continents – adventure tours, cultural exchanges, cruises, city breaks, and premium group journeys tailored to explorers.
            </p>
          </div>

          <style>{`
            .tour-filter-form {
              margin-top: 1.5rem;
              background: rgba(255,255,255,0.72);
              backdrop-filter: blur(18px);
              -webkit-backdrop-filter: blur(18px);
              border-radius: 22px;
              padding: 20px;
              box-shadow: 0 18px 50px rgba(15,23,42,0.12);
              border: 1px solid rgba(226,232,240,0.72);
            }
            .tour-filter-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
              gap: 12px;
              align-items: end;
            }
            .tour-filter-search {
              position: relative;
              grid-column: span 2;
              min-width: 0;
            }
            .tour-filter-actions {
              display: flex;
              align-items: center;
              justify-content: flex-end;
              min-width: 0;
            }
            .tour-filter-actions button {
              width: 100%;
            }
            @media (max-width: 900px) {
              .tour-filter-search {
                grid-column: 1 / -1;
              }
            }
            @media (max-width: 640px) {
              .tour-filter-grid {
                grid-template-columns: 1fr;
              }
              .tour-filter-actions {
                justify-content: stretch;
              }
              .tour-filter-form .clear-filters {
                justify-content: center;
              }
              .tour-filter-form .clear-filters button {
                width: 100%;
              }
            }
          `}</style>
          <form onSubmit={handleFilterSubmit} className="tour-filter-form">
            <div className="tour-filter-grid">
              <div className="tour-filter-search">
                <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{ width: '100%', padding: '14px 16px 14px 44px', borderRadius: '14px', border: '1px solid #d1d5db', fontSize: '0.95rem', fontFamily: FONT, outline: 'none', boxShadow: '0 8px 22px rgba(15, 23, 42, 0.08)' }}
                />
              </div>

              <div style={{ position: 'relative' }}>
                <MapPin size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <select
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  style={{ width: '100%', padding: '16px 18px 16px 48px', borderRadius: '16px', border: '1px solid #d1d5db', fontSize: '1rem', fontFamily: FONT, outline: 'none', background: 'white' }}
                >
                  <option value="">Destination</option>
                  {CATEGORIES.map(category => (
                    <option key={category.value} value={category.value}>{category.label}</option>
                  ))}
                </select>
              </div>

              <div style={{ position: 'relative' }}>
                <Compass size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <select
                  value={selectedRegion}
                  onChange={e => setSelectedRegion(e.target.value)}
                  style={{ width: '100%', padding: '16px 18px 16px 48px', borderRadius: '16px', border: '1px solid #d1d5db', fontSize: '1rem', fontFamily: FONT, outline: 'none', background: 'white' }}
                >
                  <option value="">Continent</option>
                  {regions.map(region => (
                    <option key={region._id} value={region._id}>{region.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ position: 'relative' }}>
                <Globe size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <select
                  value={selectedCountry}
                  onChange={e => setSelectedCountry(e.target.value)}
                  style={{ width: '100%', padding: '14px 16px 14px 44px', borderRadius: '14px', border: '1px solid #d1d5db', fontSize: '0.95rem', fontFamily: FONT, outline: 'none', background: 'white' }}
                >
                  <option value="">All Countries</option>
                  {uniqueCountries.map(country => (
                    <option key={country._id} value={country._id}>{country.normalizedName}</option>
                  ))}
                </select>
              </div>

              <div style={{ position: 'relative' }}>
                <Clock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={e => setSelectedDate(e.target.value)}
                  style={{ width: '100%', padding: '14px 16px 14px 44px', borderRadius: '14px', border: '1px solid #d1d5db', fontSize: '0.95rem', fontFamily: FONT, outline: 'none', background: 'white' }}
                />
              </div>

              <div className="tour-filter-actions">
                <button
                  type="submit"
                  style={{ width: '100%', padding: '14px', borderRadius: '14px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontSize: '0.95rem', fontWeight: 700, fontFamily: FONT, border: 'none', cursor: 'pointer', boxShadow: '0 12px 24px rgba(14, 165, 233, 0.2)', transition: 'transform 0.2s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  Search
                </button>
              </div>
            </div>

            {activeFiltersCount > 0 && (
              <div className="clear-filters" style={{ marginTop: '18px', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={clearFilters}
                  style={{ background: 'transparent', border: '1px solid #cbd5e1', borderRadius: '16px', padding: '11px 18px', color: '#334155', fontWeight: 700, cursor: 'pointer', fontFamily: FONT }}
                >
                  Clear filters ({activeFiltersCount})
                </button>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* FEATURED (ADMIN RECOMMENDED) */}
      {showFeatured ? (
        <section style={{ padding: '28px 24px 0', background: '#fff' }}>
          <div style={{ maxWidth: '1152px', margin: '0 auto' }}>
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-[0_20px_70px_rgba(2,8,23,0.08)]">
              <button
                type="button"
                onClick={handleFeaturedClick}
                className="w-full text-left block"
              >
                <div className="relative h-56 md:h-72" style={{ background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)' }}>
                  {(() => {
                    const src =
                      getImageSrc(featuredTour.imageUrl) ||
                      getImageSrc(featuredTour.coverimagae) ||
                      (() => {
                        try {
                          const imgs = JSON.parse(featuredTour.tourImagesJson || '[]')
                          return Array.isArray(imgs) && imgs.length > 0
                            ? getImageSrc(imgs[0]?.url || imgs[0])
                            : null
                        } catch { return null }
                      })()
                    return src ? (
                      <img
                        src={src}
                        alt={featuredTour.name}
                        className="absolute inset-0 w-full h-full object-cover"
                        onError={(e) => { e.currentTarget.style.display = 'none' }}
                      />
                    ) : null
                  })()}
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/35 to-slate-950/10" />
                  <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                    <div className="inline-flex items-center gap-2 w-fit rounded-full bg-white/15 border border-white/20 px-3 py-1 text-white/90 text-xs font-black mb-3">
                      <Sparkles className="w-4 h-4" />
                      {recommendedTourId && recommendedTourId !== 'null' && tours.find(x => x._id === recommendedTourId) ? 'Recommended' : 'Featured Tour'}
                    </div>
                    <h2 className="text-white font-black" style={{ fontFamily: FONT, fontSize: 'clamp(1.4rem, 2.8vw, 2.2rem)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                      {featuredTour.name}
                    </h2>
                    <div className="mt-3 flex flex-wrap gap-2 text-[12px]">
                      {featuredTour.destination ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-white/90 font-semibold">
                          <MapPin className="w-3.5 h-3.5" />
                          {featuredTour.destination}
                        </span>
                      ) : null}
                      {typeof featuredTour.durationDays === 'number' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-white/90 font-semibold">
                          <Clock className="w-3.5 h-3.5" />
                          {featuredTour.durationDays} days
                        </span>
                      ) : null}
                      {typeof featuredTour.price === 'number' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-white/90 font-semibold">
                          <DollarSign className="w-3.5 h-3.5" />
                          {featuredTour.price}
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-5 inline-flex items-center gap-2 text-white font-black text-sm">
                      View details
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {/* TOURS GRID */}
      <section style={{ padding: '48px 24px 64px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)', minHeight: '400px' }}>
        <div style={{ maxWidth: '1152px', margin: '0 auto' }}>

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
    </div>
  )
}

export default Tours
