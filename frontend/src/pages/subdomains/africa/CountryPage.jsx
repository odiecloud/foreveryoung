import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Users } from 'lucide-react'
import {
  HiOutlineGlobe, HiOutlineCamera, HiOutlineStar, HiOutlineLocationMarker,
  HiOutlineSun, HiOutlineHeart, HiOutlineLightningBolt, HiOutlineSparkles,
  HiOutlineMap, HiOutlineFlag
} from 'react-icons/hi'
import Footer from '../../../components/Footer'
import { useCountries, useToursByCountry } from '../../../hooks/useConvex'
import useReveal from '../../../hooks/useReveal'

const FONT = "'Inter', system-ui, sans-serif"

// Map icon string keys to react-icons/hi components
const ICON_MAP = {
  globe: HiOutlineGlobe,
  camera: HiOutlineCamera,
  star: HiOutlineStar,
  location: HiOutlineLocationMarker,
  sun: HiOutlineSun,
  heart: HiOutlineHeart,
  lightning: HiOutlineLightningBolt,
  sparkles: HiOutlineSparkles,
  map: HiOutlineMap,
  flag: HiOutlineFlag,
}

const CountryPage = ({ countryName, heroImage, description, highlights = [] }) => {
  useReveal()
  const allCountries = useCountries('active') ?? []
  const country = allCountries.find(c => c.name?.toLowerCase() === countryName.toLowerCase())
  const tours = useToursByCountry(country?._id) ?? []

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>

      {/* HERO — full viewport, parallax, no top bar */}
      <section style={{
        height: '100vh', minHeight: '600px', position: 'relative',
        overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        {/* Background image — clearer, same style as home page */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          opacity: 0.85
        }} />
        {/* Lighter overlay so image is more visible */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(12,74,110,0.45) 0%, rgba(3,105,161,0.35) 60%, rgba(14,165,233,0.2) 100%)'
        }} />

        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 24px', maxWidth: '800px' }}>
          {/* "Discover Rwanda" badge — same position as "Explore the Continent" on Africa page */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '8px 22px', borderRadius: '9999px',
            background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
            marginBottom: '24px'
          }}>
            <span style={{
              color: 'rgba(255,255,255,0.6)', fontSize: '16px',
              fontWeight: 900, fontFamily: FONT, letterSpacing: '0.04em'
            }}>
              Discover
            </span>
            <span style={{
              color: 'white', fontSize: '0.9rem',
              fontWeight: 900, fontFamily: FONT, letterSpacing: '0.04em'
            }}>
              {countryName}
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(3rem, 8vw, 5.5rem)', fontWeight: 900, color: 'white',
            lineHeight: 1, letterSpacing: '-0.04em', fontFamily: FONT,
            marginBottom: '20px', textShadow: '0 2px 16px rgba(0,0,0,0.3)'
          }}>
            {countryName}
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: 'rgba(255,255,255,0.9)',
            fontFamily: FONT, lineHeight: 1.65, maxWidth: '580px',
            margin: '0 auto 36px'
          }}>
            {description}
          </p>
          <a
            href="#tours"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '14px 32px', borderRadius: '9999px', background: 'white',
              color: '#0369a1', fontWeight: 700, fontSize: '1rem', fontFamily: FONT,
              textDecoration: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            View Tours <ArrowRight style={{ width: '18px', height: '18px' }} />
          </a>
        </div>
      </section>

      {/* HIGHLIGHTS — react-icons, no emojis */}
      {highlights.length > 0 && (
        <section className="reveal-section" style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <h2 className="reveal-item" style={{
              fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 900, color: '#0c1f32',
              fontFamily: FONT, marginBottom: '48px', textAlign: 'center', letterSpacing: '-0.03em'
            }}>
              Why Visit {countryName}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
              {highlights.map((h, i) => {
                const IconComp = ICON_MAP[h.icon] || HiOutlineStar
                return (
                  <div key={i} className="reveal-item" style={{
                    background: 'white', borderRadius: '16px', padding: '28px 24px',
                    border: '2px solid rgba(14,165,233,0.12)',
                    boxShadow: '0 4px 16px rgba(14,165,233,0.07)',
                    transition: 'transform 0.2s, box-shadow 0.2s'
                  }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(14,165,233,0.14)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.07)' }}
                  >
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '12px',
                      background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginBottom: '14px'
                    }}>
                      <IconComp style={{ width: '22px', height: '22px', color: '#0369a1' }} />
                    </div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '6px' }}>{h.title}</h3>
                    <p style={{ fontSize: '0.875rem', color: '#587089', fontFamily: FONT, lineHeight: 1.6 }}>{h.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* TOURS */}
      <section id="tours" className="reveal-section" style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 className="reveal-item" style={{
            fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 900, color: '#0c1f32',
            fontFamily: FONT, marginBottom: '48px', textAlign: 'center', letterSpacing: '-0.03em'
          }}>
            Tours in {countryName}
          </h2>
          {tours.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {tours.map((tour, i) => (
                <div key={tour._id} className="reveal-item" style={{
                  background: 'white', borderRadius: '16px', overflow: 'hidden',
                  border: '2px solid rgba(14,165,233,0.12)',
                  boxShadow: '0 4px 20px rgba(14,165,233,0.07)',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(14,165,233,0.15)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }}
                >
                  {/* Tour image — show both URL and base64 */}
                  <div style={{ height: '180px', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', position: 'relative', overflow: 'hidden' }}>
                    {tour.imageUrl && (
                      <img
                        src={tour.imageUrl}
                        alt={tour.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={e => { e.currentTarget.style.display = 'none' }}
                      />
                    )}
                    <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '4px 10px', borderRadius: '9999px' }}>
                      <span style={{ color: 'white', fontSize: '0.72rem', fontWeight: 700, fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {tour.category?.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: '20px 22px 22px' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '10px' }}>{tour.name}</h3>
                    {tour.description && (
                      <p style={{ fontSize: '0.85rem', color: '#587089', fontFamily: FONT, lineHeight: 1.55, marginBottom: '14px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {tour.description}
                      </p>
                    )}
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#587089', fontFamily: FONT }}>
                        <Clock style={{ width: '13px', height: '13px', color: '#0ea5e9' }} />{tour.durationDays} days
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#587089', fontFamily: FONT }}>
                        <Users style={{ width: '13px', height: '13px', color: '#0ea5e9' }} />Max {tour.maxParticipants}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0369a1', fontFamily: FONT }}>${tour.price}</span>
                      <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontSize: '0.82rem', fontWeight: 700, fontFamily: FONT, textDecoration: 'none' }}>
                        Book Now <ArrowRight style={{ width: '12px', height: '12px' }} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="reveal-item" style={{ textAlign: 'center', padding: '60px 24px', background: 'white', borderRadius: '16px', border: '2px solid rgba(14,165,233,0.12)' }}>
              <p style={{ color: '#587089', fontFamily: FONT, fontSize: '1rem', marginBottom: '20px' }}>
                Tours for {countryName} are coming soon. Become a member for early access.
              </p>
              <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 28px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontWeight: 700, fontFamily: FONT, textDecoration: 'none' }}>
                Become a Member <ArrowRight style={{ width: '16px', height: '16px' }} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="reveal-section" style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', textAlign: 'center' }}>
        <h2 className="reveal-item" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 900, color: 'white', fontFamily: FONT, marginBottom: '14px', letterSpacing: '-0.03em' }}>
          Plan Your {countryName} Journey
        </h2>
        <p className="reveal-item" style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.85)', fontFamily: FONT, marginBottom: '32px', maxWidth: '480px', margin: '0 auto 32px' }}>
          Become a member to unlock exclusive pricing, early access, and private tours.
        </p>
        <div className="reveal-item" style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 700, fontSize: '0.95rem', fontFamily: FONT, textDecoration: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
            Become a Member <ArrowRight style={{ width: '16px', height: '16px' }} />
          </Link>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.5)', color: 'white', fontWeight: 700, fontSize: '0.95rem', fontFamily: FONT, textDecoration: 'none' }}>
            Custom Tour Request
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CountryPage
