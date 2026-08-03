import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { Clock, Users, Globe, ArrowRight, Search, ChevronRight, SlidersHorizontal, X, Heart, AlertCircle } from 'lucide-react'
import { HiMap, HiSparkles, HiBuildingOffice2, HiFlag, HiGlobeAlt, HiTicket, HiMicrophone, HiTrophy, HiTruck } from 'react-icons/hi2'
import { GiJourney } from 'react-icons/gi'
import { IoIosBoat } from 'react-icons/io'
import { PiFarmFill } from 'react-icons/pi'
import { MdAgriculture, MdFamilyRestroom } from 'react-icons/md'
import { useTours } from '../../hooks/useApi'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CATEGORIES = [
  { label: 'All Categories', value: '', icon: HiMap },
  { label: 'Adventure',      value: 'adventure_tours',  icon: GiJourney },
  { label: 'Cultural',       value: 'cultural_tours',   icon: PiFarmFill },
  { label: 'City Breaks',    value: 'city_break_tours', icon: HiBuildingOffice2 },
  { label: 'Agro Tours',     value: 'agro_tours',       icon: MdAgriculture },
  { label: 'Cruises',        value: 'cruises_tours',    icon: IoIosBoat },
  { label: 'Rail Tours',     value: 'rail_tours',       icon: HiTicket },
  { label: 'Conferences',    value: 'conference_tours', icon: HiMicrophone },
  { label: 'Sports',         value: 'sports_tours',     icon: HiTrophy },
  { label: 'Motorcoach',     value: 'motorcoach_tours', icon: HiTruck },
]

const DURATIONS = [
  { label: 'Any Duration', value: '' },
  { label: '1 – 3 Days',   value: '1-3' },
  { label: '4 – 7 Days',   value: '4-7' },
  { label: '8 – 14 Days',  value: '8-14' },
  { label: '14+ Days',     value: '14+' },
]

const PRICES = [
  { label: 'Any Price',        value: '' },
  { label: 'Under $500',       value: '0-500' },
  { label: '$500 – $1,000',    value: '500-1000' },
  { label: '$1,000 – $2,500',  value: '1000-2500' },
  { label: '$2,500+',          value: '2500+' },
]

// ─── IMAGE RESOLUTION ENGINE ──────────────────────────────────────────────────
const detectMime = (b64) => {
  try {
    const h = atob(b64.slice(0, 16))
    if (h.startsWith('\x89PNG'))                              return 'image/png'
    if (h.startsWith('GIF8'))                                 return 'image/gif'
    if (h.charCodeAt(0) === 0xFF && h.charCodeAt(1) === 0xD8) return 'image/jpeg'
    if (h.startsWith('RIFF') && h.slice(8, 12) === 'WEBP')   return 'image/webp'
  } catch { /* ignore */ }
  return 'image/jpeg'
}

const getImageSrc = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== 'string') return null
  if (imageUrl.startsWith('data:')) return imageUrl
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) return imageUrl
  if (imageUrl.startsWith('/') && /\.(jpe?g|png|gif|webp|svg|avif)(\?.*)?$/i.test(imageUrl)) return imageUrl
  if (imageUrl.length > 100) {
    const clean = imageUrl.replace(/^data:[^,]+,/, '')
    const mime = detectMime(clean)
    return `data:${mime};base64,${clean}`
  }
  return null
}

const resolveImage = (tour) => {
  if (!tour) return null
  const src = getImageSrc(tour.imageUrl) || getImageSrc(tour.coverimagae) || getImageSrc(tour.coverImage) || getImageSrc(tour.image)
  if (src) return src
  try {
    const imgs = JSON.parse(tour.tourImagesJson || '[]')
    if (Array.isArray(imgs) && imgs.length > 0) {
      const first = imgs[0]
      const candidate = typeof first === 'string' ? first : first?.url || first?.src
      return getImageSrc(candidate) || null
    }
  } catch { /* ignore */ }
  return null
}

// ─── CATEGORY NORMALISER ──────────────────────────────────────────────────────
// DB may store bare slugs ('adventure') or suffixed ('adventure_tours')
const normaliseCat = (raw) => {
  if (!raw) return ''
  if (CATEGORIES.find(c => c.value === raw)) return raw
  const suffixed = raw + '_tours'
  if (CATEGORIES.find(c => c.value === suffixed)) return suffixed
  return raw
}

// ─── CATEGORY ACCENT COLOURS ─────────────────────────────────────────────────
const CAT_GRADIENT = {
  adventure_tours:  'linear-gradient(135deg,#0c4a6e 0%,#0ea5e9 100%)',
  cultural_tours:   'linear-gradient(135deg,#4c1d95 0%,#7c3aed 100%)',
  city_break_tours: 'linear-gradient(135deg,#1e3a5f 0%,#3b82f6 100%)',
  agro_tours:       'linear-gradient(135deg,#14532d 0%,#22c55e 100%)',
  cruises_tours:    'linear-gradient(135deg,#0c4a6e 0%,#06b6d4 100%)',
  rail_tours:       'linear-gradient(135deg,#431407 0%,#ea580c 100%)',
  conference_tours: 'linear-gradient(135deg,#1e1b4b 0%,#6366f1 100%)',
  sports_tours:     'linear-gradient(135deg,#7f1d1d 0%,#ef4444 100%)',
  motorcoach_tours: 'linear-gradient(135deg,#1c1917 0%,#78716c 100%)',
  default:          'linear-gradient(135deg,#0c1f32 0%,#0369a1 100%)',
}

const catGradient = (cat) => CAT_GRADIENT[normaliseCat(cat)] || CAT_GRADIENT.default

// ─── IMAGE WITH FALLBACK ──────────────────────────────────────────────────────
const ImageWithFallback = ({ src, alt, category, style = {} }) => {
  const [failed, setFailed] = useState(false)
  const grad = catGradient(category)
  const cat = CATEGORIES.find(c => c.value === normaliseCat(category))
  const CatIcon = cat?.icon

  if (!src || failed) {
    return (
      <div style={{
        width: '100%', height: '100%',
        background: grad,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: '8px',
        position: 'absolute', inset: 0,
        ...style,
      }}>
        {CatIcon ? <CatIcon size={30} color="rgba(255,255,255,0.9)" /> : <HiMap size={30} color="rgba(255,255,255,0.9)" />}
        <span style={{
          color: 'rgba(255,255,255,0.7)', fontSize: '0.68rem',
          fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
          fontFamily: FONT,
        }}>
          {cat?.label || 'Tour'}
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        objectFit: 'cover', objectPosition: 'center',
        transition: 'transform 0.45s ease',
        display: 'block',
        ...style,
      }}
      onError={() => setFailed(true)}
    />
  )
}

