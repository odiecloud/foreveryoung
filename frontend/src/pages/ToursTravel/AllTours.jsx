import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useScopedTours } from '../../hooks/useConvex'
import { Search, MapPin, Clock, Users, SlidersHorizontal, X, Compass, ArrowRight } from 'lucide-react'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CATEGORIES = [
  { label: 'All Categories', value: '' },
  { label: 'Adventure',      value: 'adventure_tours' },
  { label: 'Cultural',       value: 'cultural_tours' },
  { label: 'Motorcoach',     value: 'motorcoach_tours' },
  { label: 'City Breaks',    value: 'city_break_tours' },
  { label: 'Agro Tours',     value: 'agro_tours' },
  { label: 'Cruises',        value: 'cruises_tours' },
  { label: 'Sports',         value: 'sports_tours' },
  { label: 'Rail Tours',     value: 'rail_tours' },
  { label: 'Conferences',    value: 'conference_tours' },
]

const DURATIONS = [
  { label: 'Any Duration', min: 0,  max: 999 },
  { label: '1–3 Days',     min: 1,  max: 3   },
  { label: '4–7 Days',     min: 4,  max: 7   },
  { label: '8–14 Days',    min: 8,  max: 14  },
  { label: '15+ Days',     min: 15, max: 999 },
]

const PRICES = [
  { label: 'Any Price',      min: 0,    max: 99999 },
  { label: 'Under $1,000',   min: 0,    max: 999   },
  { label: '$1,000–$2,000',  min: 1000, max: 2000  },
  { label: '$2,000–$4,000',  min: 2000, max: 4000  },
  { label: '$4,000+',        min: 4000, max: 99999 },
]

const DIFFICULTIES = [
  { label: 'Any Level',  value: '' },
  { label: 'Easy',       value: 'easy' },
  { label: 'Moderate',   value: 'moderate' },
  { label: 'Challenging',value: 'challenging' },
]

const SORTS = [
  { label: 'Most Popular', value: 'popular'   },
  { label: 'Price: Low → High', value: 'price_asc'  },
  { label: 'Price: High → Low', value: 'price_desc' },
  { label: 'Highest Rated',     value: 'rating'     },
  { label: 'Duration: Shortest',value: 'duration'   },
]

const DIFF_META = {
  easy:        { color: '#16a34a', bg: '#dcfce7', label: 'Easy' },
  moderate:    { color: '#d97706', bg: '#fef3c7', label: 'Moderate' },
  challenging: { color: '#dc2626', bg: '#fee2e2', label: 'Challenging' },
}

const catLabel = (v) => CATEGORIES.find(c => c.value === v)?.label ?? v

const fmt = (n) => n ? `$${Number(n).toLocaleString()}` : ''

const stars = (r) => {
  const n = Math.round((r || 0) * 2) / 2
  return '★'.repeat(Math.floor(n)) + (n % 1 ? '½' : '') + '☆'.repeat(5 - Math.ceil(n))
}

