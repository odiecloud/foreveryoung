import React from 'react'
import { Clock, Users, Globe, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useRequireSubscription } from '../hooks/useRequireSubscription'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const detectBase64Mime = (b64) => {
  try {
    const head = atob(b64.slice(0, 24)) // 24 chars = 18 bytes, multiple of 4
    if (head.charCodeAt(0) === 0x89 && head.charCodeAt(1) === 0x50) return 'image/png' // \x89P
    if (head.startsWith('GIF8')) return 'image/gif'
    if (head.charCodeAt(0) === 0xFF && head.charCodeAt(1) === 0xD8) return 'image/jpeg'
  } catch { /* ignore */ }
  return 'image/jpeg'
}

const getImageSrc = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== 'string') return null
  const s = imageUrl.trim()
  if (s.startsWith('data:')) return s
  if (s.startsWith('http://') || s.startsWith('https://')) return s
  if (s.startsWith('/')) return s
  if (s.length > 100) {
    const clean = s.replace(/^data:[^,]+,/, '')
    const mime = detectBase64Mime(clean)
    return `data:${mime};base64,${clean}`
  }
  if (/\.(jpe?g|png|gif|webp|svg|avif)$/i.test(s)) return `/images/${s}`
  return null
}

const resolveTourImage = (tour) => {
  // Try imageUrl first, then coverimagae (typo in schema), then first tourImagesJson entry
  const src = getImageSrc(tour.imageUrl) || getImageSrc(tour.coverimagae)
  if (src) return src
  try {
    const imgs = JSON.parse(tour.tourImagesJson || '[]')
    if (Array.isArray(imgs) && imgs.length > 0) {
      return getImageSrc(imgs[0]?.url || imgs[0]) || null
    }
  } catch { /* ignore */ }
  return null
}

const TourCard = ({ tour, onViewDetails, skipSubscription = false }) => {
  const navigate = useNavigate()
  const { requireSubscription } = useRequireSubscription()

  const handleViewDetails = () => {
    const openDetails = () => {
      if (onViewDetails) onViewDetails(tour)
      else navigate(`/tour/${tour._id}`)
    }

    if (skipSubscription) {
      openDetails()
      return
    }

    if (onViewDetails) {
      requireSubscription(() => onViewDetails(tour))
    } else {
      requireSubscription(() => navigate(`/tour/${tour._id}`))
    }
  }

  const imgSrc = resolveTourImage(tour)

  return (
    <div
      style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease', cursor: 'pointer' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 44px rgba(14,165,233,0.16)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}
      onClick={handleViewDetails}
    >
      {/* Image */}
      <div style={{ height: '185px', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)', position: 'relative', overflow: 'hidden' }}>
        {imgSrc && (
          <img
            src={imgSrc}
            alt={tour.name || tour.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => e.currentTarget.style.display = 'none'}
          />
        )}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.35) 0%,transparent 60%)' }} />
        {tour.category && (
          <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '3px 10px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)' }}>
            <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{tour.category.replace(/_/g, ' ')}</span>
          </div>
        )}
        {tour.featured && (
          <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(245,158,11,0.95)', padding: '3px 10px', borderRadius: '9999px' }}>
            <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700 }}>&#9733; Featured</span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div style={{ padding: '20px 22px 22px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', lineHeight: 1.35, fontFamily: FONT }}>
          {tour.name || tour.title}
        </h3>
        {tour.description && (
          <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.58, marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: FONT }}>
            {tour.description}
          </p>
        )}
        <div style={{ display: 'flex', gap: '14px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {tour.durationDays && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: FONT }}>
              <Clock size={12} style={{ color: '#0ea5e9' }} />{tour.durationDays} days
            </span>
          )}
          {tour.maxParticipants && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: FONT }}>
              <Users size={12} style={{ color: '#0ea5e9' }} />Max {tour.maxParticipants}
            </span>
          )}
          {(tour.destinationCountry || tour.region) && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: FONT }}>
              <Globe size={12} style={{ color: '#0ea5e9' }} />{tour.destinationCountry || tour.region}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <button
            onClick={e => { e.stopPropagation(); handleViewDetails() }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', fontFamily: FONT }}
          >
            View <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default TourCard
