import React, { useState } from 'react'
import { useSubscribe } from '../context/SubscribeContext'
import { X, MapPin, Clock, DollarSign, Star } from 'lucide-react'
import { useScopedTours, useRecommendedTourId, useCreateSubscriptionLead } from '../hooks/useConvex'

const FONT = "'Inter', system-ui, sans-serif"

const detectBase64Mime = (b64) => {
  try {
    const head = atob(b64.slice(0, 16))
    if (head.startsWith('\x89PNG')) return 'image/png'
    if (head.startsWith('GIF8')) return 'image/gif'
    if (head.charCodeAt(0) === 0xFF && head.charCodeAt(1) === 0xD8) return 'image/jpeg'
  } catch { /* ignore */ }
  return 'image/jpeg'
}

// Resolves any image value (URL or raw base64) to a valid img src
const getImageSrc = (val) => {
  if (!val || typeof val !== 'string') return null
  const s = val.trim()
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
  if (!tour) return null
  const direct = getImageSrc(tour.imageUrl) || getImageSrc(tour.coverimagae)
  if (direct) return direct
  try {
    const imgs = JSON.parse(tour.tourImagesJson || '[]')
    if (Array.isArray(imgs) && imgs.length > 0) {
      return getImageSrc(imgs[0]?.url || imgs[0]) || null
    }
  } catch { /* ignore */ }
  return null
}

const COUNTRIES = [
  'Afghanistan','Albania','Algeria','Andorra','Angola','Argentina','Armenia','Australia',
  'Austria','Azerbaijan','Bahamas','Bahrain','Bangladesh','Barbados','Belarus','Belgium',
  'Belize','Benin','Bhutan','Bolivia','Bosnia and Herzegovina','Botswana','Brazil',
  'Brunei','Bulgaria','Burkina Faso','Burundi','Cambodia','Cameroon','Canada',
  'Cape Verde','Central African Republic','Chad','Chile','China','Colombia','Comoros',
  'Congo','Costa Rica','Croatia','Cuba','Cyprus','Czech Republic','Denmark',
  'Djibouti','Dominica','Dominican Republic','Ecuador','Egypt','El Salvador',
  'Equatorial Guinea','Eritrea','Estonia','Ethiopia','Fiji','Finland','France',
  'Gabon','Gambia','Georgia','Germany','Ghana','Greece','Grenada','Guatemala',
  'Guinea','Guinea-Bissau','Guyana','Haiti','Honduras','Hungary','Iceland',
  'India','Indonesia','Iran','Iraq','Ireland','Israel','Italy',
  'Ivory Coast','Jamaica','Japan','Jordan','Kazakhstan','Kenya','Kuwait',
  'Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho','Liberia','Libya',
  'Lithuania','Luxembourg','Madagascar','Malawi','Malaysia','Maldives','Mali',
  'Malta','Mauritania','Mauritius','Mexico','Moldova','Monaco','Mongolia',
  'Montenegro','Morocco','Mozambique','Myanmar','Namibia','Nepal','Netherlands',
  'New Zealand','Nicaragua','Niger','Nigeria','Norway','Oman','Pakistan',
  'Palestine','Panama','Papua New Guinea','Paraguay','Peru','Philippines',
  'Poland','Portugal','Qatar','Rwanda','Saudi Arabia','Senegal','Serbia',
  'Seychelles','Sierra Leone','Singapore','Slovakia','Slovenia','Somalia',
  'South Africa','South Korea','South Sudan','Spain','Sri Lanka','Sudan',
  'Sweden','Switzerland','Syria','Taiwan','Tanzania','Thailand','Togo',
  'Trinidad and Tobago','Tunisia','Turkey','Uganda','Ukraine',
  'United Arab Emirates','United Kingdom','United States','Uruguay',
  'Uzbekistan','Venezuela','Vietnam','Yemen','Zambia','Zimbabwe',
]

