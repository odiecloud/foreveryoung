import React, { useState, useEffect, useMemo, useRef, forwardRef, useImperativeHandle } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useCountries, useRegions } from '../hooks/useApi'
import { Mountain, Users, Ship, Building2, Leaf, Trophy, Mic2, Bus, Train } from 'lucide-react'
import { buildCountryPageUrl } from '../utils/subdomain'

// ─── All destination entries ──────────────────────────────────────────────────
const ALL_DESTINATIONS = [
  // Live — clickable (have active tours)
  { name: 'United States', region: 'North America', continent: 'north-america', img: '/images/united states.jpg',  path: buildCountryPageUrl('discover-us'), live: true },
  { name: 'Canada',        region: 'North America', continent: 'north-america', img: '/images/canada.jpg',          path: buildCountryPageUrl('discover-ca'), live: true },
  { name: 'Rwanda',        region: 'Africa',        continent: 'africa',        img: '/images/Rwanda.jpg',          path: buildCountryPageUrl('discover-rw'), live: true },
  // Coming soon
  { name: 'Kenya',         region: 'Africa',        continent: 'africa',        img: '/images/Kenya.jpg',           live: false },
  { name: 'Tanzania',      region: 'Africa',        continent: 'africa',        img: '/images/tanzania.jpg',        live: false },
  { name: 'Ghana',         region: 'Africa',        continent: 'africa',        img: '/images/Ghana.jpg',           live: false },
  { name: 'South Africa',  region: 'Africa',        continent: 'africa',        img: '/images/south africa.jpg',    live: false },
  { name: 'Morocco',       region: 'Africa',        continent: 'africa',        img: '/images/Morroco.jpg',         live: false },
  { name: 'Uganda',        region: 'Africa',        continent: 'africa',        img: '/images/uganda.jpg',          live: false },
  { name: 'Nigeria',       region: 'Africa',        continent: 'africa',        img: '/images/benin.jpg',           live: false },
  { name: 'Egypt',         region: 'Africa',        continent: 'africa',        img: '/images/egypt.jpg',           live: false },
  { name: 'Jamaica',       region: 'Caribbean',     continent: 'caribbean',     img: '/images/jamaica.jpg',         live: false },
  { name: 'Colombia',      region: 'South America', continent: 'south-america', img: '/images/colombia.jpg',        live: false },
  { name: 'Japan',         region: 'Asia',          continent: 'asia',          img: '/images/christian-joudrey-9bdt03k4ujw-unsplash.jpg', live: false },
  { name: 'France',        region: 'Europe',        continent: 'europe',        img: '/images/paris.jpg',           live: false },
  { name: 'UAE',           region: 'Middle East',   continent: 'middle-east',   img: '/images/UAE.jpg',             live: false },
  { name: 'Costa Rica',    region: 'Central America',continent:'central-america',img: '/images/costarica.jpg',      live: false },
  { name: 'Australia',     region: 'Asia Pacific',  continent: 'oceania',       img: '/images/philip-davis-D36S9FOHl-g-unsplash.jpg', live: false },
  { name: 'Brazil',        region: 'South America', continent: 'south-america', img: '/images/lisanto-D-zjBZPoWGk-unsplash.jpg',      live: false },
  { name: 'Senegal',       region: 'Africa',        continent: 'africa',        img: '/images/senegal.jpg',         live: false },
]

// Groups of 3 destinations per slide (kept for total count)
const SLIDES = []
for (let i = 0; i < ALL_DESTINATIONS.length; i += 3) {
  SLIDES.push(ALL_DESTINATIONS.slice(i, i + 3))
}

