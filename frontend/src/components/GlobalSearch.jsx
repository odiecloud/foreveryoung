import React, { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, MapPin, Globe, Compass, ArrowRight } from 'lucide-react'
import api from '../utils/api'
import { buildCountryPageUrl } from '../utils/subdomain'

const FONT = "'Inter', system-ui, sans-serif"

const DESTINATIONS = [
  { type: 'continent', name: 'Africa',          path: '/discover/africa',          img: '/images/damian-patkowski-T-LfvX-7IVg-unsplash.jpg' },
  { type: 'continent', name: 'Asia',             path: '/discover/asia',             img: '/images/christian-joudrey-9bdt03k4ujw-unsplash.jpg' },
  { type: 'continent', name: 'Asia Pacific',     path: '/discover/oceania',          img: '/images/philip-davis-D36S9FOHl-g-unsplash.jpg' },
  { type: 'continent', name: 'Caribbean',        path: '/discover/caribbean',        img: '/images/stlucia.jpg' },
  { type: 'continent', name: 'Central America',  path: '/discover/central-america',  img: '/images/costarica.jpg' },
  { type: 'continent', name: 'Europe',           path: '/discover/europe',           img: '/images/joss-woodhead-3wFRlwS91yk-unsplash.jpg' },
  { type: 'continent', name: 'Middle East',      path: '/discover/middle-east',      img: '/images/abdulrhman-alkhnaifer-kUANvJwGN4M-unsplash.jpg' },
  { type: 'continent', name: 'North America',    path: '/discover/north-america',    img: '/images/sophia-simoes-caxORE4n3ic-unsplash.jpg' },
  { type: 'continent', name: 'South America',    path: '/discover/south-america',    img: '/images/lisanto-D-zjBZPoWGk-unsplash.jpg' },
  { type: 'country', name: 'Rwanda',        continent: 'Africa',          path: buildCountryPageUrl('discover-rw'), img: '/images/Rwanda.jpg' },
  { type: 'country', name: 'Kenya',         continent: 'Africa',          path: buildCountryPageUrl('discover-ke'), img: '/images/Kenya.jpg' },
  { type: 'country', name: 'Tanzania',      continent: 'Africa',          path: buildCountryPageUrl('discover-tz'), img: '/images/Tanzania.jpg' },
  { type: 'country', name: 'Ghana',         continent: 'Africa',          path: buildCountryPageUrl('discover-gh'), img: '/images/Ghana.jpg' },
  { type: 'country', name: 'South Africa',  continent: 'Africa',          path: buildCountryPageUrl('discover-za'), img: '/images/south africa.jpg' },
  { type: 'country', name: 'Morocco',       continent: 'Africa',          path: buildCountryPageUrl('discover-ma'), img: '/images/Morroco.jpg' },
  { type: 'country', name: 'Uganda',        continent: 'Africa',          path: buildCountryPageUrl('discover-ug'), img: '/images/uganda.jpg' },
  { type: 'country', name: 'Nigeria',       continent: 'Africa',          path: buildCountryPageUrl('discover-ng'), img: '/images/benin.jpg' },
  { type: 'country', name: 'Egypt',         continent: 'Africa',          path: buildCountryPageUrl('discover-eg'), img: '/images/egypt.jpg' },
  { type: 'country', name: 'Canada',        continent: 'North America',   path: buildCountryPageUrl('discover-ca'), img: '/images/canada.jpg' },
  { type: 'country', name: 'United States', continent: 'North America',   path: buildCountryPageUrl('discover-us'), img: '/images/united states.jpg' },
  { type: 'country', name: 'Jamaica',       continent: 'Caribbean',       path: '/discover/caribbean',          img: '/images/jamaica.jpg' },
  { type: 'country', name: 'France',        continent: 'Europe',          path: '/discover/europe',             img: '/images/paris.jpg' },
  { type: 'country', name: 'Japan',         continent: 'Asia',            path: '/discover/asia',               img: '/images/christian-joudrey-9bdt03k4ujw-unsplash.jpg' },
  { type: 'country', name: 'UAE',           continent: 'Middle East',     path: '/discover/middle-east',        img: '/images/UAE.jpg' },
  { type: 'country', name: 'Brazil',        continent: 'South America',   path: '/discover/south-america',      img: '/images/lisanto-D-zjBZPoWGk-unsplash.jpg' },
  { type: 'country', name: 'Colombia',      continent: 'South America',   path: '/discover/south-america',      img: '/images/colombia.jpg' },
  { type: 'country', name: 'Costa Rica',    continent: 'Central America', path: '/discover/central-america',    img: '/images/costarica.jpg' },
  { type: 'country', name: 'Australia',     continent: 'Asia Pacific',    path: '/discover/oceania',            img: '/images/philip-davis-D36S9FOHl-g-unsplash.jpg' },
]

