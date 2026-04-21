import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useScopedTours } from '../hooks/useConvex'
import TourCard from '../components/TourCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { Search, Mountain, Users, Ship, Building2, Leaf, Trophy, Mic2, Bus, Train, ArrowRight, Sparkles, MapPin, Clock, DollarSign } from 'lucide-react'
import { useQuery } from 'convex/react'
import { api } from '../../../convex/_generated/api'
import { useRequireSubscription } from '../hooks/useRequireSubscription'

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

  const recommendedTourId = useQuery(api.systemSettings.getRecommendedTourId, {})

  const [searchParams, setSearchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setSelectedCategory(cat)
  }, [searchParams])

  const filteredTours = (tours || []).filter(tour => {
    const matchesSearch =
      (tour.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tour.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tour.destination || '').toLowerCase().includes(searchTerm.toLowerCase())

    // Match category if selected — ensure both sides are same format
    const tourCategory = tour.category ? tour.category.toLowerCase().trim() : ''
    const selectedCat = selectedCategory ? selectedCategory.toLowerCase().trim() : ''
    const matchesCategory = !selectedCat || tourCategory === selectedCat
    return matchesSearch && matchesCategory
  })

  const handleCategorySelect = (value) => {
    if (selectedCategory === value) {
      setSelectedCategory('')
      setSearchParams({})
    } else {
      setSelectedCategory(value)
      setSearchParams({ category: value })
    }
  }

  const activeCategoryLabel = CATEGORIES.find(c => c.value === selectedCategory)?.label || ''

  const featuredTour = (() => {
    if (!recommendedTourId || recommendedTourId === 'null') return null
    const t = tours.find(x => x._id === recommendedTourId)
    return t ?? null
  })()

  const showFeatured = !!featuredTour && !selectedCategory && !searchTerm

  const handleFeaturedClick = () => {
    if (!featuredTour) return
    if (requireSubscription()) {
      navigate(`/tour/${featuredTour._id}`)
    }
  }

  return (
    <div>
      {/* HERO */}
      <section style={{ height: '100vh', minHeight: '700px', background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', marginTop: '-64px', paddingTop: '64px' }}>
        <div className="absolute inset-0">
          <img src="/images/rohit-varma-fMie92h_Hg0-unsplash.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.85 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.25) 0%, rgba(3,105,161,0.2) 60%, rgba(14,165,233,0.15) 100%)' }} />
        </div>
        <div className="max-w-6xl mx-auto w-full text-center relative z-10" style={{ paddingTop: 'clamp(5rem, 12vw, 9rem)', paddingLeft: '20px', paddingRight: '20px', paddingBottom: '3rem' }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-5" style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}>
            Explore the World
          </span>
          <h1 className="font-black text-white mb-6" style={{ fontFamily: FONT, fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
            Discover Our <span style={{ color: '#7dd3fc' }}>Global Tours</span>
          </h1>
          <p className="text-white/80 mb-10 max-w-3xl mx-auto font-medium" style={{ fontFamily: FONT, fontSize: 'clamp(0.95rem, 2vw, 1.2rem)' }}>
            Curated travel experiences across continents — adventure tours, cultural exchanges, cruises, city breaks, and premium group journeys tailored to explorers.
          </p>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search tours by name, destination, or type..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-300 font-semibold"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.15)', fontFamily: FONT }}
              />
              <Search className="absolute right-6 top-4 text-gray-400 w-6 h-6" />
            </div>
          </div>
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
                  {featuredTour.imageUrl ? (
                    <img
                      src={featuredTour.imageUrl}
                      alt={featuredTour.name}
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => (e.currentTarget.style.display = 'none')}
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/35 to-slate-950/10" />
                  <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                    <div className="inline-flex items-center gap-2 w-fit rounded-full bg-white/15 border border-white/20 px-3 py-1 text-white/90 text-xs font-black mb-3">
                      <Sparkles className="w-4 h-4" />
                      Recommended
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

      {/* CATEGORY FILTER — clean horizontal pill row */}
      <section style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0' }}>
        <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', overflowX: 'auto' }}>
          <div style={{ display: 'flex', gap: '4px', padding: '16px 0', whiteSpace: 'nowrap' }}>
            {/* All Tours pill */}
            <button
              onClick={() => handleCategorySelect('')}
              style={{
                padding: '8px 20px', borderRadius: '9999px', fontFamily: FONT, fontSize: '0.85rem', fontWeight: 600,
                cursor: 'pointer', border: 'none', transition: 'all 0.2s',
                background: !selectedCategory ? 'linear-gradient(135deg, #0ea5e9, #0369a1)' : 'transparent',
                color: !selectedCategory ? '#fff' : '#64748b',
                boxShadow: !selectedCategory ? '0 2px 10px rgba(14,165,233,0.3)' : 'none',
              }}
            >
              All Tours
            </button>
            {CATEGORIES.map(({ label, value, icon: Icon }) => {
              const active = selectedCategory === value
              return (
                <button
                  key={value}
                  onClick={() => handleCategorySelect(value)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    padding: '8px 20px', borderRadius: '9999px', fontFamily: FONT, fontSize: '0.85rem', fontWeight: 600,
                    cursor: 'pointer', border: 'none', transition: 'all 0.2s',
                    background: active ? 'linear-gradient(135deg, #0ea5e9, #0369a1)' : 'transparent',
                    color: active ? '#fff' : '#64748b',
                    boxShadow: active ? '0 2px 10px rgba(14,165,233,0.3)' : 'none',
                  }}
                >
                  <Icon size={14} />
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* TOURS GRID */}
      <section style={{ padding: '48px 24px 64px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)', minHeight: '400px' }}>
        <div style={{ maxWidth: '1152px', margin: '0 auto' }}>

          {/* Section heading */}
          {(selectedCategory || searchTerm) && (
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
            (selectedCategory || searchTerm) ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <p style={{ fontSize: '1rem', color: '#64748b', fontFamily: FONT, marginBottom: '16px' }}>
                  {searchTerm ? `No tours found matching "${searchTerm}"` : `No tours found in ${activeCategoryLabel}`}
                </p>
                <p style={{ fontSize: '0.9rem', color: '#94a3b8', fontFamily: FONT, marginBottom: '24px' }}>Try adjusting your search or browse all tours</p>
                <button
                  onClick={() => { setSearchTerm(''); setSelectedCategory(''); setSearchParams({}); }}
                  style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', border: 'none', borderRadius: '9999px', fontWeight: 600, cursor: 'pointer', fontFamily: FONT }}
                >
                  View All Tours
                </button>
              </div>
            ) : null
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
