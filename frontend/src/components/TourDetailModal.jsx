import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  X, MapPin, Clock, Users, CheckCircle, AlertCircle,
  Star, Calendar, Tag, Globe, DollarSign, Info, Shield, ExternalLink
} from 'lucide-react'

const detectBase64Mime = (b64) => {
  try {
    const head = atob(b64.slice(0, 16))
    if (head.startsWith('\x89PNG')) return 'image/png'
    if (head.startsWith('GIF8')) return 'image/gif'
    if (head.charCodeAt(0) === 0xFF && head.charCodeAt(1) === 0xD8) return 'image/jpeg'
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
    const mime = detectBase64Mime(clean)
    return `data:${mime};base64,${clean}`
  }
  return null
}

const FONT_DEFAULT = "'Inter', system-ui, sans-serif"

const InfoRow = ({ icon: Icon, label, value, color = '#0ea5e9', FONT }) => {
  if (!value) return null
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
      <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#f0f9ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={16} style={{ color }} />
      </div>
      <div>
        <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' }}>{label}</p>
        <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#0c1f32', fontFamily: FONT }}>{value}</p>
      </div>
    </div>
  )
}

const TourDetailModal = ({ tour, onClose, onBookNow, FONT = FONT_DEFAULT }) => {
  const navigate = useNavigate()
  if (!tour) return null

  const avgRating = tour.averageRating || tour.rating || 0
  const reviewCount = tour.reviewCount || 0

  const difficultyConfig = {
    easy:        { color: '#16a34a', bg: '#dcfce7', label: 'Easy' },
    moderate:    { color: '#d97706', bg: '#fef3c7', label: 'Moderate' },
    challenging: { color: '#dc2626', bg: '#fee2e2', label: 'Challenging' },
    extreme:     { color: '#7c3aed', bg: '#f5f3ff', label: 'Extreme' },
  }
  const diff = difficultyConfig[tour.difficultyLevel] || difficultyConfig.moderate

  const categoryLabel = tour.category
    ? tour.category.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
    : null

  const tourTypeLabel = tour.tourType
    ? tour.tourType.charAt(0).toUpperCase() + tour.tourType.slice(1)
    : null

  const createdDate = tour.createdAt
    ? new Date(tour.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : null

  const startDateLabel = tour.startDate
    ? new Date(tour.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : null

  const updatedDate = tour.updatedAt
    ? new Date(tour.updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : null

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '16px', paddingTop: '80px', overflowY: 'auto' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div style={{ background: 'white', borderRadius: '20px', maxWidth: '760px', width: '100%', maxHeight: '92vh', overflowY: 'auto', boxShadow: '0 32px 80px rgba(0,0,0,0.35)', position: 'relative' }}>

        {/* HERO IMAGE */}
        <div style={{ position: 'relative', height: '260px', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', borderRadius: '20px 20px 0 0', overflow: 'hidden', flexShrink: 0 }}>
          {getImageSrc(tour.imageUrl) && (
            <img
              src={getImageSrc(tour.imageUrl)}
              alt={tour.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={e => { e.currentTarget.style.display = 'none' }}
            />
          )}
          {/* Gradient overlay */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />

          {/* Close button */}
          <button
            onClick={onClose}
            style={{ position: 'absolute', top: '14px', right: '14px', width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.65)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.4)'}
          >
            <X size={18} />
          </button>

          {/* Category badge */}
          {categoryLabel && (
            <div style={{ position: 'absolute', top: '14px', left: '14px', padding: '5px 12px', borderRadius: '9999px', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', fontSize: '0.75rem', fontWeight: 700, fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {categoryLabel}
            </div>
          )}

          {/* Title at bottom of image */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 24px' }}>
            <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.9rem)', fontWeight: 900, color: 'white', fontFamily: FONT, marginBottom: '6px', letterSpacing: '-0.02em', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
              {tour.name}
            </h2>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              {tour.destination && (
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem', fontFamily: FONT }}>
                  <MapPin size={14} /> {tour.destination}
                </span>
              )}
              {tour.destinationCountry && tour.destinationCountry !== tour.destination && (
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem', fontFamily: FONT }}>
                  <Globe size={14} /> {tour.destinationCountry}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* BODY */}
        <div style={{ padding: '24px' }}>

          {/* QUICK STATS ROW */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '12px', marginBottom: '24px' }}>
            {[
              { icon: Clock,    label: 'Duration',    value: tour.durationDays ? `${tour.durationDays} days` : null },
              { icon: Users,    label: 'Group Size',  value: (tour.minParticipants || tour.maxParticipants) ? `${tour.minParticipants || 1}–${tour.maxParticipants || '∞'} people` : null },
              { icon: DollarSign, label: 'Price/Person', value: tour.price ? `$${tour.price}` : null },
              { icon: Tag,      label: 'Tour Type',   value: tourTypeLabel },
            ].filter(s => s.value).map(stat => (
              <div key={stat.label} style={{ background: '#f8fafc', borderRadius: '12px', padding: '12px 14px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                <stat.icon size={18} style={{ color: '#0ea5e9', margin: '0 auto 6px' }} />
                <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontFamily: FONT, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>{stat.label}</p>
                <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT }}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* DIFFICULTY + RATING ROW */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
            {tour.difficultyLevel && (
              <span style={{ padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 700, fontFamily: FONT, background: diff.bg, color: diff.color }}>
                {diff.label} Difficulty
              </span>
            )}
            {tour.status && (
              <span style={{ padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 700, fontFamily: FONT, background: tour.status === 'active' ? '#dcfce7' : '#fef3c7', color: tour.status === 'active' ? '#16a34a' : '#d97706', textTransform: 'capitalize' }}>
                {tour.status}
              </span>
            )}
            {/* Star rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 14px', borderRadius: '9999px', background: '#fef9c3', border: '1px solid #fde68a' }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={13} style={{ fill: i < Math.round(avgRating || 5) ? '#f59e0b' : '#e2e8f0', color: i < Math.round(avgRating || 5) ? '#f59e0b' : '#e2e8f0' }} />)}
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#92400e', fontFamily: FONT, marginLeft: '4px' }}>{avgRating > 0 ? avgRating.toFixed(1) : 'New'}</span>
              {reviewCount > 0 && <span style={{ fontSize: '0.72rem', color: '#b45309', fontFamily: FONT, marginLeft: '3px' }}>({reviewCount})</span>}
            </div>
          </div>

          {/* DESCRIPTION */}
          {tour.description && (
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '10px' }}>About This Tour</h3>
              <p style={{ fontSize: '0.92rem', color: '#587089', fontFamily: FONT, lineHeight: 1.7 }}>{tour.description}</p>
            </div>
          )}

          {/* LONG DESCRIPTION */}
          {tour.longDescription && tour.longDescription !== tour.description && (
            <div style={{ marginBottom: '24px' }}>
              <p style={{ fontSize: '0.92rem', color: '#587089', fontFamily: FONT, lineHeight: 1.7 }}>{tour.longDescription}</p>
            </div>
          )}

          {/* DETAILS GRID */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '4px' }}>Tour Details</h3>
            <InfoRow icon={Calendar}  label="Start Date"         value={startDateLabel}                    FONT={FONT} />
            <InfoRow icon={Clock}     label="Duration"           value={tour.duration || (tour.durationDays ? `${tour.durationDays} days` : null)} FONT={FONT} />
            <InfoRow icon={Tag}       label="Category"           value={categoryLabel}                     FONT={FONT} />
            <InfoRow icon={Globe}     label="Destination"        value={tour.destination}                  FONT={FONT} />
            <InfoRow icon={Globe}     label="Country"            value={tour.destinationCountry}           FONT={FONT} />
            <InfoRow icon={Users}     label="Tour Type"          value={tourTypeLabel}                     FONT={FONT} />
            <InfoRow icon={Users}     label="Min Participants"   value={tour.minParticipants ? `${tour.minParticipants} people` : null} FONT={FONT} />
            <InfoRow icon={Users}     label="Max Participants"   value={tour.maxParticipants ? `${tour.maxParticipants} people` : null} FONT={FONT} />
            <InfoRow icon={Shield}    label="Difficulty"         value={tour.difficultyLevel ? diff.label : null} FONT={FONT} />
            <InfoRow icon={Info}      label="Best Time to Visit" value={tour.bestTimeToVisit}              FONT={FONT} />
            <InfoRow icon={Calendar}  label="Booking Deadline"   value={tour.bookingDeadline ? `${tour.bookingDeadline} days before` : null} FONT={FONT} />
            <InfoRow icon={Calendar}  label="Date Added"         value={createdDate}                       FONT={FONT} />
            {updatedDate && updatedDate !== createdDate && (
              <InfoRow icon={Calendar} label="Last Updated"      value={updatedDate}                       FONT={FONT} />
            )}
          </div>

          {/* INCLUSIONS */}
          {tour.inclusions && (
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={18} style={{ color: '#16a34a' }} /> What's Included
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {tour.inclusions.split('\n').filter(i => i.trim()).map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginBottom: '6px', fontSize: '0.88rem', color: '#587089', fontFamily: FONT }}>
                    <span style={{ color: '#16a34a', fontWeight: 700, flexShrink: 0, marginTop: '1px' }}>✓</span>
                    {item.trim()}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* EXCLUSIONS */}
          {tour.exclusions && (
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertCircle size={18} style={{ color: '#ef4444' }} /> Not Included
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {tour.exclusions.split('\n').filter(i => i.trim()).map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginBottom: '6px', fontSize: '0.88rem', color: '#587089', fontFamily: FONT }}>
                    <span style={{ color: '#ef4444', fontWeight: 700, flexShrink: 0, marginTop: '1px' }}>✕</span>
                    {item.trim()}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* REQUIREMENTS */}
          {tour.requirements && (
            <div style={{ marginBottom: '20px', padding: '14px 16px', background: '#fff7ed', borderRadius: '10px', border: '1px solid #fed7aa' }}>
              <h3 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#c2410c', fontFamily: FONT, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Info size={15} /> Requirements
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#9a3412', fontFamily: FONT, lineHeight: 1.6 }}>{tour.requirements}</p>
            </div>
          )}

          {/* CANCELLATION POLICY */}
          {tour.cancellationPolicy && (
            <div style={{ marginBottom: '20px', padding: '14px 16px', background: '#f0f9ff', borderRadius: '10px', border: '1px solid #bae6fd' }}>
              <h3 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0369a1', fontFamily: FONT, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Shield size={15} /> Cancellation Policy
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#0c4a6e', fontFamily: FONT, lineHeight: 1.6 }}>{tour.cancellationPolicy}</p>
            </div>
          )}

          {/* PRICE SUMMARY */}
          <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', border: '2px solid rgba(14,165,233,0.2)', borderRadius: '14px', padding: '18px 20px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '2px' }}>Price per person</p>
                <p style={{ fontSize: '2rem', fontWeight: 900, color: '#0369a1', fontFamily: FONT, lineHeight: 1 }}>
                  ${tour.price || tour.basePrice || '—'}
                </p>
              </div>
              {tour.bookingCount > 0 && (
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '2px' }}>Bookings</p>
                  <p style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT }}>{tour.bookingCount}</p>
                </div>
              )}
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={onBookNow}
                style={{ flex: 2, padding: '14px 24px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 800, cursor: 'pointer', fontSize: '1rem', fontFamily: FONT, boxShadow: '0 4px 20px rgba(14,165,233,0.3)', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(14,165,233,0.4)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.3)' }}
              >
                Book Now
              </button>
              <button
                onClick={onClose}
                style={{ flex: 1, padding: '14px 20px', background: 'white', color: '#0369a1', border: '2px solid #bae6fd', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem', fontFamily: FONT, transition: 'border-color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#0369a1'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#bae6fd'}
              >
                Close
              </button>
            </div>
            <button
              onClick={() => { onClose(); navigate(`/tours/${tour.slug || tour._id}`) }}
              style={{ width: '100%', padding: '10px 16px', background: 'transparent', color: '#0369a1', border: '1.5px solid #bae6fd', borderRadius: '10px', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem', fontFamily: FONT, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', transition: 'all 0.18s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#f0f9ff'; e.currentTarget.style.borderColor = '#0369a1' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#bae6fd' }}
            >
              <ExternalLink size={14}/> View Full Tour Details Page
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TourDetailModal
