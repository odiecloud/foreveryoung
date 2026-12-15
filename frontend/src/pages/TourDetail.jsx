import bookingCategories from '../data/bookingCategories.json'
import React, { useContext, useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTourById, useTourReviews } from '../hooks/useApi'
import { AuthContext } from '../context/AuthContext'
import { useSubscribe } from '../context/SubscribeContext'
import LoadingSpinner from '../components/LoadingSpinner'
import { HiLocationMarker, HiClock, HiUsers, HiStar, HiCalendar, HiCheckCircle, HiXCircle, HiShieldCheck, HiTag, HiGlobe, HiExclamationCircle, HiTruck, HiCake, HiTicket, HiSparkles, HiInformationCircle, HiChartBar, HiPhone, HiShare, HiCurrencyDollar } from 'react-icons/hi'

const FONT = "'Inter', system-ui, -apple-system, sans-serif"

const getImageSrc = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== 'string') return null
  const s = imageUrl.trim()
  if (s.startsWith('data:') || s.startsWith('http://') || s.startsWith('https://')) return s
  if (s.length > 100) {
    const clean = s.replace(/^data:[^,]+,/, '')
    if (/^[A-Za-z0-9+/=\r\n]+$/.test(clean)) {
      return s.startsWith('data:') ? s : `data:image/jpeg;base64,${clean}`
    }
  }
  if (s.startsWith('/')) return s
  if (/\.(jpe?g|png|gif|webp|svg|avif)$/i.test(s)) return `/images/${s}`
  return null
}

const parseList = (text) => {
  if (!text) return []
  // Try newline first, else split by '. ' or ', '
  const byNewline = text.split('\n').map(s => s.trim()).filter(Boolean)
  if (byNewline.length > 1) return byNewline
  // Try period-separated (sentence per item)
  const byPeriod = text.split(/\.\s+/).map(s => s.trim().replace(/\.$/, '')).filter(Boolean)
  if (byPeriod.length > 1) return byPeriod
  // Try comma-separated
  const byComma = text.split(',').map(s => s.trim()).filter(Boolean)
  if (byComma.length > 1) return byComma
  return [text.trim()]
}

const parseItinerary = (text, itineraryDaysJson) => {
  // Prefer structured JSON days if available
  if (itineraryDaysJson) {
    try {
      const days = JSON.parse(itineraryDaysJson)
      if (Array.isArray(days) && days.length > 0) {
        return days.map(d => ({
          title: `Day ${d.day_number}${d.day_title ? ': ' + d.day_title : ''}`,
          lines: d.day_description ? [d.day_description] : []
        }))
      }
    } catch { /* fall through to plain text */ }
  }
  if (!text) return []
  // Split on "Day N" boundaries whether separated by newlines or inline
  const normalized = text.replace(/\.\s+(Day\s+\d+[:\s])/gi, '\n$1')
  const lines = normalized.split('\n')
  const days = []
  let current = null
  lines.forEach(line => {
    if (/^day\s*\d/i.test(line.trim())) {
      if (current) days.push(current)
      const titleMatch = line.trim().match(/^(Day\s*\d+[:\s–-]*[^.]*?)[\s–-]+(.+)$/i)
      if (titleMatch) {
        current = { title: titleMatch[1].replace(/[–:\s]+$/, '').trim(), lines: [titleMatch[2].trim()] }
      } else {
        current = { title: line.trim(), lines: [] }
      }
    } else if (current && line.trim()) {
      current.lines.push(line.trim())
    }
  })
  if (current) days.push(current)
  return days
}

const DayCard = ({ day, index }) => (
  <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: index >= 0 ? '1px solid #f1f5f9' : 'none' }}>
    <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0369a1', fontFamily: FONT, margin: '0 0 8px' }}>{day.title}</h4>
    <div>
      {day.lines.map((line, i) => (
        <p key={i} style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT, lineHeight: 1.75, margin: i < day.lines.length - 1 ? '0 0 6px' : 0 }}>{line}</p>
      ))}
    </div>
  </div>
)

