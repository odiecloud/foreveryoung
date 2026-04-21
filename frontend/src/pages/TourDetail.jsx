import React, { useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTourById } from '../hooks/useConvex'
import { AuthContext } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import { HiLocationMarker, HiClock, HiUsers, HiStar, HiCalendar, HiCurrencyDollar, HiCheckCircle, HiXCircle, HiShieldCheck, HiPhone, HiTag, HiGlobe, HiViewBoards, HiExclamationCircle, HiTruck, HiCake, HiTicket, HiSparkles, HiInformationCircle, HiUserGroup, HiChartBar } from 'react-icons/hi'

const FONT = "'Inter', system-ui, -apple-system, sans-serif"

const getImageSrc = (imageUrl) => {
  if (!imageUrl) return null
  if (imageUrl.startsWith('data:') || imageUrl.startsWith('http')) return imageUrl
  // Only treat as file path if it looks like one (contains file extension)
  if (imageUrl.startsWith('/') && /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(imageUrl)) return imageUrl
  // Otherwise assume raw base64
  return `data:image/jpeg;base64,${imageUrl}`
}

const DetailRow = ({ label, value }) => {
  if (!value) return null
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid #f1f5f9', gap: '16px' }}>
      <span style={{ color: '#587089', fontWeight: 600, fontSize: '0.875rem', fontFamily: FONT, flexShrink: 0 }}>{label}</span>
      <span style={{ fontWeight: 700, color: '#0c1f32', fontSize: '0.875rem', fontFamily: FONT, textAlign: 'right' }}>{value}</span>
    </div>
  )
}