// ─── TOUR SKELETON ────────────────────────────────────────────────────────────
const TourSkeleton = () => (
  <>
    <style>{`
      @keyframes at-shimmer {
        0%   { background-position: 200% 0 }
        100% { background-position: -200% 0 }
      }
    `}</style>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
      {[...Array(6)].map((_, i) => (
        <div key={i} style={{
          background: 'white', borderRadius: '24px', overflow: 'hidden',
          border: '2px solid rgba(14,165,233,0.08)',
          boxShadow: '0 4px 20px rgba(14,165,233,0.06)',
        }}>
          <div style={{
            height: '220px',
            background: 'linear-gradient(90deg,#f1f5f9 25%,#e8f0f7 50%,#f1f5f9 75%)',
            backgroundSize: '200% 100%',
            animation: `at-shimmer 1.5s ease-in-out infinite`,
            animationDelay: `${i * 0.1}s`,
          }} />
          <div style={{ padding: '18px 20px 22px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ height: '8px',  width: '45%', background: '#f1f5f9', borderRadius: '4px' }} />
            <div style={{ height: '15px', width: '85%', background: '#f1f5f9', borderRadius: '4px' }} />
            <div style={{ height: '11px', width: '60%', background: '#f1f5f9', borderRadius: '4px' }} />
            <div style={{ height: '11px',               background: '#f1f5f9', borderRadius: '4px' }} />
            <div style={{ height: '11px', width: '75%', background: '#f1f5f9', borderRadius: '4px' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
              <div style={{ height: '22px', width: '70px',  background: '#f1f5f9', borderRadius: '6px' }} />
              <div style={{ height: '34px', width: '90px',  background: '#e2e8f0', borderRadius: '9999px' }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  </>
)

const TOURS_PER_PAGE = 12

const sel = {
  padding: '9px 14px', borderRadius: '10px', fontFamily: FONT,
  fontSize: '0.83rem', fontWeight: 500, color: '#374151',
  border: '1.5px solid #e2e8f0', background: 'white',
  cursor: 'pointer', outline: 'none', appearance: 'none',
  WebkitAppearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center',
  paddingRight: '30px',
}

// ─── FILTER PANEL (module-level — prevents remount on parent re-render) ───────
const FilterPanel = ({ category, setCategory, duration, setDuration, price, setPrice,
  setDrawerOpen, activeFilters, clearAll, search, setSearch }) => (
  <div style={{ fontFamily: FONT }}>

    {/* Category */}
    <div style={{ marginBottom: '28px' }}>
      <p style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '10px' }}>Category</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.value}
            onClick={() => { setCategory(cat.value); setDrawerOpen(false) }}
            style={{
              display: 'flex', alignItems: 'center', gap: '9px',
              padding: '9px 12px', borderRadius: '10px', border: 'none',
              background: category === cat.value ? 'linear-gradient(135deg,#0ea5e9,#0369a1)' : 'transparent',
              color: category === cat.value ? 'white' : '#374151',
              fontFamily: FONT, fontSize: '0.85rem', fontWeight: 600,
              cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
            }}
            onMouseEnter={e => { if (category !== cat.value) e.currentTarget.style.background = '#f0f9ff' }}
            onMouseLeave={e => { if (category !== cat.value) e.currentTarget.style.background = 'transparent' }}
          >
            {cat.icon && <cat.icon size={18} style={{ flexShrink: 0 }} />}
            {cat.label}
          </button>
        ))}
      </div>
    </div>

    {/* Duration */}
    <div style={{ marginBottom: '28px' }}>
      <p style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '10px' }}>Duration</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {DURATIONS.map(d => (
          <button
            key={d.value}
            onClick={() => { setDuration(d.value); setDrawerOpen(false) }}
            style={{
              display: 'flex', alignItems: 'center', padding: '9px 12px',
              borderRadius: '10px', border: 'none',
              background: duration === d.value ? '#f0f9ff' : 'transparent',
              color: duration === d.value ? '#0369a1' : '#374151',
              fontFamily: FONT, fontSize: '0.85rem', fontWeight: duration === d.value ? 700 : 500,
              cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
              borderLeft: duration === d.value ? '3px solid #0ea5e9' : '3px solid transparent',
            }}
          >{d.label}</button>
        ))}
      </div>
    </div>

    {/* Price */}
    <div style={{ marginBottom: '28px' }}>
      <p style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '10px' }}>Price Range</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {PRICES.map(p => (
          <button
            key={p.value}
            onClick={() => { setPrice(p.value); setDrawerOpen(false) }}
            style={{
              display: 'flex', alignItems: 'center', padding: '9px 12px',
              borderRadius: '10px', border: 'none',
              background: price === p.value ? '#f0f9ff' : 'transparent',
              color: price === p.value ? '#0369a1' : '#374151',
              fontFamily: FONT, fontSize: '0.85rem', fontWeight: price === p.value ? 700 : 500,
              cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
              borderLeft: price === p.value ? '3px solid #0ea5e9' : '3px solid transparent',
            }}
          >{p.label}</button>
        ))}
      </div>
    </div>

    {/* Active filter tags */}
    {activeFilters > 0 && (
      <div style={{ paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
        <p style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '10px' }}>Active Filters</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
          {search && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.75rem', fontWeight: 600, fontFamily: FONT }}>
              <Search size={10} /> {search}
              <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1d4ed8', padding: 0, lineHeight: 1 }}>✕</button>
            </span>
          )}
          {category && (() => {
            const selectedCat = CATEGORIES.find(c => c.value === category)
            const SelectedIcon = selectedCat?.icon
            return (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.75rem', fontWeight: 600, fontFamily: FONT }}>
                {SelectedIcon ? <SelectedIcon size={10} /> : <HiMap size={10} />} {selectedCat?.label}
                <button onClick={() => setCategory('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1d4ed8', padding: 0, lineHeight: 1 }}>✕</button>
              </span>
            )
          })()}
          {duration && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.75rem', fontWeight: 600, fontFamily: FONT }}>
              <Clock size={10} /> {DURATIONS.find(d => d.value === duration)?.label}
              <button onClick={() => setDuration('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1d4ed8', padding: 0, lineHeight: 1 }}>✕</button>
            </span>
          )}
          {price && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.75rem', fontWeight: 600, fontFamily: FONT }}>
              <span style={{ fontSize: '0.65rem', fontWeight: 800 }}>$</span> {PRICES.find(p => p.value === price)?.label}
              <button onClick={() => setPrice('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1d4ed8', padding: 0, lineHeight: 1 }}>✕</button>
            </span>
          )}
        </div>
        <button
          onClick={clearAll}
          style={{ width: '100%', padding: '9px', borderRadius: '10px', border: '1.5px solid #fecaca', background: '#fff5f5', color: '#dc2626', fontFamily: FONT, fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer' }}
        >✕ Clear all filters</button>
      </div>
    )}
  </div>
)

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
const AllTours = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const toursRaw = useTours('active')

  const [search,      setSearch]      = useState(() => searchParams.get('q')        || '')
  const [category,    setCategory]    = useState(() => searchParams.get('category') || '')
  const [duration,    setDuration]    = useState(() => searchParams.get('duration') || '')
  const [price,       setPrice]       = useState(() => searchParams.get('price')    || '')
  const [drawerOpen,  setDrawerOpen]  = useState(false)
  const [sortOrder,   setSortOrder]   = useState('recommended')
  const [wishlist,    setWishlist]    = useState(new Set())
  const [viewMode,    setViewMode]    = useState('grid')
  const [page,        setPage]        = useState(1)
  const [scrollThresholdPassed, setScrollThresholdPassed] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)
  const resultsHeaderRef = useRef(null)
  const tourCardsRef = useRef(null)

  const isLoading    = toursRaw === undefined

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (isLoading) return

    const footer = document.querySelector('footer')
    const tourCardsEl = tourCardsRef.current
    if (!footer || !tourCardsEl) return

    const footerObserver = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting)
    }, { root: null, threshold: 0 })

    const updateScrollThreshold = () => {
      const rect = tourCardsEl.getBoundingClientRect()
      setScrollThresholdPassed(rect.top <= window.innerHeight - 140)
    }

    footerObserver.observe(footer)
    updateScrollThreshold()
    window.addEventListener('scroll', updateScrollThreshold, { passive: true })
    window.addEventListener('resize', updateScrollThreshold)

    return () => {
      footerObserver.disconnect()
      window.removeEventListener('scroll', updateScrollThreshold)
      window.removeEventListener('resize', updateScrollThreshold)
    }
  }, [isLoading])

  const clearAll = useCallback(() => {
    setSearch(''); setCategory(''); setDuration(''); setPrice('')
  }, [])

  // ─── HERO CONTEXT ────────────────────────────────────────────────────────────
  const heroContext = useMemo(() => {
    if (search) return { type: 'query', value: search }
    if (category) {
      const cat = CATEGORIES.find(c => c.value === category)
      return { type: 'category', value: cat?.label || category }
    }
    return { type: 'default' }
  }, [search, category])

  const heroBackground = '/images/shai-pal-2z41T7DXDkU-unsplash.jpg'

  const heroTitle = useMemo(() => {
    if (heroContext.type === 'query')    return `Results for "${heroContext.value}"`
    if (heroContext.type === 'category') return heroContext.value
    return 'All Tours'
  }, [heroContext])

  const heroSubtitle = useMemo(() => {
    if (heroContext.type === 'query')    return `Showing tours matching your search across all destinations.`
    if (heroContext.type === 'category') return `Browse our curated ${heroContext.value.toLowerCase()} from around the world.`
    return 'Explore our complete collection of curated travel experiences across the world.'
  }, [heroContext])

  // ─── FILTER + SORT ───────────────────────────────────────────────────────────
  const tours = useMemo(() => {
    if (!toursRaw) return []
    const filtered = toursRaw.filter(tour => {
      if (search) {
        const q = search.toLowerCase()
        if (
          !tour.name?.toLowerCase().includes(q) &&
          !tour.destination?.toLowerCase().includes(q) &&
          !tour.destinationCountry?.toLowerCase().includes(q) &&
          !tour.description?.toLowerCase().includes(q)
        ) return false
      }
      if (category && normaliseCat(tour.category) !== category) return false
      if (duration) {
        const d = tour.durationDays || 0
        if (duration === '1-3'  && !(d >= 1  && d <= 3))  return false
        if (duration === '4-7'  && !(d >= 4  && d <= 7))  return false
        if (duration === '8-14' && !(d >= 8  && d <= 14)) return false
        if (duration === '14+'  && d <= 14)                return false
      }
      if (price) {
        const p = tour.price ?? tour.basePrice ?? 0
        if (price === '0-500'     && !(p >= 0    && p < 500))  return false
        if (price === '500-1000'  && !(p >= 500  && p < 1000)) return false
        if (price === '1000-2500' && !(p >= 1000 && p < 2500)) return false
        if (price === '2500+'     && p < 2500)                 return false
      }
      return true
    })
    if (sortOrder === 'price-asc')  return [...filtered].sort((a, b) => (a.price ?? a.basePrice ?? 0) - (b.price ?? b.basePrice ?? 0))
    if (sortOrder === 'price-desc') return [...filtered].sort((a, b) => (b.price ?? b.basePrice ?? 0) - (a.price ?? a.basePrice ?? 0))
    if (sortOrder === 'duration')   return [...filtered].sort((a, b) => (a.durationDays || 0) - (b.durationDays || 0))
    if (sortOrder === 'newest')     return [...filtered].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    return [...filtered].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
  }, [toursRaw, search, category, duration, price, sortOrder])

  const isError      = false // useApi returns [] on error; empty state handles it
  const totalTours   = isLoading ? 0 : (toursRaw?.length ?? 0)
  const activeFilters = [search, category, duration, price].filter(Boolean).length

  const didYouMean = useMemo(() => {
    if (!search || !toursRaw?.length) return []
    const q = search.toLowerCase()
    return toursRaw
      .filter(t => t.name)
      .map(t => ({ name: t.name, score: t.name.toLowerCase().includes(q.slice(0, 3)) ? 1 : 0 }))
      .filter(t => t.score > 0)
      .slice(0, 3)
      .map(t => t.name)
  }, [search, toursRaw])

  const totalPages = Math.max(1, Math.ceil(tours.length / TOURS_PER_PAGE))
  const pagedTours = tours.slice((page - 1) * TOURS_PER_PAGE, page * TOURS_PER_PAGE)

  const toggleWishlist = useCallback((id, e) => {
    e.preventDefault(); e.stopPropagation()
    setWishlist(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }, [])

  const highlightText = useCallback((text, query) => {
    if (!query || !text) return text
    const idx = text.toLowerCase().indexOf(query.toLowerCase())
    if (idx === -1) return text
    return (
      <>{text.slice(0, idx)}<mark style={{ background: '#fef08a', borderRadius: '2px', padding: '0 1px' }}>{text.slice(idx, idx + query.length)}</mark>{text.slice(idx + query.length)}</>
    )
  }, [])

  // ─── EFFECTS ─────────────────────────────────────────────────────────────────
  // Sync filters → URL
  useEffect(() => {
    const t = setTimeout(() => {
      const p = {}
      if (search)   p.q        = search
      if (category) p.category = category
      if (duration) p.duration = duration
      if (price)    p.price    = price
      setSearchParams(p, { replace: true })
    }, 300)
    return () => clearTimeout(t)
  }, [search, category, duration, price, setSearchParams])

  // Sync URL → state on browser back/forward
  useEffect(() => {
    setSearch(searchParams.get('q')        || '')
    setCategory(searchParams.get('category') || '')
    setDuration(searchParams.get('duration') || '')
    setPrice(searchParams.get('price')    || '')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()])

  // Reset page on filter change
  useEffect(() => { setPage(1) }, [search, category, duration, price, sortOrder])

  const filterPanelProps = {
    category, setCategory, duration, setDuration, price, setPrice,
    setDrawerOpen, activeFilters, clearAll, search, setSearch,
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

      {/* ── HERO ── */}
      <section style={{
        paddingTop: 'calc(7rem + 48px)', paddingBottom: '72px', paddingLeft: '24px', paddingRight: '24px',
        backgroundImage: `url("${encodeURI(heroBackground)}")`,
        backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.48)' }} />
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>

          {/* Breadcrumb */}
          <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.65)', fontSize: '0.72rem', fontWeight: 600, fontFamily: FONT, padding: '2px 4px' }}
            >Home</button>
            <ChevronRight size={11} style={{ color: 'rgba(255,255,255,0.4)' }} />
            <button
              onClick={() => navigate('/tours/all')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.65)', fontSize: '0.72rem', fontWeight: 600, fontFamily: FONT, padding: '2px 4px' }}
            >Tours</button>
            {heroContext.type !== 'default' && (
              <>
                <ChevronRight size={11} style={{ color: 'rgba(255,255,255,0.4)' }} />
                <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.72rem', fontWeight: 700, fontFamily: FONT, padding: '2px 4px' }}>
                  {heroContext.type === 'query' ? `"${heroContext.value}"` : heroContext.value}
                </span>
              </>
            )}
          </nav>

          {/* Badge */}
          <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', color: 'rgba(255,255,255,0.9)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
            {heroContext.type === 'query' ? <><Search size={12} /> Search Results</> : heroContext.type === 'category' ? <><Globe size={12} /> Browse by Type</> : 'Forever Young Tours'}
          </span>

          {/* Title */}
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.6rem)', fontWeight: 900, color: 'white', lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: '16px', textShadow: '0 4px 20px rgba(0,0,0,0.35)' }}>
            {heroTitle}
          </h1>

          {/* Subtitle */}
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.88)', lineHeight: 1.65, maxWidth: '520px', margin: '0 auto 24px' }}>
            {heroSubtitle}
          </p>

          {/* Active filter chips in hero */}
          {heroContext.type !== 'default' && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
              {search && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 14px', borderRadius: '9999px', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.35)', color: 'white', fontSize: '0.78rem', fontWeight: 600, fontFamily: FONT }}>
                  <Search size={11} /> {search}
                  <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.7)', padding: '0 0 0 2px', lineHeight: 1, fontSize: '0.9rem' }}>✕</button>
                </span>
              )}
              {category && (() => {
                const selectedCat = CATEGORIES.find(c => c.value === category)
                const SelectedIcon = selectedCat?.icon || HiMap
                return (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 14px', borderRadius: '9999px', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.35)', color: 'white', fontSize: '0.78rem', fontWeight: 600, fontFamily: FONT }}>
                    <SelectedIcon size={11} /> {selectedCat?.label}
                    <button onClick={() => setCategory('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.7)', padding: '0 0 0 2px', lineHeight: 1, fontSize: '0.9rem' }}>✕</button>
                  </span>
                )
              })()}
            </div>
          )}
        </div>
      </section>

      {/* ── FILTER BAR ── */}
      <style>{`
        .at-search-input { width:100%; max-width:760px; height:44px; padding:10px 14px 10px 44px; border-radius:10px; font-family:${FONT}; font-size:0.88rem; font-weight:500; color:#0f172a; border:2px solid #cbd5e1; background:white; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cline x1='21' y1='21' x2='16.65' y2='16.65'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:14px center; background-size:16px 16px; outline:none; box-sizing:border-box; transition:border-color 0.15s, box-shadow 0.15s; }
        .at-search-input::placeholder { color:#94a3b8; }
        .at-search-input:focus { border-color:#0ea5e9; box-shadow:0 0 0 3px rgba(14,165,233,0.12); }
        .at-search-wrapper { width: 100%; }

        @media(max-width:639px){
          .at-filterbar-row { display:grid !important; grid-template-columns: 1fr; gap: 10px !important; padding: 10px 12px 10px !important; align-items:stretch !important; }
          .at-filterbar-row > * { width:100% !important; min-width:0 !important; }
          .at-search-wrapper { max-width:none !important; }
          .at-filterbar-selects { display:grid !important; grid-template-columns: 1fr; gap: 10px !important; width:100% !important; justify-items:stretch !important; }
          .at-filterbar-selects select { min-width:0 !important; width:100% !important; min-height: 44px !important; }
          .at-filterbar-row button { width:100% !important; }
          .at-search-input { width:100% !important; height:44px !important; min-height:44px !important; padding:10px 14px 10px 44px !important; font-size:0.86rem !important; }
        }

        @media(max-width:479px){
          .at-search-input { padding:9px 12px 9px 44px !important; }
          .at-filterbar-selects { gap: 12px !important; }
        }
      `}</style>

      <div style={{ background: 'white', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: '64px', zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '14px 24px' }}>
          <div className="at-filterbar-row" style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="at-search-wrapper" style={{ flex: '1 1 220px', minWidth: 0, width: '100%', maxWidth: '720px', margin: '0 auto' }}>
              <input
                type="text"
                placeholder="Search tours, destinations…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="at-search-input"
                style={{ width: '100%', height: '44px', minHeight: '44px', padding: '9px 14px 9px 44px', boxSizing: 'border-box', borderRadius: '10px', fontFamily: FONT, fontSize: '0.88rem', fontWeight: 500, display: 'block' }}
              />
            </div>
            <div className="at-filterbar-selects" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <select value={duration} onChange={e => setDuration(e.target.value)} style={{ ...sel, minWidth: '130px' }}>
                {DURATIONS.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
              </select>
              <select value={price} onChange={e => setPrice(e.target.value)} style={{ ...sel, minWidth: '140px' }}>
                {PRICES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
              </select>
              {activeFilters > 0 && (
                <button
                  onClick={clearAll}
                  style={{ padding: '9px 14px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 700, color: '#dc2626', border: '1.5px solid #fecaca', background: '#fff5f5', cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: FONT }}
                >
                  ✕ Clear ({activeFilters})
                </button>
              )}
              {/* removed redundant mobile Filters button (we use the FAB) */}
            </div>
          </div>
        </div>
      </div>

      {/* ── SIDEBAR + GRID ── */}
      <style>{`
        @keyframes at-drawer-in { from{transform:translateY(100%)} to{transform:translateY(0)} }
        @keyframes at-bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @media(min-width:1024px){
          .at-sidebar-col{ display:block !important }
          .at-mobile-fab{ display:none !important }
          .at-grid{ grid-template-columns: repeat(3,1fr) !important }
        }
        @media(min-width:640px) and (max-width:1023px){
          .at-sidebar-col{ display:none !important }
          .at-grid{ grid-template-columns: repeat(2,1fr) !important }
          .at-main-wrap{ padding:24px 16px 60px !important }
        }
        @media(max-width:639px){
          .at-sidebar-col{ display:none !important }
          .at-grid{ grid-template-columns: 1fr !important }
          .at-main-wrap{ padding:20px 12px 60px !important; flex-direction:column !important; gap:16px !important; align-items:stretch !important }
          /* Make results header stack and center on very small screens */
          .at-results-header{ flex-direction:column !important; align-items:center !important; text-align:center !important }
          .at-results-header > div:first-child{ width:100%; display:flex; justify-content:center; }
          .at-sort-row{ width:100% !important; justify-content:space-between !important; }
          .at-sort-select{ flex:1 !important; min-width:0 !important; }
        }
        .at-list-card{ flex-direction:row !important }
        .at-list-card .at-card-thumb{ width:200px !important; height:auto !important; min-height:180px !important; flex-shrink:0 }
        .at-list-card .at-card-thumb .at-card-img-wrap{ height:100% !important }
        @media(max-width:639px){
          .at-list-card{ flex-direction:column !important }
          .at-list-card .at-card-thumb{ width:100% !important; height:180px !important }
        }
      `}</style>

      <div className="at-main-wrap" style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px 80px', display: 'flex', gap: '32px', alignItems: 'flex-start' }}>

        {/* ── DESKTOP SIDEBAR ── */}
        <aside className="at-sidebar-col" style={{ width: '248px', flexShrink: 0, position: 'sticky', top: '160px' }}>
          <div style={{ background: 'white', borderRadius: '18px', border: '1.5px solid #e2e8f0', padding: '22px 18px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '0.95rem', color: '#0c1f32', display: 'flex', alignItems: 'center', gap: '7px' }}>
                <SlidersHorizontal size={15} style={{ color: '#0ea5e9' }} /> Filters
              </span>
              {activeFilters > 0 && (
                <span style={{ background: '#0ea5e9', color: 'white', borderRadius: '9999px', fontSize: '0.68rem', fontWeight: 800, padding: '2px 8px', fontFamily: FONT }}>{activeFilters}</span>
              )}
            </div>
            <FilterPanel {...filterPanelProps} />
          </div>
        </aside>

        {/* ── MAIN GRID ── */}
        <div style={{ flex: 1, minWidth: 0 }}>

          {/* ── RESULTS HEADER BAR ── */}
          {!isLoading && (
            <div ref={resultsHeaderRef} className="at-results-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '24px', padding: '14px 18px', background: 'white', borderRadius: '14px', border: '1.5px solid #e2e8f0', boxShadow: '0 1px 6px rgba(0,0,0,0.04)' }}>

              {/* Left — count + active filter chips */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '0.92rem', color: '#0c1f32' }}>
                  {tours.length > TOURS_PER_PAGE
                    ? <>{((page - 1) * TOURS_PER_PAGE) + 1}–{Math.min(page * TOURS_PER_PAGE, tours.length)} <span style={{ fontWeight: 500, color: '#587089' }}>of {tours.length} tours</span></>
                    : <>{tours.length} <span style={{ fontWeight: 500, color: '#587089' }}>tour{tours.length !== 1 ? 's' : ''} found</span></>}
                </span>
                {search && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '3px 10px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.73rem', fontWeight: 700, fontFamily: FONT }}>
                    <Search size={10} /> "{search}"
                  </span>
                )}
                {category && (() => {
                  const selectedCat = CATEGORIES.find(c => c.value === category)
                  const SelectedIcon = selectedCat?.icon || HiMap
                  return (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '3px 10px', borderRadius: '9999px', background: '#f0fdf4', color: '#15803d', fontSize: '0.73rem', fontWeight: 700, fontFamily: FONT }}>
                      <SelectedIcon size={11} /> {selectedCat?.label}
                    </span>
                  )
                })()}
                {duration && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '3px 10px', borderRadius: '9999px', background: '#fef3c7', color: '#92400e', fontSize: '0.73rem', fontWeight: 700, fontFamily: FONT }}>
                    <Clock size={11} /> {DURATIONS.find(d => d.value === duration)?.label}
                  </span>
                )}
                {price && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '3px 10px', borderRadius: '9999px', background: '#fef3c7', color: '#92400e', fontSize: '0.73rem', fontWeight: 700, fontFamily: FONT }}>
                    <span style={{ fontSize: '0.6rem', fontWeight: 800, lineHeight: 1 }}>$</span> {PRICES.find(p => p.value === price)?.label}
                  </span>
                )}
              </div>

              {/* Right — sort + view toggle */}
              <div className="at-sort-row" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontFamily: FONT, fontSize: '0.78rem', fontWeight: 600, color: '#94a3b8', whiteSpace: 'nowrap' }}>Sort by</span>
                <select
                  value={sortOrder}
                  onChange={e => setSortOrder(e.target.value)}
                  className="at-sort-select"
                  style={{ ...sel, minWidth: '170px', fontSize: '0.8rem', padding: '7px 28px 7px 10px' }}
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="duration">Duration: Shortest</option>
                  <option value="newest">Newest First</option>
                </select>
                <div style={{ display: 'flex', border: '1.5px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                  {[['grid', '⊞'], ['list', '☰']].map(([mode, icon]) => (
                    <button
                      key={mode}
                      onClick={() => setViewMode(mode)}
                      title={mode === 'grid' ? 'Grid view' : 'List view'}
                      style={{
                        padding: '7px 11px', border: 'none', cursor: 'pointer',
                        background: viewMode === mode ? 'linear-gradient(135deg,#0ea5e9,#0369a1)' : 'white',
                        color: viewMode === mode ? 'white' : '#94a3b8',
                        fontSize: '1rem', lineHeight: 1, transition: 'all 0.15s',
                      }}
                    >{icon}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── TOUR CARDS ── */}
          {isLoading ? (
            <TourSkeleton />
          ) : tours.length > 0 ? (
            <div
              ref={tourCardsRef}
              className={viewMode === 'grid' ? 'at-grid' : ''}
              style={{
                display: viewMode === 'grid' ? 'grid' : 'flex',
                flexDirection: viewMode === 'list' ? 'column' : undefined,
                gridTemplateColumns: 'repeat(3,1fr)',
                gap: '24px',
              }}
            >
              {pagedTours.map(tour => {
                const imgSrc     = resolveImage(tour)
                const tourPrice  = tour.price ?? tour.basePrice ?? null
                const isWishlisted = wishlist.has(tour._id)
                const nc         = normaliseCat(tour.category)
                const grad       = catGradient(nc)
                const catMeta    = CATEGORIES.find(c => c.value === nc)
                return (
                  <div
                    key={tour._id}
                    className={viewMode === 'list' ? 'at-list-card' : ''}
                    style={{
                      background: 'white', borderRadius: '24px', overflow: 'hidden',
                      border: '2px solid rgba(14,165,233,0.08)',
                      boxShadow: '0 4px 22px rgba(14,165,233,0.07)',
                      transition: 'transform 0.28s ease, box-shadow 0.28s ease',
                      display: 'flex', flexDirection: 'column',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-4px)'
                      e.currentTarget.style.boxShadow = '0 20px 48px rgba(14,165,233,0.18)'
                      const img = e.currentTarget.querySelector('.at-card-img-wrap img')
                      if (img) img.style.transform = 'scale(1.06)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)'
                      const img = e.currentTarget.querySelector('.at-card-img-wrap img')
                      if (img) img.style.transform = 'scale(1)'
                    }}
                  >
                    {/* ── IMAGE THUMBNAIL ── */}
                    <div
                      className="at-card-thumb"
                      style={{ height: '220px', position: 'relative', overflow: 'hidden', flexShrink: 0, background: grad }}
                    >
                      <div className="at-card-img-wrap" style={{ position: 'absolute', inset: 0 }}>
                        <ImageWithFallback src={imgSrc} alt={tour.name} category={nc} />
                      </div>

                      {/* Gradient overlay */}
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.52) 0%,rgba(0,0,0,0.08) 50%,transparent 100%)', pointerEvents: 'none' }} />

                      {/* Category badge — top left */}
                      {tour.category && (
                        <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(0,0,0,0.42)', backdropFilter: 'blur(10px)', padding: '4px 11px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.22)', zIndex: 2 }}>
                          <span style={{ color: 'white', fontSize: '0.67rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', fontFamily: FONT, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                            {(catMeta?.icon || HiMap) && React.createElement(catMeta?.icon || HiMap, { size: 11 })}
                            {catMeta?.label || nc.replace(/_/g, ' ')}
                          </span>
                        </div>
                      )}

                      {/* Wishlist heart — top right */}
                      <button
                        onClick={e => toggleWishlist(tour._id, e)}
                        style={{
                          position: 'absolute', top: '10px', right: '10px',
                          background: isWishlisted ? '#ef4444' : 'rgba(255,255,255,0.18)',
                          backdropFilter: 'blur(10px)',
                          border: isWishlisted ? 'none' : '1px solid rgba(255,255,255,0.38)',
                          borderRadius: '9999px', width: '34px', height: '34px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', transition: 'background 0.2s, transform 0.15s', zIndex: 2,
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        <Heart size={14} style={{ color: 'white', fill: isWishlisted ? 'white' : 'none' }} />
                      </button>

                      {/* Featured badge — bottom left */}
                      {tour.featured && (
                        <div style={{ position: 'absolute', bottom: '10px', left: '12px', background: 'linear-gradient(135deg,#f59e0b,#d97706)', padding: '4px 11px', borderRadius: '9999px', boxShadow: '0 2px 8px rgba(245,158,11,0.45)', zIndex: 2 }}>
                          <span style={{ color: 'white', fontSize: '0.67rem', fontWeight: 700, fontFamily: FONT }}>⭐ Featured</span>
                        </div>
                      )}

                      {/* Duration badge — bottom right */}
                      {tour.durationDays && (
                        <div style={{ position: 'absolute', bottom: '10px', right: '12px', background: 'rgba(0,0,0,0.52)', backdropFilter: 'blur(8px)', padding: '4px 11px', borderRadius: '9999px', display: 'flex', alignItems: 'center', gap: '5px', zIndex: 2 }}>
                          <Clock size={10} style={{ color: 'rgba(255,255,255,0.85)' }} />
                          <span style={{ color: 'white', fontSize: '0.67rem', fontWeight: 700, fontFamily: FONT }}>
                            {tour.durationDays} day{tour.durationDays !== 1 ? 's' : ''}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* ── CATEGORY ACCENT STRIP ── */}
                    <div style={{ height: '3px', background: grad, flexShrink: 0 }} />

                    {/* ── CARD BODY ── */}
                    <div style={{ padding: '16px 20px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>

                      <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '5px', lineHeight: 1.32, fontFamily: FONT, letterSpacing: '-0.01em' }}>
                        {highlightText(tour.name, search)}
                      </h3>

                      {(tour.destinationCountry || tour.destination) && (
                        <p style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.74rem', color: '#0ea5e9', fontWeight: 600, fontFamily: FONT, marginBottom: '10px' }}>
                          <Globe size={11} />
                          {highlightText(tour.destinationCountry || tour.destination, search)}
                        </p>
                      )}

                      {tour.description && (
                        <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.6, marginBottom: '14px', fontFamily: FONT, flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {highlightText(tour.description, search)}
                        </p>
                      )}

                      {/* ── META STRIP ── */}
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px', paddingBottom: '14px', borderBottom: '1px solid #f1f5f9' }}>
                        {tour.durationDays && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '9999px', background: '#f0f9ff', border: '1px solid #bae6fd', fontSize: '0.72rem', fontWeight: 600, color: '#0369a1', fontFamily: FONT }}>
                            <Clock size={10} /> {tour.durationDays}d
                          </span>
                        )}
                        {tour.maxParticipants && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '9999px', background: '#f0fdf4', border: '1px solid #bbf7d0', fontSize: '0.72rem', fontWeight: 600, color: '#15803d', fontFamily: FONT }}>
                            <Users size={10} /> {tour.maxParticipants} max
                          </span>
                        )}
                        {tour.availableSpots != null ? (
                          tour.availableSpots > 5 ? (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '9999px', background: '#f0fdf4', border: '1px solid #bbf7d0', fontSize: '0.72rem', fontWeight: 700, color: '#15803d', fontFamily: FONT }}>✓ Available</span>
                          ) : tour.availableSpots > 0 ? (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '9999px', background: '#fffbeb', border: '1px solid #fde68a', fontSize: '0.72rem', fontWeight: 700, color: '#b45309', fontFamily: FONT }}>⚡ {tour.availableSpots} left</span>
                          ) : null
                        ) : (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '9999px', background: '#f0fdf4', border: '1px solid #bbf7d0', fontSize: '0.72rem', fontWeight: 700, color: '#15803d', fontFamily: FONT }}>✓ Available</span>
                        )}
                      </div>

                      {/* ── PRICE + CTA ── */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginTop: 'auto' }}>
                        <div>
                          {tourPrice ? (
                            <>
                              <span style={{ display: 'block', fontSize: '0.62rem', color: '#94a3b8', fontFamily: FONT, fontWeight: 500, lineHeight: 1, marginBottom: '2px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>from</span>
                              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: '1.22rem', color: '#0c1f32', lineHeight: 1, letterSpacing: '-0.02em' }}>
                                ${tourPrice.toLocaleString()}
                              </span>
                            </>
                          ) : (
                            <span style={{ fontSize: '0.74rem', color: '#94a3b8', fontFamily: FONT, fontStyle: 'italic' }}>Price on request</span>
                          )}
                        </div>
                        <Link
                          to={`/tour/${tour._id}`}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 20px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.8rem', fontWeight: 700, textDecoration: 'none', fontFamily: FONT, boxShadow: '0 4px 14px rgba(14,165,233,0.32)', transition: 'transform 0.15s, box-shadow 0.15s', whiteSpace: 'nowrap' }}
                          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(14,165,233,0.42)' }}
                          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(14,165,233,0.32)' }}
                        >
                          View Tour <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : null}

          {/* ── PAGINATION ── */}
          {!isLoading && tours.length > TOURS_PER_PAGE && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '40px', flexWrap: 'wrap' }}>
              <button
                onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                disabled={page === 1}
                style={{ padding: '9px 18px', borderRadius: '10px', border: '1.5px solid #e2e8f0', background: page === 1 ? '#f8fafc' : 'white', color: page === 1 ? '#cbd5e1' : '#374151', fontFamily: FONT, fontSize: '0.82rem', fontWeight: 700, cursor: page === 1 ? 'default' : 'pointer', transition: 'all 0.15s' }}
              >← Prev</button>

              {(() => {
                const pages = []
                const delta = 2
                const left  = Math.max(2, page - delta)
                const right = Math.min(totalPages - 1, page + delta)
                pages.push(1)
                if (left > 2) pages.push('...')
                for (let i = left; i <= right; i++) pages.push(i)
                if (right < totalPages - 1) pages.push('...')
                if (totalPages > 1) pages.push(totalPages)
                return pages.map((p, i) => p === '...' ? (
                  <span key={`ellipsis-${i}`} style={{ padding: '9px 6px', color: '#94a3b8', fontFamily: FONT, fontSize: '0.82rem' }}>…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                    style={{ width: '38px', height: '38px', borderRadius: '10px', border: page === p ? 'none' : '1.5px solid #e2e8f0', background: page === p ? 'linear-gradient(135deg,#0ea5e9,#0369a1)' : 'white', color: page === p ? 'white' : '#374151', fontFamily: FONT, fontSize: '0.82rem', fontWeight: page === p ? 800 : 500, cursor: 'pointer', transition: 'all 0.15s', boxShadow: page === p ? '0 4px 12px rgba(14,165,233,0.3)' : 'none' }}
                  >{p}</button>
                ))
              })()}

              <button
                onClick={() => { setPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                disabled={page === totalPages}
                style={{ padding: '9px 18px', borderRadius: '10px', border: '1.5px solid #e2e8f0', background: page === totalPages ? '#f8fafc' : 'white', color: page === totalPages ? '#cbd5e1' : '#374151', fontFamily: FONT, fontSize: '0.82rem', fontWeight: 700, cursor: page === totalPages ? 'default' : 'pointer', transition: 'all 0.15s' }}
              >Next →</button>
            </div>
          )}

          {/* ── API ERROR STATE ── */}
          {isError && (
            <div style={{ background: 'white', borderRadius: '20px', border: '2px solid #fecaca', padding: '48px 24px', textAlign: 'center' }}>
              <AlertCircle size={40} style={{ color: '#ef4444', margin: '0 auto 16px' }} />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>Unable to load tours</h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b', fontFamily: FONT, marginBottom: '20px' }}>There was a problem connecting to the server. Please try again.</p>
              <button
                onClick={() => window.location.reload()}
                style={{ padding: '10px 24px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', border: 'none', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: FONT }}
              >Retry</button>
            </div>
          )}

          {/* ── EMPTY STATE ── */}
          {!isLoading && !isError && tours.length === 0 && (
            <div style={{ background: 'white', borderRadius: '20px', border: '2px solid rgba(14,165,233,0.1)', overflow: 'hidden' }}>
              <div style={{ background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)', padding: '48px 24px 40px', textAlign: 'center' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: '12px', animation: 'at-bob 2s ease-in-out infinite' }}>🔍</div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: 'white', marginBottom: '8px', fontFamily: FONT }}>
                  {search ? `No results for "${search}"` : 'No tours match your filters'}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.82)', fontFamily: FONT, maxWidth: '380px', margin: '0 auto' }}>
                  {activeFilters > 0 && totalTours > 0
                    ? `${totalTours} tour${totalTours !== 1 ? 's' : ''} available — try broadening your filters.`
                    : 'Try a different keyword or explore our popular options below.'}
                </p>
              </div>

              <div style={{ padding: '28px 24px 32px' }}>
                {didYouMean.length > 0 && (
                  <div style={{ marginBottom: '24px' }}>
                    <p style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '10px', fontFamily: FONT }}>Did you mean?</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {didYouMean.map(name => (
                        <button
                          key={name}
                          onClick={() => setSearch(name)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '9999px', border: '1.5px solid #bae6fd', background: '#f0f9ff', fontFamily: FONT, fontSize: '0.82rem', fontWeight: 600, color: '#0369a1', cursor: 'pointer' }}
                        >
                          <Search size={11} /> {name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeFilters > 0 && (
                  <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                    <button
                      onClick={clearAll}
                      style={{ padding: '11px 28px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', border: 'none', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', fontFamily: FONT, boxShadow: '0 4px 14px rgba(14,165,233,0.3)' }}
                    >✕ Clear all filters</button>
                  </div>
                )}

                <p style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '12px', fontFamily: FONT }}>Try a tour type</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                  {CATEGORIES.filter(c => c.value).map(cat => (
                    <button
                      key={cat.value}
                      onClick={() => { clearAll(); setCategory(cat.value) }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '9999px', border: '1.5px solid #e2e8f0', background: 'white', fontFamily: FONT, fontSize: '0.82rem', fontWeight: 600, color: '#374151', cursor: 'pointer', transition: 'all 0.15s' }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#7dd3fc'; e.currentTarget.style.background = '#f0f9ff'; e.currentTarget.style.color = '#0369a1' }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#374151' }}
                    >{cat.emoji} {cat.label}</button>
                  ))}
                </div>

                <p style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '12px', fontFamily: FONT }}>Popular destinations</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['Africa', 'Europe', 'Caribbean', 'Asia', 'North America', 'South America'].map(dest => (
                    <button
                      key={dest}
                      onClick={() => { clearAll(); setSearch(dest) }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '9999px', border: '1.5px solid #e2e8f0', background: 'white', fontFamily: FONT, fontSize: '0.82rem', fontWeight: 600, color: '#374151', cursor: 'pointer', transition: 'all 0.15s' }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#7dd3fc'; e.currentTarget.style.background = '#f0f9ff'; e.currentTarget.style.color = '#0369a1' }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#374151' }}
                    ><Globe size={12} /> {dest}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ── MOBILE FILTER FAB ── */}
      <button
        className="at-mobile-fab"
        onClick={() => setDrawerOpen(true)}
        style={{ position: 'fixed', bottom: '24px', left: '50%', transform: 'translateX(-50%)', zIndex: 200, display: (scrollThresholdPassed && !footerVisible && !drawerOpen) ? 'flex' : 'none', alignItems: 'center', gap: '8px', padding: '12px 22px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', border: 'none', fontFamily: FONT, fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', boxShadow: '0 8px 28px rgba(14,165,233,0.45)' }}
      >
        <SlidersHorizontal size={16} />
        Filters {activeFilters > 0 ? `(${activeFilters})` : ''}
      </button>

      {/* ── MOBILE DRAWER ── */}
      {drawerOpen && (
        <>
          <div
            onClick={() => setDrawerOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(10,18,33,0.5)', backdropFilter: 'blur(3px)' }}
          />
          <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 301, background: 'white', borderRadius: '24px 24px 0 0', padding: '20px 20px 40px', maxHeight: '82vh', overflowY: 'auto', animation: 'at-drawer-in 0.28s cubic-bezier(0.22,1,0.36,1)', boxShadow: '0 -8px 40px rgba(0,0,0,0.15)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: '1rem', color: '#0c1f32', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <SlidersHorizontal size={16} style={{ color: '#0ea5e9' }} /> Filters
                {activeFilters > 0 && <span style={{ background: '#0ea5e9', color: 'white', borderRadius: '9999px', fontSize: '0.68rem', fontWeight: 800, padding: '2px 8px' }}>{activeFilters}</span>}
              </span>
              <button onClick={() => setDrawerOpen(false)} style={{ background: '#f1f5f9', border: 'none', borderRadius: '9999px', padding: '6px', cursor: 'pointer', display: 'flex' }}>
                <X size={18} style={{ color: '#374151' }} />
              </button>
            </div>
            <FilterPanel {...filterPanelProps} />
          </div>
        </>
      )}
    </div>
  )
}

export default AllTours