const TourDetail = ({ onBookNow: onBookNowProp, onContact: onContactProp, onBrowseTours: onBrowseToursProp } = {}) => {
  const { tourId } = useParams()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const { subscription, openPopup } = useSubscribe()
  const hasAccess = !!user || !!subscription
  const [activeImg, setActiveImg] = useState(0)
  const [copied, setCopied] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900)
  const [stickyBarVisible, setStickyBarVisible] = useState(true)
  const thumbRef = useRef(null)
  const footerRef = useRef(null)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 900)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Hide sticky bar when footer or inline booking card is visible
  useEffect(() => {
    if (!isMobile) return
    const observer = new IntersectionObserver(
      ([entry]) => setStickyBarVisible(!entry.isIntersecting),
      { threshold: 0.01 }
    )
    const footer = document.querySelector('footer')
    if (footer) observer.observe(footer)
    if (footerRef.current) observer.observe(footerRef.current)
    return () => observer.disconnect()
  }, [isMobile])

  useEffect(() => {
    if (!thumbRef.current) return
    const active = thumbRef.current.children[activeImg]
    if (!active) return
    const strip = thumbRef.current
    const scrollLeft = active.offsetLeft - strip.offsetWidth / 2 + active.offsetWidth / 2
    strip.scrollTo({ left: scrollLeft, behavior: 'smooth' })
  }, [activeImg])

  const isValidId = typeof tourId === 'string' && tourId.length >= 10 && /^[a-zA-Z0-9_-]+$/.test(tourId)
  const tour = useTourById(isValidId ? tourId : null)
  const reviews = useTourReviews(isValidId ? tourId : null, 'approved')

  const difficultyConfig = {
    easy:        { color: '#16a34a', bg: '#dcfce7', label: 'Easy' },
    moderate:    { color: '#d97706', bg: '#fef3c7', label: 'Moderate' },
    challenging: { color: '#dc2626', bg: '#fee2e2', label: 'Challenging' },
    extreme:     { color: '#7c3aed', bg: '#f5f3ff', label: 'Extreme' },
  }

  // Subscription gate — must be logged in OR subscribed to view tour details
  // TEMPORARILY DISABLED: Removed restriction to view tour details
  /* if (!hasAccess) return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', paddingTop: '120px' }}>
      <div style={{ maxWidth: '480px', width: '100%', textAlign: 'center' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', boxShadow: '0 8px 28px rgba(14,165,233,0.35)' }}>
          <HiShieldCheck size={38} style={{ color: 'white' }} />
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, marginBottom: '12px', lineHeight: 1.2 }}>Members Only</h2>
        <p style={{ fontSize: '1rem', color: '#587089', fontFamily: FONT, lineHeight: 1.7, marginBottom: '28px' }}>
          You need to subscribe or sign in to view full tour details, pricing, and itineraries.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => openPopup()}
            style={{ padding: '13px 32px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', border: 'none', borderRadius: '9999px', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer', fontFamily: FONT, boxShadow: '0 4px 16px rgba(14,165,233,0.35)' }}
          >Subscribe — It's Free</button>
          <button
            onClick={() => navigate('/login', { state: { from: `/tour/${tourId}` } })}
            style={{ padding: '13px 32px', background: 'white', color: '#0369a1', border: '2px solid #bae6fd', borderRadius: '9999px', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', fontFamily: FONT }}
          >Sign In</button>
        </div>
        <button
          onClick={() => navigate('/tours/all')}
          style={{ marginTop: '20px', background: 'none', border: 'none', color: '#94a3b8', fontFamily: FONT, fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}
        >← Back to all tours</button>
      </div>
    </div>
  ) */

  if (!isValidId) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', paddingTop: '120px' }}>
      <div style={{ textAlign: 'center', maxWidth: '400px', padding: '24px' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <HiExclamationCircle size={32} style={{ color: '#dc2626' }} />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>Tour Not Found</h2>
        <p style={{ color: '#587089', marginBottom: '24px', fontFamily: FONT }}>This tour may have been removed or the link is incorrect.</p>
        <button onClick={() => onBrowseToursProp ? onBrowseToursProp() : navigate('/tours/all')} style={{ padding: '12px 28px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '9999px', fontWeight: 700, cursor: 'pointer', fontFamily: FONT, fontSize: '0.95rem' }}>Browse All Tours</button>
      </div>
    </div>
  )
  if (tour === undefined) return <LoadingSpinner size="sm" text="Loading tour details..." fullHeight={true} />

  if (!tour) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', paddingTop: '120px' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px', padding: '24px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <HiExclamationCircle size={32} style={{ color: '#dc2626' }} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>Tour Not Found</h2>
          <p style={{ color: '#587089', marginBottom: '24px', fontFamily: FONT }}>This tour may have been removed or the link is incorrect.</p>
          <button onClick={() => onBrowseToursProp ? onBrowseToursProp() : navigate('/tours/all')} style={{ padding: '12px 28px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '9999px', fontWeight: 700, cursor: 'pointer', fontFamily: FONT, fontSize: '0.95rem' }}>
            Browse All Tours
          </button>
        </div>
      </div>
    )
  }

  const diff = difficultyConfig[tour.difficultyLevel] || difficultyConfig.moderate
  const avgRating = tour.averageRating || 0
  const reviewCount = tour.reviewCount || 0
  const itineraryDays = parseItinerary(tour.itinerary, tour.itineraryDaysJson)
  const resolveTourImage = (value) => {
    if (!value) return null
    if (typeof value === 'string') return getImageSrc(value)
    if (Array.isArray(value)) return value.map(item => resolveTourImage(item)).find(Boolean) || null
    if (typeof value === 'object') {
      return resolveTourImage(value.url || value.src || value.image || value.imageUrl || value.path) || null
    }
    return null
  }
  const imgSrc = resolveTourImage(tour.imageUrl) || resolveTourImage(tour.coverimagae) || resolveTourImage(tour.coverImage) || resolveTourImage(tour.heroImage)
  const galleryImages = (() => {
    const rawSources = [tour.gallery, tour.tourImagesJson, tour.images, tour.galleryImages, tour.heroGallery, tour.image]
    const items = []
    for (const raw of rawSources) {
      if (!raw) continue
      try {
        const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw
        const arr = Array.isArray(parsed) ? parsed : []
        for (const entry of arr) {
          const src = resolveTourImage(entry)
          if (src) items.push(src)
        }
      } catch {
        if (typeof raw === 'string') {
          const arr = raw.split(',').map(s => s.trim()).filter(Boolean)
          for (const item of arr) {
            const src = resolveTourImage(item)
            if (src) items.push(src)
          }
        }
      }
    }
    return items.filter((src, idx, arr) => src && arr.indexOf(src) === idx)
  })()
  const images = [...(imgSrc ? [imgSrc] : []), ...galleryImages]
  const price = tour.price ?? tour.basePrice
  const bookingCategory = bookingCategories.find(item => item.catalogCategory === tour.category)?.slug || 'design-a-tour'
  const handleBookNow = onBookNowProp
    ? () => onBookNowProp(tourId)
    : () => navigate(`/book-travel/${bookingCategory}?tour=${encodeURIComponent(tour.name || '')}`)
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: tour.name, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }
  const highlights = [
    tour.durationDays && { icon: HiClock, label: `${tour.durationDays} Days`, sub: 'Duration' },
    (tour.minParticipants || tour.maxParticipants) && { icon: HiUsers, label: `Max ${tour.maxParticipants || tour.minParticipants}`, sub: 'Group Size' },
    tour.meals && { icon: HiCake, label: 'Meals Included', sub: tour.meals.split(/[,.\n]/)[0].trim() },
    tour.transport && { icon: HiTruck, label: 'Transport', sub: tour.transport.split(/[,.\n]/)[0].trim() },
    tour.difficultyLevel && { icon: HiChartBar, label: diff.label, sub: 'Difficulty' },
  ].filter(Boolean).slice(0, 4)

  const BookingCard = () => (
    <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
        {[...Array(5)].map((_, i) => <HiStar key={i} size={16} style={{ color: i < Math.round(avgRating) ? '#f59e0b' : '#e2e8f0' }} />)}
        <span style={{ fontWeight: 800, color: '#0c1f32', fontFamily: FONT, fontSize: '0.9rem' }}>{avgRating > 0 ? avgRating.toFixed(1) : '—'}</span>
        <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontFamily: FONT }}>· {reviewCount} review{reviewCount !== 1 ? 's' : ''}</span>
      </div>
      {tour.depositPercent && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '10px 12px', background: '#f0f9ff', borderRadius: '8px', marginBottom: '12px', fontSize: '0.82rem', color: '#0369a1', fontFamily: FONT, fontWeight: 600 }}>
          <HiInformationCircle size={15} />{tour.depositPercent}% deposit to secure booking
        </div>
      )}
      {tour.paymentPlan && (
        <div style={{ marginBottom: '14px' }}>
          <p style={{ fontSize: '0.72rem', color: '#94a3b8', fontFamily: FONT, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '3px' }}>Payment Plan</p>
          <p style={{ fontSize: '0.85rem', color: '#0c1f32', fontFamily: FONT, fontWeight: 700, margin: 0 }}>{tour.paymentPlan.replace(/_/g, ' ')}</p>
        </div>
      )}
      {tour.discounts && (
        <div style={{ padding: '10px 12px', background: '#f0fdf4', borderRadius: '8px', marginBottom: '16px', fontSize: '0.82rem', color: '#16a34a', fontFamily: FONT, fontWeight: 600, border: '1px solid #bbf7d0' }}>
          🎉 {tour.discounts}
        </div>
      )}
      <button onClick={handleBookNow} style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 800, cursor: 'pointer', fontSize: '1rem', fontFamily: FONT, boxShadow: '0 4px 16px rgba(14,165,233,0.35)', marginBottom: '10px' }}>
        Request Booking
      </button>
      <button onClick={() => onContactProp ? onContactProp() : navigate('/contact')} style={{ width: '100%', padding: '12px', background: 'transparent', color: '#0369a1', border: '2px solid #bae6fd', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem', fontFamily: FONT }}>
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
          <HiPhone size={15} /> Contact Us
        </span>
      </button>
    </div>
  )

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', paddingBottom: isMobile ? '80px' : '0' }}>

      {/* PAGE HEADER */}
      <div style={{ position: 'relative', background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 100%)', minHeight: isMobile ? '320px' : '420px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden' }}>
        {/* Hero background image */}
        {images.length > 0 && (
          <img src={images[0]} alt={tour.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }} onError={e => { e.currentTarget.style.display = 'none' }} />
        )}
        {/* Dark gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.15) 100%)', zIndex: 1 }} />
        {/* Top bar — Back & Share pinned to top */}
        <div style={{ position: 'absolute', top: 0, right: 0, zIndex: 3, padding: isMobile ? '14px 16px' : '20px 40px' }}>
          <button onClick={handleShare} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: 'white', padding: '7px 14px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', fontFamily: FONT }}>
            <HiShare size={15} /> {copied ? 'Copied!' : 'Share'}
          </button>
        </div>
        {/* Bottom content — title & meta */}
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '1160px', margin: '0 auto', width: '100%', padding: isMobile ? '20px 16px 28px' : '32px 40px 36px' }}>
          {tour.category && (
            <span style={{ display: 'inline-block', padding: '3px 12px', borderRadius: '9999px', background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)', fontSize: '0.72rem', fontWeight: 700, fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '10px' }}>
              {tour.category.replace(/_/g, ' ')}
            </span>
          )}
          <h1 style={{ fontSize: 'clamp(1.3rem, 4vw, 2.4rem)', fontWeight: 900, color: 'white', fontFamily: FONT, marginBottom: '12px', lineHeight: 1.15 }}>{tour.name}</h1>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            {tour.destination && <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem', fontFamily: FONT }}><HiLocationMarker size={14} style={{ color: '#7dd3fc' }} />{tour.destination}</span>}
            {tour.destination && tour.durationDays && <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>}
            {tour.durationDays && <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem', fontFamily: FONT }}><HiClock size={14} style={{ color: '#7dd3fc' }} />{tour.durationDays} days</span>}
            {(tour.minParticipants || tour.maxParticipants) && <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>}
            {(tour.minParticipants || tour.maxParticipants) && <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem', fontFamily: FONT }}><HiUsers size={14} style={{ color: '#7dd3fc' }} />Max {tour.maxParticipants || tour.minParticipants}</span>}
            {tour.tourType && <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>}
            {tour.tourType && <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem', fontFamily: FONT }}><HiTag size={14} style={{ color: '#7dd3fc' }} />{tour.tourType.charAt(0).toUpperCase() + tour.tourType.slice(1)}</span>}
            {tour.destinationCountry && <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>}
            {tour.destinationCountry && <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem', fontFamily: FONT }}><HiGlobe size={14} style={{ color: '#7dd3fc' }} />{tour.destinationCountry}</span>}
            {tour.difficultyLevel && <span style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '3px 10px', borderRadius: '9999px', background: diff.bg, color: diff.color, fontSize: '0.78rem', fontWeight: 700, fontFamily: FONT }}><HiChartBar size={13} />{diff.label}</span>}
          </div>
        </div>
        </div>

      {/* MAIN CONTENT */}
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: isMobile ? '16px' : '32px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 360px', gap: isMobile ? '16px' : '32px', alignItems: 'start' }}>

          {/* ── LEFT COLUMN ── */}
          <div>

            {/* IMAGE GALLERY — mobile only (shows at top on mobile) */}
            {isMobile && (
              <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <div style={{ width: '100%', height: '220px', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', overflow: 'hidden' }}>
                  {images.length > 0 ? (
                    <img src={images[activeImg]} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { e.currentTarget.style.display = 'none' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <HiGlobe size={48} style={{ color: 'rgba(255,255,255,0.4)' }} />
                    </div>
                  )}
                </div>
                {images.length > 0 && (
                  <div ref={thumbRef} style={{ display: 'flex', gap: '8px', padding: '10px 12px', background: '#f8fafc', overflowX: 'auto', scrollBehavior: 'smooth' }}>
                    {images.map((src, i) => (
                      <button key={i} onClick={() => setActiveImg(i)} style={{ width: '56px', height: '42px', borderRadius: '6px', overflow: 'hidden', border: i === activeImg ? '2px solid #0ea5e9' : '2px solid transparent', padding: 0, cursor: 'pointer', flexShrink: 0, background: '#e2e8f0' }}>
                        <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </button>
                    ))}
                    {images.length === 1 && [1, 2].map(n => (
                      <div key={n} style={{ width: '56px', height: '42px', borderRadius: '6px', background: '#e2e8f0', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <HiGlobe size={16} style={{ color: '#94a3b8' }} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ABOUT THIS TOUR */}
            {tour.description && (
              <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '24px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '12px', paddingBottom: '10px', borderBottom: '2px solid #f1f5f9' }}>About This Tour</h2>
                <p style={{ color: '#374151', lineHeight: 1.8, fontSize: '0.95rem', fontFamily: FONT, margin: 0 }}>{tour.description}</p>
              </div>
            )}

            {/* DAY BY DAY ITINERARY */}
            {itineraryDays.length > 0 && (
              <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '24px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '16px', paddingBottom: '10px', borderBottom: '2px solid #f1f5f9' }}>Day by Day Itinerary</h2>
                {itineraryDays.map((day, i) => <DayCard key={i} day={day} index={i} />)}
              </div>
            )}
            {tour.itinerary && itineraryDays.length === 0 && (
              <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '24px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '12px', paddingBottom: '10px', borderBottom: '2px solid #f1f5f9' }}>Itinerary</h2>
                <p style={{ fontSize: '0.9rem', color: '#374151', fontFamily: FONT, lineHeight: 1.75, whiteSpace: 'pre-line', margin: 0 }}>{tour.itinerary}</p>
              </div>
            )}

            {/* INCLUDED & EXCLUDED */}
            {(tour.inclusions || tour.exclusions) && (
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                {tour.inclusions && (
                  <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '14px', paddingBottom: '10px', borderBottom: '2px solid #dcfce7' }}>
                      Included
                    </h2>
                    {parseList(tour.inclusions).map((item, i) => (
                      <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '10px' }}>
                        <span style={{ fontSize: '1.2rem', color: '#16a34a', flexShrink: 0, marginTop: '-2px' }}>•</span>
                        <span style={{ fontSize: '0.85rem', color: '#374151', fontFamily: FONT, lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
                {tour.exclusions && (
                  <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '14px', paddingBottom: '10px', borderBottom: '2px solid #fee2e2' }}>
                      Excluded
                    </h2>
                    {parseList(tour.exclusions).map((item, i) => (
                      <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '10px' }}>
                        <span style={{ fontSize: '1.2rem', color: '#dc2626', flexShrink: 0, marginTop: '-2px' }}>•</span>
                        <span style={{ fontSize: '0.85rem', color: '#374151', fontFamily: FONT, lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* BOOKING CARD — mobile only (shows at bottom of content on mobile) */}
            {isMobile && (
              <div ref={footerRef}>
                <BookingCard />
              </div>
            )}
          </div>

          {/* ── RIGHT COLUMN — desktop only ── */}
          {!isMobile && (
            <div style={{ position: 'sticky', top: '100px' }}>
              {/* AVAILABLE DATES */}
              {tour.availableDates && (
                <div style={{ background: '#f0f9ff', borderRadius: '14px', border: '1px solid #bae6fd', padding: '20px 24px', marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <HiCalendar size={18} style={{ color: '#0ea5e9' }} /> Available Dates
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT, lineHeight: 1.7, margin: 0 }}>{tour.availableDates}</p>
                </div>
              )}
              {/* IMAGE GALLERY */}
              <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <div style={{ width: '100%', height: '240px', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', overflow: 'hidden' }}>
                  {images.length > 0 ? (
                    <img src={images[activeImg]} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { e.currentTarget.style.display = 'none' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <HiGlobe size={48} style={{ color: 'rgba(255,255,255,0.4)' }} />
                    </div>
                  )}
                </div>
                {images.length > 0 && (
                  <div ref={thumbRef} style={{ display: 'flex', gap: '8px', padding: '10px 12px', background: '#f8fafc', borderTop: '1px solid #e2e8f0', overflowX: 'auto', scrollBehavior: 'smooth' }}>
                    {images.map((src, i) => (
                      <button key={i} onClick={() => setActiveImg(i)} style={{ width: '64px', height: '48px', borderRadius: '7px', overflow: 'hidden', border: i === activeImg ? '2px solid #0ea5e9' : '2px solid transparent', padding: 0, cursor: 'pointer', flexShrink: 0, background: '#e2e8f0' }}>
                        <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </button>
                    ))}
                    {images.length === 1 && [1, 2].map(n => (
                      <div key={n} style={{ width: '64px', height: '48px', borderRadius: '7px', background: '#e2e8f0', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <HiGlobe size={18} style={{ color: '#94a3b8' }} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <BookingCard />
            </div>
          )}

        </div>
      </div>

      {/* INCLUSIONS DETAIL — full width */}
      {(tour.transport || tour.meals || tour.permits || tour.experiences || tour.flights || tour.insurance) && (
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: isMobile ? '16px' : '24px', marginBottom: '16px' }}>
          <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '16px', paddingBottom: '10px', borderBottom: '2px solid #f1f5f9' }}>Inclusions Detail</h2>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
              {tour.transport && (
                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div style={{ width: '120px', height: '120px', minWidth: '120px', backgroundImage: 'url(/images/transport.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '8px' }} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, margin: '0 0 8px' }}>Top Quality Motorcoach Transportation</h3>
                    <p style={{ fontSize: '0.85rem', color: '#374151', fontFamily: FONT, margin: 0, lineHeight: 1.6 }}>Comfortable and reliable transportation throughout your journey with video and restroom equipped.</p>
                  </div>
                </div>
              )}
              {tour.meals && (
                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div style={{ width: '120px', height: '120px', minWidth: '120px', backgroundImage: 'url(/images/meals.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '8px' }} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, margin: '0 0 8px' }}>Most of Your Meals Included</h3>
                    <p style={{ fontSize: '0.85rem', color: '#374151', fontFamily: FONT, margin: 0, lineHeight: 1.6 }}>All breakfasts (except on departure day) and most dinners at quality local restaurants.</p>
                  </div>
                </div>
              )}
              {tour.permits && (
                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div style={{ width: '120px', height: '120px', minWidth: '120px', backgroundImage: 'url(/images/visa.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '8px' }} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, margin: '0 0 8px' }}>Permits & Documentation</h3>
                    <p style={{ fontSize: '0.85rem', color: '#374151', fontFamily: FONT, margin: 0, lineHeight: 1.6 }}>We handle all necessary visas, permits, and travel documentation so you can focus on enjoying your journey worry-free.</p>
                  </div>
                </div>
              )}
              {tour.experiences && (
                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div style={{ width: '120px', height: '120px', minWidth: '120px', backgroundImage: 'url(/images/experiences.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '8px' }} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, margin: '0 0 8px' }}>Curated Experiences</h3>
                    <p style={{ fontSize: '0.85rem', color: '#374151', fontFamily: FONT, margin: 0, lineHeight: 1.6 }}>From guided cultural tours to adventure activities, every experience is hand-picked to create lasting memories and deeper connections with each destination.</p>
                  </div>
                </div>
              )}
              {tour.flights && (
                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div style={{ width: '120px', height: '120px', minWidth: '120px', backgroundImage: 'url(/images/airplane.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '8px' }} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, margin: '0 0 8px' }}>Flights</h3>
                    <p style={{ fontSize: '0.85rem', color: '#374151', fontFamily: FONT, margin: 0, lineHeight: 1.6 }}>International and domestic flights are not included in the tour price. We recommend booking flights separately to ensure the best rates and schedules for your travel.</p>
                  </div>
                </div>
              )}
              {tour.insurance && (
                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div style={{ width: '120px', height: '120px', minWidth: '120px', backgroundImage: 'url(/images/insurance.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '8px' }} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, margin: '0 0 8px' }}>Insurance</h3>
                    <p style={{ fontSize: '0.85rem', color: '#374151', fontFamily: FONT, margin: 0, lineHeight: 1.6 }}>Comprehensive travel insurance is available to protect against unexpected events. We strongly recommend adding coverage for medical emergencies, trip cancellations, and travel delays.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: isMobile ? '0 16px 24px' : '0 24px 48px' }}>
        <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', padding: isMobile ? '20px' : '32px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>

          {/* Header row */}
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, margin: '0 0 4px' }}>Traveller Reviews</h2>
            {avgRating > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {[...Array(5)].map((_, i) => <HiStar key={i} size={16} style={{ color: i < Math.round(avgRating) ? '#f59e0b' : '#e2e8f0' }} />)}
                <span style={{ fontWeight: 800, color: '#0c1f32', fontFamily: FONT, fontSize: '0.95rem' }}>{avgRating.toFixed(1)}</span>
                <span style={{ fontSize: '0.82rem', color: '#94a3b8', fontFamily: FONT }}>({reviewCount} review{reviewCount !== 1 ? 's' : ''})</span>
              </div>
            )}
          </div>

          {/* Review cards */}
          {reviews.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 0', color: '#94a3b8', fontFamily: FONT }}>
              <HiStar size={40} style={{ color: '#e2e8f0', marginBottom: '10px', display: 'block', margin: '0 auto 10px' }} />
              <p style={{ fontWeight: 600, margin: '0 0 4px' }}>No reviews yet</p>
              <p style={{ fontSize: '0.85rem', margin: 0 }}>Be the first to share your experience!</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
              {reviews.map((r) => (
                <div key={r._id} style={{ background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '1rem', fontFamily: FONT, flexShrink: 0 }}>
                        {r.customerName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, margin: 0 }}>{r.customerName}</p>
                        {r.travelDate && <p style={{ fontSize: '0.72rem', color: '#94a3b8', fontFamily: FONT, margin: 0 }}>{new Date(r.travelDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '2px', flexShrink: 0 }}>
                      {[...Array(5)].map((_, i) => <HiStar key={i} size={13} style={{ color: i < r.rating ? '#f59e0b' : '#e2e8f0' }} />)}
                    </div>
                  </div>
                  {r.reviewTitle && <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, margin: '0 0 6px' }}>{r.reviewTitle}</p>}
                  <p style={{ fontSize: '0.85rem', color: '#374151', fontFamily: FONT, lineHeight: 1.65, margin: 0 }}>{r.reviewText}</p>
                  {r.verifiedBooking && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '10px', fontSize: '0.72rem', color: '#16a34a', fontWeight: 600, fontFamily: FONT }}>
                      <HiCheckCircle size={13} /> Verified Booking
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* STICKY MOBILE BOTTOM BAR */}
      {isMobile && stickyBarVisible && (
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', borderTop: '1px solid #e2e8f0', padding: '12px 16px', display: 'flex', gap: '10px', alignItems: 'center', zIndex: 50, boxShadow: '0 -4px 16px rgba(0,0,0,0.1)' }}>
          <button onClick={handleBookNow} style={{ flex: 1, padding: '14px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '9px', fontWeight: 800, cursor: 'pointer', fontSize: '0.95rem', fontFamily: FONT }}>
            Request Booking
          </button>
          <button onClick={() => onContactProp ? onContactProp() : navigate('/contact')} style={{ flex: 1, padding: '14px', background: 'transparent', color: '#0369a1', border: '2px solid #bae6fd', borderRadius: '9px', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem', fontFamily: FONT }}>
            Contact
          </button>
        </div>
      )}

    </div>
  )
}

export default TourDetail