const TOUR_TYPES = [
  { name: 'Adventure Tours',     value: 'adventure_tours',   icon: '🏔️' },
  { name: 'Cultural Tours',      value: 'cultural_tours',    icon: '🎭' },
  { name: 'City Breaks',         value: 'city_break_tours',  icon: '🏙️' },
  { name: 'Agro Tours',          value: 'agro_tours',        icon: '🌾' },
  { name: 'Cruises',             value: 'cruises_tours',     icon: '🚢' },
  { name: 'Sports Tourism',      value: 'sports_tours',      icon: '🏆' },
  { name: 'Conferences & Expos', value: 'conference_tours',  icon: '🎤' },
  { name: 'Motorcoach Tours',    value: 'motorcoach_tours',  icon: '🚌' },
  { name: 'Rail Tours',          value: 'rail_tours',        icon: '🚂' },
]

const POPULAR = [
  { label: 'Rwanda',    type: 'destination' },
  { label: 'Africa',    type: 'destination' },
  { label: 'Caribbean', type: 'destination' },
  { label: 'Adventure', type: 'tour_type'   },
  { label: 'Cruises',   type: 'tour_type'   },
  { label: 'Europe',    type: 'destination' },
]

const getImageSrc = (url) => {
  if (!url) return null
  if (url.startsWith('data:') || url.startsWith('http') || url.startsWith('/')) return url
  return `data:image/jpeg;base64,${url}`
}

