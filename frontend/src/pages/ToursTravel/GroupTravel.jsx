import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Users, CheckCircle, ArrowRight, Calendar, MapPin, Clock, DollarSign } from 'lucide-react'
import { useScopedTours } from '../../hooks/useConvex'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const BENEFITS = [
  'Cost-effective group pricing',
  'Expert tour leaders included',
  'Pre-arranged logistics & permits',
  'Social connections with fellow travellers',
  'Hassle-free, fully managed experience',
  'Flexible group sizes (min 4, max 20)',
]

const GroupTravel = () => {
  const allTours = useScopedTours('active') ?? []

  const groupTours = useMemo(() => {
    return allTours.filter(t =>
      t.tourType === 'group' ||
      (t.minParticipants && t.minParticipants >= 4) ||
      (t.category || '').toLowerCase().includes('group')
    ).slice(0, 6)
  }, [allTours])

  const upcomingTours = useMemo(() => {
    const now = Date.now()
    return allTours
      .filter(t => t.startDate && t.startDate > now && t.seatsRemaining > 0)
      .sort((a, b) => a.startDate - b.startDate)
      .slice(0, 4)
  }, [allTours])

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: FONT }}>
      {/* HERO */}
      <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.2 }}>
          <img src="/images/Group Travel Specialization.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 900, color: 'white', marginBottom: '16px', fontFamily: FONT }}>Group Travel</h1>
          <p style={{ fontSize: '1.2rem', color: '#bae6fd', fontWeight: 600, fontFamily: FONT }}>
            Pre-packaged group tours and leader-led experiences for unforgettable shared journeys
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>

        {/* WHY GROUP TRAVEL */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '60px' }}>
          <div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0c1f32', marginBottom: '16px', fontFamily: FONT }}>Why Choose Group Travel?</h2>
            <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '24px' }}>
              Enjoy the ease of pre-planned itineraries with group discounts and expert guidance. Travel with expert leaders who provide insights, cultural context, and seamless logistics.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {BENEFITS.map(b => (
                <div key={b} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <CheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} />
                  <span style={{ color: '#374151', fontSize: '0.95rem' }}>{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* UPCOMING DEPARTURES */}
          <div style={{ background: '#f0f9ff', borderRadius: '16px', padding: '24px', border: '1px solid #bae6fd' }}>
            <h3 style={{ fontWeight: 800, marginBottom: '16px', color: '#0c1f32', fontFamily: FONT, fontSize: '1.1rem' }}>Upcoming Departures</h3>
            {upcomingTours.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px 0', color: '#64748b' }}>
                <Calendar size={32} style={{ color: '#bae6fd', margin: '0 auto 12px' }} />
                <p style={{ fontWeight: 600 }}>New departures being scheduled</p>
                <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>Check back soon or contact us for details</p>
              </div>
            ) : upcomingTours.map(t => (
              <div key={t._id} style={{ background: 'white', borderRadius: '10px', padding: '14px', marginBottom: '10px', border: '1px solid #e0f2fe' }}>
                <p style={{ fontWeight: 700, color: '#0c1f32', marginBottom: '4px', fontSize: '0.95rem' }}>{t.name}</p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {t.startDate && <span style={{ color: '#64748b', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={12} />{new Date(t.startDate).toLocaleDateString()}</span>}
                  {t.seatsRemaining > 0 && <span style={{ color: '#16a34a', fontSize: '0.8rem', fontWeight: 600 }}>{t.seatsRemaining} spots left</span>}
                  {t.basePrice && <span style={{ color: '#0369a1', fontSize: '0.8rem', fontWeight: 700 }}>From ${t.basePrice}</span>}
                </div>
              </div>
            ))}
            <Link to="/tours" style={{ display: 'block', textAlign: 'center', marginTop: '16px', color: '#0369a1', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>
              View all tours →
            </Link>
          </div>
        </div>

        {/* GROUP TOURS FROM DB */}
        {groupTours.length > 0 && (
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0c1f32', marginBottom: '24px', fontFamily: FONT }}>Available Group Tours</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '40px' }}>
              {groupTours.map(t => (
                <div key={t._id} style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <div style={{ height: '160px', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', position: 'relative', overflow: 'hidden' }}>
                    {t.imageUrl && <img src={t.imageUrl} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />}
                  </div>
                  <div style={{ padding: '16px' }}>
                    <h3 style={{ fontWeight: 700, color: '#0c1f32', marginBottom: '6px', fontSize: '1rem' }}>{t.name}</h3>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {t.durationDays && <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} />{t.durationDays} days</span>}
                      {t.destination && <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12} />{t.destination}</span>}
                      {t.basePrice && <span style={{ fontSize: '0.85rem', color: '#0369a1', fontWeight: 700 }}>From ${t.basePrice}</span>}
                    </div>
                    <Link to={`/tours/${t.slug || t._id}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '9px 16px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none' }}>
                      View Tour <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <Link to="/tours" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 700, textDecoration: 'none', fontFamily: FONT }}>
          Browse All Tours <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  )
}

export default GroupTravel