/* ── Tour Card ──────────────────────────────────────────── */
const TourCard = ({ tour }) => {
  const diff = DIFF_META[tour.difficultyLevel] || DIFF_META.easy
  const rating = tour.averageRating || 0
  const reviews = tour.reviewCount || 0

  return (
    <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #e8f0fe', display: 'flex', flexDirection: 'column', transition: 'all 0.22s', cursor: 'pointer' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(14,165,233,0.16)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.07)' }}>

      {/* Image */}
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden', background: '#e2e8f0', flexShrink: 0 }}>
        {tour.imageUrl
          ? <img src={tour.imageUrl} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
          : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#0369a1,#0ea5e9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Compass size={40} style={{ color: 'rgba(255,255,255,0.4)' }} />
            </div>
        }
        {/* Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {tour.featured && (
            <span style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)', color: 'white', fontSize: '0.65rem', fontWeight: 800, padding: '3px 10px', borderRadius: '20px', letterSpacing: '0.05em' }}>FEATURED</span>
          )}
          <span style={{ background: diff.bg, color: diff.color, fontSize: '0.65rem', fontWeight: 800, padding: '3px 10px', borderRadius: '20px' }}>{diff.label}</span>
        </div>
        {/* Price badge */}
        <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(8px)', color: 'white', fontWeight: 900, fontSize: '1rem', padding: '6px 14px', borderRadius: '12px' }}>
          {fmt(tour.price)}
          <span style={{ fontSize: '0.65rem', fontWeight: 500, opacity: 0.7 }}> /person</span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Category pill */}
        <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#0369a1', background: '#e0f2fe', padding: '3px 10px', borderRadius: '20px', alignSelf: 'flex-start', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {catLabel(tour.category)}
        </span>

        <h3 style={{ fontWeight: 900, fontSize: '1.05rem', color: '#0f172a', lineHeight: 1.3, margin: 0 }}>
          {tour.name}
        </h3>

        {/* Destination */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#64748b', fontSize: '0.82rem' }}>
          <MapPin size={13} />
          <span>{tour.destination || tour.destinationCountry}</span>
        </div>

        {/* Meta chips */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#f1f5f9', color: '#475569', fontSize: '0.75rem', fontWeight: 600, padding: '4px 10px', borderRadius: '8px' }}>
            <Clock size={11} />{tour.duration || `${tour.durationDays} days`}
          </span>
          {tour.maxParticipants && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#f1f5f9', color: '#475569', fontSize: '0.75rem', fontWeight: 600, padding: '4px 10px', borderRadius: '8px' }}>
              <Users size={11} />Max {tour.maxParticipants}
            </span>
          )}
        </div>

        {/* Rating */}
        {rating > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#f59e0b', fontSize: '0.82rem', letterSpacing: '-0.5px' }}>{stars(rating)}</span>
            <span style={{ fontWeight: 700, fontSize: '0.82rem', color: '#0f172a' }}>{rating.toFixed(1)}</span>
            <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>({reviews} reviews)</span>
          </div>
        )}

        {/* Description snippet */}
        <p style={{ color: '#64748b', fontSize: '0.82rem', lineHeight: 1.6, margin: 0, flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {tour.description}
        </p>

        {/* CTA */}
        <Link to={`/tour/${tour._id}`}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '11px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', borderRadius: '12px', fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none', marginTop: '4px', transition: 'all 0.18s' }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
          View Tour <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}

/* ── Main Page ──────────────────────────────────────────── */
const AllTours = () => {
  const toursRaw = useScopedTours('active')
  const tours = toursRaw ?? []
  const isLoading = toursRaw === undefined

  const [search,       setSearch]       = useState('')
  const [category,     setCategory]     = useState('')
  const [durationIdx,  setDurationIdx]  = useState(0)
  const [priceIdx,     setPriceIdx]     = useState(0)
  const [difficulty,   setDifficulty]   = useState('')
  const [sort,         setSort]         = useState('popular')
  const [showFilters,  setShowFilters]  = useState(false)

  const countries = useMemo(() => {
    const seen = new Set()
    return tours.filter(t => t.destinationCountry && !seen.has(t.destinationCountry) && seen.add(t.destinationCountry))
      .map(t => t.destinationCountry)
  }, [tours])

  const [country, setCountry] = useState('')

  const dur  = DURATIONS[durationIdx]
  const pr   = PRICES[priceIdx]

  const filtered = useMemo(() => {
    let out = tours.filter(t => t.status === 'active')
    if (search)     out = out.filter(t => `${t.name} ${t.description} ${t.destinationCountry} ${t.destination}`.toLowerCase().includes(search.toLowerCase()))
    if (category)   out = out.filter(t => t.category === category)
    if (country)    out = out.filter(t => t.destinationCountry === country)
    if (difficulty) out = out.filter(t => t.difficultyLevel === difficulty)
    out = out.filter(t => (t.durationDays || 0) >= dur.min && (t.durationDays || 0) <= dur.max)
    out = out.filter(t => (t.price || 0) >= pr.min && (t.price || 0) <= pr.max)
    if (sort === 'popular')    out = [...out].sort((a,b) => (b.popularityScore||0)-(a.popularityScore||0))
    if (sort === 'price_asc')  out = [...out].sort((a,b) => (a.price||0)-(b.price||0))
    if (sort === 'price_desc') out = [...out].sort((a,b) => (b.price||0)-(a.price||0))
    if (sort === 'rating')     out = [...out].sort((a,b) => (b.averageRating||0)-(a.averageRating||0))
    if (sort === 'duration')   out = [...out].sort((a,b) => (a.durationDays||0)-(b.durationDays||0))
    return out
  }, [tours, search, category, country, difficulty, durationIdx, priceIdx, sort])

  const activeFilterCount = [category, country, difficulty, durationIdx > 0, priceIdx > 0].filter(Boolean).length

  const clearAll = () => { setCategory(''); setCountry(''); setDifficulty(''); setDurationIdx(0); setPriceIdx(0); setSearch('') }

  const sel = { width: '100%', padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontSize: '0.82rem', fontFamily: FONT, background: 'white', color: '#0f172a', cursor: 'pointer', outline: 'none' }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

      {/* HERO */}
      <section style={{ paddingTop: 'calc(64px + 48px)', paddingBottom: '64px', background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 55%,#0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'url(/images/Global Curated Experiences.jpg) center/cover', opacity: 0.15 }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '6px 16px', marginBottom: '20px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.85)', fontWeight: 700, letterSpacing: '0.08em' }}>
            <Compass size={13} /> CURATED AFRICA EXPERIENCES
          </div>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            All Tours & Experiences
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '32px' }}>
            {isLoading ? 'Loading tours…' : `Browse ${tours.filter(t=>t.status==='active').length} handcrafted journeys across Africa and beyond`}
          </p>
          {/* Search bar */}
          <div style={{ maxWidth: '520px', margin: '0 auto', position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tours, destinations, countries…"
              style={{ width: '100%', padding: '16px 20px 16px 50px', borderRadius: '16px', border: 'none', fontSize: '0.95rem', fontFamily: FONT, outline: 'none', boxSizing: 'border-box', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }} />
            {search && (
              <button onClick={() => setSearch('')} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}><X size={16} /></button>
            )}
          </div>
        </div>
      </section>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 20px' }}>

        {/* Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button onClick={() => setShowFilters(v => !v)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 18px', background: showFilters ? '#0369a1' : 'white', color: showFilters ? 'white' : '#0f172a', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: FONT, transition: 'all 0.18s' }}>
              <SlidersHorizontal size={15} /> Filters {activeFilterCount > 0 && <span style={{ background: showFilters ? 'rgba(255,255,255,0.25)' : '#0ea5e9', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{activeFilterCount}</span>}
            </button>
            {activeFilterCount > 0 && (
              <button onClick={clearAll} style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '9px 14px', background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', fontFamily: FONT }}>
                <X size={13} /> Clear all
              </button>
            )}
            <span style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>
              {isLoading ? '…' : `${filtered.length} tour${filtered.length !== 1 ? 's' : ''}`}
            </span>
          </div>
          {/* Sort */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>Sort:</span>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{ ...sel, width: 'auto', padding: '8px 12px' }}>
              {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '24px', marginBottom: '24px', border: '1.5px solid #e2e8f0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Country</label>
              <select value={country} onChange={e => setCountry(e.target.value)} style={sel}>
                <option value="">All Countries</option>
                {countries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)} style={sel}>
                {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Duration</label>
              <select value={durationIdx} onChange={e => setDurationIdx(Number(e.target.value))} style={sel}>
                {DURATIONS.map((d,i) => <option key={i} value={i}>{d.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Price Range</label>
              <select value={priceIdx} onChange={e => setPriceIdx(Number(e.target.value))} style={sel}>
                {PRICES.map((p,i) => <option key={i} value={i}>{p.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Difficulty</label>
              <select value={difficulty} onChange={e => setDifficulty(e.target.value)} style={sel}>
                {DIFFICULTIES.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
              </select>
            </div>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '24px' }}>
            {[1,2,3,4,5,6].map(i => (
              <div key={i} style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid #e2e8f0', background: 'white' }}>
                <div style={{ height: '220px', background: 'linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.4s infinite' }} />
                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[80,60,40].map(w => <div key={w} style={{ height: '12px', borderRadius: '6px', background: '#f1f5f9', width: `${w}%` }} />)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <Compass size={32} style={{ color: '#94a3b8' }} />
            </div>
            <h3 style={{ fontWeight: 800, fontSize: '1.2rem', color: '#0f172a', marginBottom: '8px' }}>No tours found</h3>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '20px' }}>Try adjusting your filters or search term</p>
            <button onClick={clearAll} style={{ padding: '10px 24px', background: '#0369a1', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', fontFamily: FONT }}>Clear Filters</button>
          </div>
        )}

        {/* Grid */}
        {!isLoading && filtered.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '24px' }}>
            {filtered.map(tour => <TourCard key={tour._id} tour={tour} />)}
          </div>
        )}
      </div>

      <style>{`@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }`}</style>
    </div>
  )
}

export default AllTours