const GlobalSearch = ({ isOpen, onClose }) => {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [destResults, setDestResults] = useState([])
  const [typeResults, setTypeResults] = useState([])
  const [tourResults, setTourResults] = useState([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef(null)
  const containerRef = useRef(null)
  const debounceRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80)
      setQuery(''); setDestResults([]); setTypeResults([]); setTourResults([])
    }
  }, [isOpen])

  // Search logic
  useEffect(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      setDestResults([]); setTypeResults([]); setTourResults([])
      return
    }

    // Instant local matches — destinations
    setDestResults(
      DESTINATIONS.filter(d =>
        d.name.toLowerCase().includes(q) ||
        (d.continent && d.continent.toLowerCase().includes(q))
      ).slice(0, 4)
    )

    // Instant local matches — tour types
    setTypeResults(
      TOUR_TYPES.filter(t => t.name.toLowerCase().includes(q)).slice(0, 3)
    )

    // Debounced backend tour search
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      try {
        setLoading(true)
        const { data } = await api.get('/api/tours', {
          params: { status: 'active', limit: 50 }
        })
        const tours = Array.isArray(data?.items) ? data.items : Array.isArray(data) ? data : []
        const matched = tours.filter(t =>
          t.name?.toLowerCase().includes(q) ||
          t.destinationCountry?.toLowerCase().includes(q) ||
          t.destination?.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q) ||
          t.category?.toLowerCase().includes(q)
        ).slice(0, 4)
        setTourResults(matched)
      } catch {
        setTourResults([])
      } finally {
        setLoading(false)
      }
    }, 280)

    return () => clearTimeout(debounceRef.current)
  }, [query])

  const goToDestination = useCallback((dest) => {
    window.location.assign(dest.path)
    onClose()
  }, [onClose])

  const goToTourType = useCallback((tourType) => {
    window.location.assign(`/tours/all?category=${tourType.value}`)
    onClose()
  }, [onClose])

  const goToTour = useCallback((tour) => {
    window.location.assign(`/tour/${tour._id || tour.id}`)
    onClose()
  }, [onClose])

  const handleSubmit = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    // Check exact tour type match first
    const typeMatch = TOUR_TYPES.find(t => t.name.toLowerCase() === q.toLowerCase())
    if (typeMatch) { window.location.assign(`/tours/all?category=${typeMatch.value}`); onClose(); return }
    // Check exact destination match
    const destMatch = DESTINATIONS.find(d => d.name.toLowerCase() === q.toLowerCase())
    if (destMatch) { window.location.assign(destMatch.path); onClose(); return }
    // Generic search → results page
    window.location.assign(`/tours/all?q=${encodeURIComponent(q)}`)
    onClose()
  }

  const handlePopular = (item) => {
    if (item.type === 'destination') {
      const dest = DESTINATIONS.find(d => d.name === item.label)
      if (dest) { window.location.assign(dest.path); onClose(); return }
    }
    if (item.type === 'tour_type') {
      const tt = TOUR_TYPES.find(t => t.name === item.label)
      if (tt) { window.location.assign(`/tours/all?category=${tt.value}`); onClose(); return }
    }
    window.location.assign(`/tours/all?q=${encodeURIComponent(item.label)}`)
    onClose()
  }

  // Click outside to close
  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => { if (containerRef.current && !containerRef.current.contains(e.target)) onClose() }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [isOpen, onClose])

  // Keyboard close
  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  const hasResults = destResults.length > 0 || typeResults.length > 0 || tourResults.length > 0

  if (!isOpen) return null

  return (
    <>
      <div style={{
        position: 'fixed', inset: 0, zIndex: 9998,
        background: 'rgba(10,18,33,0.6)', backdropFilter: 'blur(4px)',
        animation: 'gsBackdropIn 0.2s ease',
      }} onClick={onClose} />

      <style>{`
        @keyframes gsBackdropIn { from{opacity:0} to{opacity:1} }
        @keyframes gsSlideIn { from{opacity:0;transform:translateY(-14px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
        .gs-row { display:flex; align-items:center; gap:12px; padding:10px 16px; cursor:pointer; transition:background 0.12s; border-radius:10px; margin:0 8px; }
        .gs-row:hover { background:#f0f9ff; }
        .gs-section-label { padding:10px 16px 4px; font-size:0.65rem; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; color:#94a3b8; font-family:${FONT}; }
        @media(max-width:640px){
          .gs-box { top:12px !important; max-width:calc(100vw - 24px) !important; }
        }
      `}</style>

      <div ref={containerRef} className="gs-box" style={{
        position: 'fixed', top: '76px', left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: '660px', zIndex: 9999, padding: '0 12px',
        animation: 'gsSlideIn 0.25s cubic-bezier(0.22,1,0.36,1)',
      }}>
        <div style={{
          background: 'white', borderRadius: '20px',
          boxShadow: '0 32px 80px rgba(14,165,233,0.2), 0 4px 20px rgba(0,0,0,0.12)',
          overflow: 'hidden',
        }}>

          {/* ── INPUT ROW ── */}
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '4px 8px 4px 18px', borderBottom: '1px solid #f1f5f9' }}>
              <Search size={20} style={{ color: '#0369a1', flexShrink: 0 }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search destinations, tour types, countries..."
                style={{ flex: 1, border: 'none', outline: 'none', padding: '16px 12px', fontSize: '1rem', fontFamily: FONT, color: '#0c1f32', background: 'transparent' }}
              />
              {loading && (
                <div style={{ width: '16px', height: '16px', border: '2px solid #e2e8f0', borderTop: '2px solid #0369a1', borderRadius: '50%', animation: 'spin 0.6s linear infinite', flexShrink: 0 }} />
              )}
              {query && !loading && (
                <button type="button" onClick={() => setQuery('')} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '8px', color: '#94a3b8', display: 'flex', flexShrink: 0 }}>
                  <X size={18} />
                </button>
              )}
              <button type="submit" style={{ flexShrink: 0, padding: '9px 18px', marginLeft: '6px', border: 'none', borderRadius: '10px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontFamily: FONT, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                Search
              </button>
            </div>
          </form>

          <div style={{ maxHeight: '420px', overflowY: 'auto' }}>

            {/* ── RESULTS ── */}
            {hasResults && (
              <>
                {/* Destinations */}
                {destResults.length > 0 && (
                  <div>
                    <div className="gs-section-label">🌍 Destinations</div>
                    {destResults.map(dest => (
                      <div key={dest.name} className="gs-row" onClick={() => goToDestination(dest)}>
                        <div style={{ width: '42px', height: '34px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                          <img src={dest.img} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ margin: 0, fontFamily: FONT, fontWeight: 700, fontSize: '0.9rem', color: '#0c1f32' }}>{dest.name}</p>
                          {dest.continent && <p style={{ margin: 0, fontFamily: FONT, fontSize: '0.72rem', color: '#94a3b8' }}>{dest.continent}</p>}
                        </div>
                        <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '2px 9px', borderRadius: '9999px', background: dest.type === 'continent' ? '#dbeafe' : '#dcfce7', color: dest.type === 'continent' ? '#1d4ed8' : '#15803d', fontFamily: FONT, flexShrink: 0 }}>
                          {dest.type === 'continent' ? 'Continent' : 'Country'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tour Types */}
                {typeResults.length > 0 && (
                  <div>
                    <div className="gs-section-label">🧭 Tour Types</div>
                    {typeResults.map(tt => (
                      <div key={tt.value} className="gs-row" onClick={() => goToTourType(tt)}>
                        <div style={{ width: '42px', height: '34px', borderRadius: '8px', background: '#f0f9ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1.2rem' }}>
                          {tt.icon}
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ margin: 0, fontFamily: FONT, fontWeight: 700, fontSize: '0.9rem', color: '#0c1f32' }}>{tt.name}</p>
                          <p style={{ margin: 0, fontFamily: FONT, fontSize: '0.72rem', color: '#94a3b8' }}>Browse all {tt.name.toLowerCase()}</p>
                        </div>
                        <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '2px 9px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontFamily: FONT, flexShrink: 0 }}>
                          Tour Type
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Live Tours */}
                {tourResults.length > 0 && (
                  <div>
                    <div className="gs-section-label">✈️ Tours</div>
                    {tourResults.map(tour => {
                      const img = getImageSrc(tour.imageUrl)
                      return (
                        <div key={tour._id || tour.id} className="gs-row" onClick={() => goToTour(tour)}>
                          <div style={{ width: '42px', height: '34px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0, background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)' }}>
                            {img && <img src={img} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ margin: 0, fontFamily: FONT, fontWeight: 700, fontSize: '0.9rem', color: '#0c1f32', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tour.name}</p>
                            <p style={{ margin: 0, fontFamily: FONT, fontSize: '0.72rem', color: '#94a3b8' }}>
                              {tour.destinationCountry || tour.destination || ''}
                              {tour.durationDays ? ` · ${tour.durationDays} days` : ''}
                            </p>
                          </div>
                          <ArrowRight size={14} style={{ color: '#94a3b8', flexShrink: 0 }} />
                        </div>
                      )
                    })}
                  </div>
                )}

                {/* View all results link */}
                {query.trim() && (
                  <div style={{ padding: '10px 16px 14px', borderTop: '1px solid #f1f5f9' }}>
                    <button
                      onClick={() => { navigate(`/tours/all?q=${encodeURIComponent(query.trim())}`); onClose() }}
                      style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1.5px solid #e2e8f0', background: '#f8fafc', fontFamily: FONT, fontSize: '0.85rem', fontWeight: 700, color: '#0369a1', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                    >
                      <Search size={14} /> View all results for "{query}"
                    </button>
                  </div>
                )}
              </>
            )}

            {/* ── NO RESULTS ── */}
            {query && !hasResults && !loading && (
              <div style={{ padding: '28px 20px', textAlign: 'center' }}>
                <p style={{ fontFamily: FONT, fontSize: '0.9rem', color: '#64748b', margin: '0 0 4px' }}>No results for "<strong>{query}</strong>"</p>
                <p style={{ fontFamily: FONT, fontSize: '0.78rem', color: '#94a3b8', margin: '0 0 16px' }}>Try a country, continent, or tour type</p>
                <button
                  onClick={() => { navigate(`/tours/all?q=${encodeURIComponent(query.trim())}`); onClose() }}
                  style={{ padding: '9px 20px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', border: 'none', fontFamily: FONT, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}
                >
                  Search all tours
                </button>
              </div>
            )}

            {/* ── EMPTY STATE — popular suggestions ── */}
            {!query && (
              <div style={{ padding: '16px 16px 20px' }}>
                <p style={{ margin: '0 0 12px', fontFamily: FONT, fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8' }}>
                  🔥 Popular
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {POPULAR.map(item => (
                    <button
                      key={item.label}
                      onClick={() => handlePopular(item)}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '9999px', border: '1.5px solid #e2e8f0', background: 'white', fontFamily: FONT, fontSize: '0.82rem', fontWeight: 600, color: '#374151', cursor: 'pointer', transition: 'all 0.15s' }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#f0f9ff'; e.currentTarget.style.borderColor = '#bae6fd'; e.currentTarget.style.color = '#0369a1' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#374151' }}
                    >
                      {item.type === 'destination' ? <Globe size={11} /> : <Compass size={11} />}
                      {item.label}
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #f1f5f9' }}>
                  <p style={{ margin: '0 0 10px', fontFamily: FONT, fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#94a3b8' }}>
                    🧭 Browse by Tour Type
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {TOUR_TYPES.slice(0, 5).map(tt => (
                      <button
                        key={tt.value}
                        onClick={() => goToTourType(tt)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '6px 12px', borderRadius: '9999px', border: '1.5px solid #fde68a', background: '#fffbeb', fontFamily: FONT, fontSize: '0.78rem', fontWeight: 600, color: '#92400e', cursor: 'pointer', transition: 'all 0.15s' }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#fef3c7' }}
                        onMouseLeave={e => { e.currentTarget.style.background = '#fffbeb' }}
                      >
                        {tt.icon} {tt.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </>
  )
}

export default GlobalSearch