const SubscribePopup = () => {
  const { subscription, saveSubscription, showPopup, closePopup } = useSubscribe()
  const toursRaw = useScopedTours('active')
  const tours = Array.isArray(toursRaw) ? toursRaw : []
  const recommendedTourId = useRecommendedTourId()
  const createLead = useCreateSubscriptionLead()

  const [formData, setFormData] = useState({ email: '', name: '', country: '', whatsapp: '' })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  if (!showPopup || subscription) return null

  // Resolve recommended tour
  const featuredTour = (() => {
    if (recommendedTourId && recommendedTourId !== 'null') {
      const t = tours.find(x => x._id === recommendedTourId)
      if (t) return t
    }
    // Fallback: first active tour
    return tours.length > 0 ? tours[0] : null
  })()

  const tourImage = resolveTourImage(featuredTour)

  const validate = () => {
    const e = {}
    if (!formData.name || formData.name.trim().length < 2) e.name = 'Please enter your name'
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Please enter a valid email'
    if (!formData.country) e.country = 'Please select a country'
    if (!formData.whatsapp || !/^\+[0-9]{10,15}$/.test(formData.whatsapp)) {
      e.whatsapp = 'Use international format, e.g. +250...'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(p => ({ ...p, [name]: value }))
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setIsLoading(true)
    try {
      const host = typeof window !== 'undefined' ? window.location.hostname : undefined
      const tourId = recommendedTourId || undefined
      await createLead({ name: formData.name, email: formData.email, country: formData.country, whatsapp: formData.whatsapp, host, tourId })
      saveSubscription(formData)
    } catch (err) {
      console.error('Subscribe error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 9998, backdropFilter: 'blur(3px)' }}
        onClick={closePopup}
      />

      {/* Responsive styles */}
      <style>{`
        .sp-modal {
          display: grid;
          grid-template-columns: 1fr 1fr;
          width: 100%;
          max-width: 860px;
          max-height: 92vh;
          overflow-y: auto;
          background: white;
          border-radius: 20px;
          box-shadow: 0 24px 64px rgba(0,0,0,0.28);
          position: relative;
          font-family: ${FONT};
        }
        .sp-left {
          background: linear-gradient(160deg, #0c4a6e 0%, #0369a1 55%, #0ea5e9 100%);
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          min-height: 420px;
        }
        .sp-right {
          padding: 32px 28px;
          background: white;
          display: flex;
          flex-direction: column;
        }
        @media (max-width: 640px) {
          .sp-modal {
            grid-template-columns: 1fr;
            max-height: 95vh;
            border-radius: 16px;
          }
          .sp-left {
            padding: 20px 18px;
            min-height: unset;
            gap: 10px;
          }
          .sp-left .sp-tour-image { display: none; }
          .sp-right {
            padding: 24px 20px;
          }
        }
        @media (max-width: 400px) {
          .sp-modal { border-radius: 12px; }
          .sp-left { display: none; }
          .sp-right { padding: 18px 16px; }
        }
      `}</style>

      {/* Modal */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px', pointerEvents: 'none' }}>
        <div
          onClick={e => e.stopPropagation()}
          className="sp-modal"
          style={{ pointerEvents: 'auto' }}
        >
          {/* ── LEFT: Recommended Tour ── */}
          <div className="sp-left">
            {/* Header */}
            <div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '9999px', padding: '4px 12px', color: 'white', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>
                <Star size={11} fill="currentColor" /> Staff Pick
              </span>
              <h3 style={{ color: 'white', fontSize: '1.3rem', fontWeight: 900, lineHeight: 1.2, margin: 0 }}>
                {featuredTour ? featuredTour.name : 'Recommended Tour'}
              </h3>
              {featuredTour?.destination && (
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={12} /> {featuredTour.destination}
                </p>
              )}
            </div>

            {/* Tour image */}
            <div className="sp-tour-image" style={{ borderRadius: '14px', overflow: 'hidden', position: 'relative', background: 'rgba(0,0,0,0.25)', aspectRatio: '16/9', flexShrink: 0 }}>
              {tourImage ? (
                <img
                  src={tourImage}
                  alt={featuredTour?.name || 'Tour'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  onError={e => { e.currentTarget.style.display = 'none' }}
                />
              ) : (
                /* Placeholder gradient when no image */
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>No image</span>
                </div>
              )}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)' }} />
            </div>

            {/* Tour meta pills */}
            {featuredTour && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {featuredTour.durationDays ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '9999px', padding: '4px 12px', color: 'white', fontSize: '0.75rem', fontWeight: 600 }}>
                    <Clock size={11} /> {featuredTour.durationDays} days
                  </span>
                ) : null}
                {featuredTour.price ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '9999px', padding: '4px 12px', color: 'white', fontSize: '0.75rem', fontWeight: 600 }}>
                    <DollarSign size={11} /> {Number(featuredTour.price).toLocaleString()}
                  </span>
                ) : null}
                {featuredTour.category ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '9999px', padding: '4px 12px', color: 'white', fontSize: '0.75rem', fontWeight: 600 }}>
                    {featuredTour.category.replace(/_/g, ' ')}
                  </span>
                ) : null}
              </div>
            )}

            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem', lineHeight: 1.6, marginTop: 'auto' }}>
              Subscribe to unlock full tour details, pricing, and curated travel updates.
            </p>
          </div>

          {/* ── RIGHT: Form ── */}
          <div className="sp-right">
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0c1f32', margin: '0 0 6px' }}>Stay Updated</h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>Subscribe to unlock tour details and get exclusive travel updates.</p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Name */}
              <div>
                <input
                  type="text" name="name" placeholder="Your full name"
                  value={formData.name} onChange={handleChange}
                  style={{ width: '100%', padding: '11px 14px', border: `1.5px solid ${errors.name ? '#ef4444' : '#e2e8f0'}`, borderRadius: '10px', fontSize: '0.875rem', fontFamily: FONT, outline: 'none', boxSizing: 'border-box', color: '#0f172a' }}
                />
                {errors.name && <p style={{ color: '#ef4444', fontSize: '0.75rem', margin: '4px 0 0' }}>{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <input
                  type="email" name="email" placeholder="Email address"
                  value={formData.email} onChange={handleChange}
                  style={{ width: '100%', padding: '11px 14px', border: `1.5px solid ${errors.email ? '#ef4444' : '#e2e8f0'}`, borderRadius: '10px', fontSize: '0.875rem', fontFamily: FONT, outline: 'none', boxSizing: 'border-box', color: '#0f172a' }}
                />
                {errors.email && <p style={{ color: '#ef4444', fontSize: '0.75rem', margin: '4px 0 0' }}>{errors.email}</p>}
              </div>

              {/* Country */}
              <div>
                <select
                  name="country" value={formData.country} onChange={handleChange}
                  style={{ width: '100%', padding: '11px 14px', border: `1.5px solid ${errors.country ? '#ef4444' : '#e2e8f0'}`, borderRadius: '10px', fontSize: '0.875rem', fontFamily: FONT, outline: 'none', boxSizing: 'border-box', color: formData.country ? '#0f172a' : '#94a3b8', background: 'white' }}
                >
                  <option value="">Select your country</option>
                  {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.country && <p style={{ color: '#ef4444', fontSize: '0.75rem', margin: '4px 0 0' }}>{errors.country}</p>}
              </div>

              {/* WhatsApp */}
              <div>
                <input
                  type="tel" name="whatsapp" placeholder="WhatsApp number (e.g. +250...)"
                  value={formData.whatsapp} onChange={handleChange}
                  style={{ width: '100%', padding: '11px 14px', border: `1.5px solid ${errors.whatsapp ? '#ef4444' : '#e2e8f0'}`, borderRadius: '10px', fontSize: '0.875rem', fontFamily: FONT, outline: 'none', boxSizing: 'border-box', color: '#0f172a' }}
                />
                {errors.whatsapp && <p style={{ color: '#ef4444', fontSize: '0.75rem', margin: '4px 0 0' }}>{errors.whatsapp}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit" disabled={isLoading}
                style={{ marginTop: '4px', padding: '13px', background: isLoading ? '#94a3b8' : 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', border: 'none', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 800, cursor: isLoading ? 'not-allowed' : 'pointer', fontFamily: FONT, boxShadow: '0 4px 16px rgba(14,165,233,0.3)', transition: 'all 0.2s' }}
              >
                {isLoading ? 'Subscribing…' : 'Subscribe & Unlock Tours'}
              </button>
            </form>

            <p style={{ marginTop: '16px', fontSize: '0.73rem', color: '#94a3b8', textAlign: 'center', lineHeight: 1.5 }}>
              No spam. Unsubscribe anytime. Your data is safe with us.
            </p>
          </div>

          {/* Close button */}
          <button
            onClick={closePopup}
            aria-label="Close"
            style={{ position: 'absolute', top: '14px', right: '14px', width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.15)', zIndex: 10 }}
          >
            <X size={16} style={{ color: '#334155' }} />
          </button>
        </div>
      </div>
    </>
  )
}

export default SubscribePopup