const DestinationsGallery = forwardRef(function DestinationsGallery(
  { sectionRef, navigate, destinations },
  ref
) {
  const [slide, setSlide] = useState(0)
  const trackRef = useRef(null)
  const viewportRef = useRef(null)
  const pageSize = 2
  const total = Math.max(1, Math.ceil(destinations.length / pageSize))
  const [offsets, setOffsets] = useState([])

  useImperativeHandle(ref, () => ({
    goToSlide: (idx) => setSlide(Math.max(0, Math.min(idx, total - 1)))
  }))

  // Reset to slide 0 when destinations list changes
  useEffect(() => { setSlide(0) }, [destinations])

  useEffect(() => {
    const compute = () => {
      if (!trackRef.current) return
      const cards = Array.from(trackRef.current.children)
      const gap = 14
      const newOffsets = [0]
      for (let s = 1; s < total; s++) {
        const startIdx = s * pageSize
        let px = 0
        for (let i = 0; i < startIdx && i < cards.length; i++) {
          px += cards[i].offsetWidth + gap
        }
        newOffsets.push(px)
      }
      setOffsets(newOffsets)
    }
    // slight delay so DOM is painted
    const t = setTimeout(compute, 80)
    window.addEventListener('resize', compute)
    return () => { clearTimeout(t); window.removeEventListener('resize', compute) }
  }, [])

  const goTo = (next) => setSlide(next)
  const pad = n => String(n).padStart(2, '0')

  return (
    <section ref={sectionRef} style={{ padding: '64px 0 80px', background: '#f0f0f0' }}>
      <style>{`
        .dg-wrap { max-width: 1152px; margin: 0 auto; padding: 0 24px; }
        .dg-title { font-family: Inter, system-ui, sans-serif; font-size: clamp(2rem, 4vw, 2.8rem); font-weight: 900; color: #0c1f32; letter-spacing: -0.03em; margin: 0 0 40px; }

        /* ── Carousel ── */
        .dg-viewport {
          overflow: hidden;
          width: 100%;
        }
        .dg-track {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          gap: 14px;
          transition: transform 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          will-change: transform;
        }
        /* Big card — every even index (0,2,4...) */
        .dg-card-big {
          flex: 0 0 56%;
          height: 420px;
          border-radius: 20px;
          overflow: hidden;
          position: relative;
        }
        /* Small card — every odd index (1,3,5...) */
        .dg-card-sm {
          flex: 0 0 19%;
          height: 330px;
          border-radius: 20px;
          overflow: hidden;
          position: relative;
        }
        .dg-card-big img, .dg-card-sm img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.45s ease;
        }
        .dg-live:hover img { transform: scale(1.04); cursor: pointer; }
        .dg-soon-card { cursor: default; }

        /* Smooth slide transition */
        .dg-label {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 48px 20px 18px;
          background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 100%);
          pointer-events: none;
        }
        .dg-label-name {
          font-family: Inter, system-ui, sans-serif;
          font-size: 1.15rem; font-weight: 800; color: #fff;
          margin: 0 0 6px; letter-spacing: -0.01em;
          text-shadow: 0 2px 6px rgba(0,0,0,0.5);
        }
        .dg-card-sm .dg-label-name { font-size: 0.88rem; }
        .dg-label-region {
          display: inline-flex; align-items: center; gap: 4px;
          background: rgba(255,255,255,0.15); backdrop-filter: blur(6px);
          border: 1px solid rgba(255,255,255,0.25); border-radius: 9999px;
          padding: 3px 9px;
          font-family: Inter, system-ui, sans-serif;
          font-size: 0.68rem; font-weight: 700; color: rgba(255,255,255,0.9);
        }
        .dg-soon-badge {
          position: absolute; top: 14px; right: 14px;
          background: rgba(15,23,42,0.75); backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 9999px; padding: 4px 12px;
          font-family: Inter, system-ui, sans-serif;
          font-size: 0.68rem; font-weight: 700; color: #fde68a;
          letter-spacing: 0.08em; text-transform: uppercase;
        }
        .dg-soon-dim { position: absolute; inset: 0; background: rgba(15,23,42,0.22); pointer-events: none; }

        /* Controls row */
        .dg-controls { display: flex; align-items: center; gap: 18px; margin-top: 28px; }
        .dg-arrow {
          width: 48px; height: 48px; border-radius: 9999px;
          border: 1.5px solid #d1d5db; background: white;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: background 0.18s, border-color 0.18s, box-shadow 0.18s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.07);
          flex-shrink: 0;
        }
        .dg-arrow:hover:not(:disabled) { background: #0c1f32; border-color: #0c1f32; box-shadow: 0 6px 20px rgba(12,31,50,0.18); }
        .dg-arrow:hover:not(:disabled) svg { stroke: white; }
        .dg-arrow:disabled { opacity: 0.35; cursor: default; }
        .dg-counter {
          font-family: Inter, system-ui, sans-serif;
          font-size: 0.9rem; font-weight: 600; color: #64748b;
          letter-spacing: 0.04em;
        }
        .dg-counter strong { color: #0c1f32; }

        @media (max-width: 768px) {
          .dg-card-big { flex: 0 0 60%; height: 300px; }
          .dg-card-sm  { flex: 0 0 22%; height: 230px; }
          .dg-label-name { font-size: 0.88rem; }
          .dg-card-sm .dg-label-name { font-size: 0.72rem; }
          .dg-arrow { width: 40px; height: 40px; }
        }
        @media (max-width: 520px) {
          .dg-card-big { flex: 0 0 72%; height: 220px; }
          .dg-card-sm  { flex: 0 0 28%; height: 170px; }
        }
      `}</style>

      <div className="dg-wrap">
        <h2 className="dg-title">Discover Destinations</h2>

        {destinations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <p style={{ fontFamily: "'Inter',sans-serif", color: '#64748b', fontSize: '1rem' }}>No destinations found for this selection.</p>
          </div>
        ) : (() => {
          const CardLabel = ({ dest }) => (
            <div className="dg-label">
              <p className="dg-label-name">{dest.name}</p>
              <span className="dg-label-region">
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {dest.region}
              </span>
            </div>
          )
          const cardClass = (idx) => idx % 2 === 0 ? 'dg-card-big' : 'dg-card-sm'
          return (
            <>
              <div className="dg-viewport" ref={viewportRef}>
                <div ref={trackRef} className="dg-track" style={{ transform: `translateX(-${offsets[slide] || 0}px)` }}>
                  {destinations.map((dest, i) => (
                    <div
                      key={dest.name}
                      className={`${cardClass(i)} ${dest.live ? 'dg-live' : 'dg-soon-card'}`}
                      onClick={() => dest.live && navigate(dest.path)}
                    >
                      <img src={dest.img} alt={dest.name} />
                      {!dest.live && <div className="dg-soon-dim" />}
                      {!dest.live && <span className="dg-soon-badge">Coming Soon</span>}
                      <CardLabel dest={dest} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="dg-controls">
                <button className="dg-arrow" disabled={slide === 0} onClick={() => goTo(Math.max(0, slide - 1))} aria-label="Previous">
                  <svg width="18" height="18" fill="none" stroke="#0c1f32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <span className="dg-counter"><strong>{pad(slide + 1)}</strong> | {pad(total)}</span>
                <button className="dg-arrow" disabled={slide === total - 1} onClick={() => goTo(Math.min(total - 1, slide + 1))} aria-label="Next">
                  <svg width="18" height="18" fill="none" stroke="#0c1f32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
                </button>
              </div>
            </>
          )
        })()}
      </div>
    </section>
  )
})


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
  'africa':          '/images/damian-patkowski-T-LfvX-7IVg-unsplash.jpg',
  'asia':            '/images/christian-joudrey-9bdt03k4ujw-unsplash.jpg',
  'oceania':         '/images/philip-davis-D36S9FOHl-g-unsplash.jpg',
  'caribbean':       '/images/stlucia.jpg',
  'central-america': '/images/costarica.jpg',
  'europe':          '/images/joss-woodhead-3wFRlwS91yk-unsplash.jpg',
  'middle-east':     '/images/abdulrhman-alkhnaifer-kUANvJwGN4M-unsplash.jpg',
  'north-america':   '/images/sophia-simoes-caxORE4n3ic-unsplash.jpg',
  'south-america':   '/images/lisanto-D-zjBZPoWGk-unsplash.jpg',
}

const FONT = "'Inter', system-ui, sans-serif"

const Tours = () => {
  const navigate = useNavigate()
  const countries = useCountries('active') ?? []
  const regions   = useRegions('active')   ?? []

  const [selectedContSlug, setSelectedContSlug] = useState('')  // e.g. 'africa'
  const [selectedCountryName, setSelectedCountryName] = useState('')

  const contCarouselRef = useRef(null)
  const destGalleryRef  = useRef(null)
  const [contCarouselIdx, setContCarouselIdx] = useState(0)
  const [contVisible, setContVisible] = useState(5)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 480) setContVisible(2)
      else if (window.innerWidth < 768) setContVisible(3)
      else setContVisible(5)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  // Countries dropdown — filtered by selected continent
  const continentCountries = useMemo(() => {
    if (!selectedContSlug) return ALL_DESTINATIONS.map(d => d.name)
    return ALL_DESTINATIONS.filter(d => d.continent === selectedContSlug).map(d => d.name)
  }, [selectedContSlug])

  // Destinations shown in carousel — filtered by continent (and optionally country)
  const [activeDestinations, setActiveDestinations] = useState(ALL_DESTINATIONS)

  const handleExplore = (e) => {
    e.preventDefault()

    // 1. Filter destinations
    let filtered = ALL_DESTINATIONS
    if (selectedContSlug) filtered = filtered.filter(d => d.continent === selectedContSlug)
    if (selectedCountryName) filtered = filtered.filter(d => d.name.toLowerCase() === selectedCountryName.toLowerCase())
    setActiveDestinations(filtered.length ? filtered : ALL_DESTINATIONS)

    // 2. Scroll continent carousel to selected continent
    if (selectedContSlug) {
      const idx = NAVBAR_CONTINENTS.findIndex(c => c.slug === selectedContSlug)
      if (idx !== -1) {
        const newIdx = Math.max(0, Math.min(idx, NAVBAR_CONTINENTS.length - contVisible))
        setContCarouselIdx(newIdx)
      }
    }

    // 3. Jump destinations carousel to selected country
    if (selectedCountryName && destGalleryRef.current) {
      const list = selectedContSlug
        ? ALL_DESTINATIONS.filter(d => d.continent === selectedContSlug)
        : ALL_DESTINATIONS
      const destIdx = list.findIndex(d => d.name.toLowerCase() === selectedCountryName.toLowerCase())
      if (destIdx !== -1) destGalleryRef.current.goToSlide(Math.floor(destIdx / 2))
    }

    // 4. Smooth scroll to continent section
    setTimeout(() => {
      if (contCarouselRef.current) {
        const top = contCarouselRef.current.getBoundingClientRect().top + window.pageYOffset - 88
        window.scrollTo({ top, behavior: 'smooth' })
      }
    }, 60)
  }

  const countriesCount = countries.length
  const regionsCount   = regions.length

  return (
    <>
      {/* HERO */}
      <section style={{ minHeight: '760px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <div className="absolute inset-0">
          <img src="/images/rohit-varma-fMie92h_Hg0-unsplash.jpg" alt="Travel destinations" className="w-full h-full object-cover" style={{ minHeight: '760px' }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.52)' }} />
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
              <form onSubmit={handleExplore}>
                <div className="tours-search-row">
                  <div className="tours-search-field">
                    <label>Continent</label>
                    <select value={selectedContSlug} onChange={e => { setSelectedContSlug(e.target.value); setSelectedCountryName('') }}>
                      <option value="">All Continents</option>
                      {NAVBAR_CONTINENTS.map(c => <option key={c.slug} value={c.slug}>{c.label}</option>)}
                    </select>
                  </div>
                  <div className="tours-search-field">
                    <label>Country</label>
                    <select value={selectedCountryName} onChange={e => setSelectedCountryName(e.target.value)}>
                      <option value="">All Countries</option>
                      {continentCountries.map(name => <option key={name} value={name}>{name}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="tours-search-btn">Explore</button>
                </div>
              </form>
              <div className="tours-search-summary">
                <div className="tours-search-stat"><strong translate="no">10,000+</strong><span>Destinations</span></div>
                <div className="tours-search-stat"><strong translate="no">195+</strong><span>Countries</span></div>
                <div className="tours-search-stat"><strong translate="no">7</strong><span>Continents</span></div>
                <div className="tours-search-stat"><strong translate="no">25+</strong><span>Destination Types</span></div>
                <div className="tours-search-stat tailor-made-stat"><strong>Tailor Made</strong><span>Just for You</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE BY CONTINENT */}
      <section ref={contCarouselRef} style={{ padding: '36px 0 0', background: '#fff' }}>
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

      {/* DISCOVER DESTINATIONS — screenshot-style gallery slider */}
      <DestinationsGallery ref={destGalleryRef} sectionRef={null} navigate={navigate} destinations={activeDestinations} />
    </>
  )
}

export default Tours