const ListSection = ({ title, content, icon: Icon, color = '#16a34a', bgColor = '#dcfce7' }) => {
  if (!content) return null
  const items = content.split('\n').filter(i => i.trim())
  if (!items.length) return null
  return (
    <div style={{ marginBottom: '28px' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Icon size={20} style={{ color }} />
        {title}
      </h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((item, i) => (
          <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '10px', fontSize: '0.9rem', color: '#374151', fontFamily: FONT, padding: '10px 14px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <Icon size={16} style={{ color, flexShrink: 0, marginTop: '2px' }} />
            {item.trim()}
          </li>
        ))}
      </ul>
    </div>
  )
}

const TourDetail = () => {
  const { tourId } = useParams()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)

  // Use useTourById directly — no subscription gate, no searching through all tours
  const tour = useTourById(tourId)

  const difficultyConfig = {
    easy:        { color: '#16a34a', bg: '#dcfce7', label: 'Easy' },
    moderate:    { color: '#d97706', bg: '#fef3c7', label: 'Moderate' },
    challenging: { color: '#dc2626', bg: '#fee2e2', label: 'Challenging' },
    extreme:     { color: '#7c3aed', bg: '#f5f3ff', label: 'Extreme' },
  }

  // undefined = still loading from Convex
  if (tour === undefined) {
    return <LoadingSpinner size="sm" text="Loading tour details..." fullHeight={true} />
  }

  // null = loaded but not found
  if (!tour) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', paddingTop: '120px' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px', padding: '24px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <HiExclamationCircle size={32} style={{ color: '#dc2626' }} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>Tour Not Found</h2>
          <p style={{ color: '#587089', marginBottom: '24px', fontFamily: FONT }}>This tour may have been removed or the link is incorrect.</p>
          <button
            onClick={() => navigate('/tours')}
            style={{ padding: '12px 28px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '9999px', fontWeight: 700, cursor: 'pointer', fontFamily: FONT, fontSize: '0.95rem', boxShadow: '0 4px 16px rgba(14,165,233,0.3)' }}
          >
            Browse All Tours
          </button>
        </div>
      </div>
    )
  }

  const diff = difficultyConfig[tour.difficultyLevel] || difficultyConfig.moderate

  const handleBookNow = () => {
    if (user) navigate('/dashboard')
    else navigate('/login')
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>

      {/* HERO */}
      <div style={{ position: 'relative', height: '420px', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', overflow: 'hidden' }}>
        {tour.imageUrl && getImageSrc(tour.imageUrl) && (
          <img src={getImageSrc(tour.imageUrl)} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
        )}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px 40px' }}>
          {tour.category && (
            <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '9999px', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', color: 'white', fontSize: '0.75rem', fontWeight: 700, fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>
              {tour.category.replace(/_/g, ' ')}
            </span>
          )}
          <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', fontFamily: FONT, marginBottom: '10px', textShadow: '0 2px 12px rgba(0,0,0,0.4)', lineHeight: 1.1 }}>
            {tour.name}
          </h1>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {tour.destination && <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', fontFamily: FONT }}><HiLocationMarker size={16} />{tour.destination}</span>}
            {tour.durationDays && <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', fontFamily: FONT }}><HiClock size={16} />{tour.durationDays} days</span>}
            {(tour.minParticipants || tour.maxParticipants) && <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', fontFamily: FONT }}><HiUsers size={16} />{tour.minParticipants || 1}–{tour.maxParticipants || 20} people</span>}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '28px', alignItems: 'start' }}>

          {/* LEFT COLUMN */}
          <div>

            {/* Quick facts bar */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '28px', padding: '16px 20px', background: 'white', borderRadius: '14px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              {[
                { icon: HiClock, label: 'Duration', value: tour.durationDays ? `${tour.durationDays} days` : null },
                { icon: HiUsers, label: 'Group', value: (tour.minParticipants || tour.maxParticipants) ? `${tour.minParticipants || 1}–${tour.maxParticipants || 20}` : null },
                { icon: HiTag, label: 'Type', value: tour.tourType ? tour.tourType.charAt(0).toUpperCase() + tour.tourType.slice(1) : null },
                { icon: HiShieldCheck, label: 'Difficulty', value: tour.difficultyLevel ? diff.label : null },
                { icon: HiCalendar, label: 'Start', value: tour.startDate || null },
                { icon: HiGlobe, label: 'Country', value: tour.destinationCountry || null },
              ].filter(f => f.value).map(f => (
                <div key={f.label} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <f.icon size={16} style={{ color: '#0ea5e9' }} />
                  <span style={{ fontSize: '0.75rem', color: '#587089', fontFamily: FONT }}>{f.label}:</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>{f.value}</span>
                </div>
              ))}
              {tour.difficultyLevel && (
                <span style={{ padding: '8px 14px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700, fontFamily: FONT, background: diff.bg, color: diff.color, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <HiChartBar size={14} />
                  {diff.label}
                </span>
              )}
            </div>

            {/* Description */}
            {tour.description && (
              <div style={{ marginBottom: '28px' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '12px' }}>About This Tour</h2>
                <p style={{ color: '#374151', lineHeight: 1.75, fontSize: '0.95rem', fontFamily: FONT }}>{tour.description}</p>
              </div>
            )}

            {/* Itinerary */}
            {tour.itinerary && (
              <div style={{ marginBottom: '28px' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '14px' }}>Day-by-Day Itinerary</h2>
                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  {tour.itinerary.split('\n').map((line, i) => {
                    if (!line.trim()) return null
                    const isDay = /^day\s*\d/i.test(line.trim())
                    return isDay ? (
                      <h4 key={i} style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0369a1', fontFamily: FONT, marginTop: i === 0 ? 0 : '16px', marginBottom: '6px' }}>{line.trim()}</h4>
                    ) : (
                      <p key={i} style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT, lineHeight: 1.65, marginBottom: '4px' }}>{line.trim()}</p>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Inclusions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
              {/* What's Included */}
              {tour.inclusions && (
                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <HiCheckCircle size={20} style={{ color: '#16a34a' }} />
                    What's Included
                  </h2>
                  {tour.inclusions.split('\n').filter(i => i.trim()).map((item, i) => (
                    <div key={i} style={{ marginBottom: i === tour.inclusions.split('\n').filter(i => i.trim()).length - 1 ? '0' : '12px', padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <HiCheckCircle size={16} style={{ color: '#16a34a' }} />
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#16a34a', fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Included</span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT }}>{item.trim()}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Not Included */}
              {tour.exclusions && (
                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <HiXCircle size={20} style={{ color: '#dc2626' }} />
                    Not Included
                  </h2>
                  {tour.exclusions.split('\n').filter(i => i.trim()).map((item, i) => (
                    <div key={i} style={{ marginBottom: i === tour.exclusions.split('\n').filter(i => i.trim()).length - 1 ? '0' : '12px', padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <HiXCircle size={16} style={{ color: '#dc2626' }} />
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#dc2626', fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Not Included</span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT }}>{item.trim()}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Transport, Meals, Permits */}
            {(tour.transport || tour.meals || tour.permits) && (
              <div style={{ marginBottom: '28px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <HiInformationCircle size={20} style={{ color: '#0ea5e9' }} />
                  Inclusions Detail
                </h2>
                {tour.transport && <div style={{ marginBottom: '12px', padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}><div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}><HiTruck size={16} style={{ color: '#0ea5e9' }} /><span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0369a1', fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Transport</span></div><p style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT }}>{tour.transport}</p></div>}
                {tour.meals && <div style={{ marginBottom: '12px', padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}><div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}><HiCake size={16} style={{ color: '#0ea5e9' }} /><span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0369a1', fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Meals</span></div><p style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT }}>{tour.meals}</p></div>}
                {tour.permits && <div style={{ marginBottom: '12px', padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}><div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}><HiTicket size={16} style={{ color: '#0ea5e9' }} /><span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0369a1', fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Permits & Experiences</span></div><p style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT }}>{tour.permits}</p></div>}
                {tour.experiences && <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}><div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}><HiSparkles size={16} style={{ color: '#0ea5e9' }} /><span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0369a1', fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Special Experiences</span></div><p style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT }}>{tour.experiences}</p></div>}
              </div>
            )}

            {/* Available Dates */}
            {tour.availableDates && (
              <div style={{ marginBottom: '28px', background: '#f0f9ff', borderRadius: '12px', border: '1px solid #bae6fd', padding: '18px 20px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <HiCalendar size={18} style={{ color: '#0ea5e9' }} /> Available Dates
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT, lineHeight: 1.65 }}>{tour.availableDates}</p>
              </div>
            )}



          </div>

          {/* RIGHT COLUMN — Pricing & Booking */}
          <div style={{ position: 'sticky', top: '90px' }}>
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', marginBottom: '16px' }}>
              <div style={{ marginBottom: '20px' }}>
                <p style={{ fontSize: '0.75rem', color: '#587089', fontFamily: FONT, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Price per person</p>
                <p style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0369a1', fontFamily: FONT, lineHeight: 1 }}>
                  {tour.currency || 'USD'} {tour.price || tour.basePrice || '—'}
                </p>
              </div>

              {tour.depositPercent && (
                <div style={{ padding: '10px 14px', background: '#f0f9ff', borderRadius: '8px', marginBottom: '16px', fontSize: '0.82rem', color: '#0369a1', fontFamily: FONT, fontWeight: 600 }}>
                  {tour.depositPercent}% deposit to secure booking
                </div>
              )}

              {tour.paymentPlan && (
                <div style={{ marginBottom: '16px' }}>
                  <p style={{ fontSize: '0.75rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '4px' }}>Payment Plan</p>
                  <p style={{ fontSize: '0.85rem', color: '#0c1f32', fontFamily: FONT, fontWeight: 600 }}>{tour.paymentPlan.replace(/_/g, ' ')}</p>
                </div>
              )}

              {tour.discounts && (
                <div style={{ padding: '10px 14px', background: '#f0fdf4', borderRadius: '8px', marginBottom: '16px', fontSize: '0.82rem', color: '#16a34a', fontFamily: FONT, fontWeight: 600, border: '1px solid #bbf7d0' }}>
                  {tour.discounts}
                </div>
              )}

              <button
                onClick={handleBookNow}
                style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 800, cursor: 'pointer', fontSize: '1rem', fontFamily: FONT, boxShadow: '0 4px 20px rgba(14,165,233,0.3)', marginBottom: '10px', transition: 'transform 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                Book Now
              </button>
              <button
                onClick={() => navigate('/contact')}
                style={{ width: '100%', padding: '12px', background: 'white', color: '#0369a1', border: '2px solid #bae6fd', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem', fontFamily: FONT, transition: 'border-color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#0369a1'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#bae6fd'}
              >
                Contact Us
              </button>
            </div>

            {/* Star rating */}
            <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '16px 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                {[...Array(5)].map((_, i) => <HiStar key={i} size={18} style={{ color: '#f59e0b' }} />)}
                <span style={{ fontWeight: 800, color: '#0c1f32', fontFamily: FONT }}>4.8</span>
              </div>
              <p style={{ fontSize: '0.78rem', color: '#587089', fontFamily: FONT }}>Based on 148 reviews</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TourDetail
