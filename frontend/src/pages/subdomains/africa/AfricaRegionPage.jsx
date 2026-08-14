import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, MapPin, Search } from 'lucide-react'
import Footer from '../../../components/Footer'
import SubdomainNav from '../SubdomainNav'
import useReveal from '../../../hooks/useReveal'

const FONT = "'Inter', system-ui, sans-serif"

const AVAILABLE_COUNTRIES = new Set(['Rwanda', 'United States', 'Canada'])

const AfricaRegionPage = ({ regionName, tagline, heroImage, countries, highlights }) => {
  useReveal()
  const [regionSearch, setRegionSearch] = useState('')
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <style>{`
        .ar-hero { height: 100vh; min-height: 680px; position: relative; display: flex; align-items: center; justify-content: center; }
        .ar-hero-bg { position: absolute; inset: 0; background-size: cover; background-position: center; background-attachment: fixed; }
        .ar-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; }
        .ar-card { border-radius: 20px; overflow: hidden; background: white; border: 2px solid rgba(14,165,233,0.1); box-shadow: 0 4px 24px rgba(14,165,233,0.07); transition: all 0.3s ease; text-decoration: none; display: block; }
        .ar-card:hover { transform: translateY(-6px); box-shadow: 0 20px 44px rgba(14,165,233,0.18); }
        .ar-card:hover img { transform: scale(1.07); }
        .ar-card img { transition: transform 0.6s ease; }
        .ar-highlights { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; }
        @media (max-width: 640px) {
          .ar-grid { grid-template-columns: 1fr; }
          .ar-highlights { grid-template-columns: 1fr; }
        }
      `}</style>

      <SubdomainNav label={regionName} showBackButton={true} />

      {/* HERO */}
      <section className="ar-hero">
        <div
          className="ar-hero-bg"
          style={{ backgroundImage: `url(${heroImage})` }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(160deg, rgba(12,31,50,0.78) 0%, rgba(14,165,233,0.28) 100%)'
          }}
        />

        {/* ── LARGE BACKGROUND REGION NAME ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
            pointerEvents: 'none',
            overflow: 'hidden'
          }}
        >
          <span
            style={{
              fontSize: 'clamp(7rem, 22vw, 20rem)',
              fontWeight: 900,
              lineHeight: 0.8,
              letterSpacing: '-0.07em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              color: 'rgba(255,255,255,0.10)',
              textShadow: '0 6px 35px rgba(0,0,0,0.08)'
            }}
          >
            {regionName}
          </span>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 10,
            textAlign: 'center',
            padding: '0 20px',
            maxWidth: '780px'
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              borderRadius: '9999px',
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.25)',
              marginBottom: '20px'
            }}
          >
            <MapPin size={12} style={{ color: '#7dd3fc' }} />

            <span
              style={{
                color: 'rgba(255,255,255,0.9)',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase'
              }}
            >
              Forever Young Tours · Africa
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.7rem, 6.3vw, 4.95rem)',
              fontWeight: 900,
              color: 'white',
              lineHeight: 1,
              letterSpacing: '-0.03em',
              marginBottom: '20px',
              textShadow: '0 4px 20px rgba(0,0,0,0.4)'
            }}
          >
            <span
              style={{
                fontWeight: 300,
                fontFamily:
                  "'Copperplate Light', 'Copperplate Gothic Light', 'Copperplate', sans-serif",
                letterSpacing: '0.04em'
              }}
            >
              Discover
            </span>{' '}

            <span style={{ whiteSpace: 'nowrap' }}>
              {regionName}
            </span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
              color: 'rgba(255,255,255,0.88)',
              lineHeight: 1.68,
              marginBottom: '32px',
              maxWidth: '560px',
              margin: '0 auto 32px'
            }}
          >
            {tagline}
          </p>

          <form onSubmit={(e) => {
            e.preventDefault()
            const q = regionSearch.trim()
            if (q) navigate(`/tours/all?q=${encodeURIComponent(q)}`)
          }}>
            <div style={{ maxWidth: '920px', margin: '0 auto 20px', background: 'rgba(255,255,255,0.95)', borderRadius: '22px', padding: '16px 18px', boxShadow: '0 24px 56px rgba(0,0,0,0.16)', border: '1px solid rgba(209,213,219,0.85)' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
                  <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280' }} />
                  <input
                    type="text"
                    placeholder={`Search ${regionName} tours, safaris, and escapes...`}
                    value={regionSearch}
                    onChange={(e) => setRegionSearch(e.target.value)}
                    style={{ width: '100%', padding: '14px 16px 14px 44px', borderRadius: '14px', border: '1px solid #d1d5db', fontSize: '0.95rem', outline: 'none', color: '#0f172a' }}
                  />
                </div>
                <button type="submit" style={{ border: 'none', borderRadius: '14px', padding: '14px 26px', background: '#0ea5e9', color: 'white', fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  Search
                </button>
              </div>
            </div>
          </form>

          <a
            href="#countries"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 28px',
              borderRadius: '9999px',
              background: 'white',
              color: '#0369a1',
              fontWeight: 800,
              fontSize: '0.95rem',
              textDecoration: 'none',
              boxShadow: '0 6px 28px rgba(0,0,0,0.28)'
            }}
          >
            Explore Countries <ArrowRight size={15} />
          </a>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      {highlights?.length > 0 && (
        <section className="reveal-section" style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Why Visit {regionName}</h2>
              <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Extraordinary experiences across one of Africa's most diverse regions.</p>
            </div>
            <div className="ar-highlights">
              {highlights.map((h, i) => (
                <div key={i} className="reveal-item ar-card">
                  <div style={{ height: '180px', position: 'relative', overflow: 'hidden' }}>
                    {h.img
                      ? <img src={h.img} alt={h.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} />
                      : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #0c1f32, #0369a1)' }} />
                    }
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)' }} />
                  </div>
                  <div style={{ padding: '18px 22px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px' }}>{h.title}</h3>
                    <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* COUNTRIES */}
      <section id="countries" className="reveal-section" style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Destinations</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>{regionName} Countries</h2>
            <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Explore each country's unique culture, landscapes, and opportunities.</p>
          </div>
          <style>{`
            .ar-country-card-coming-soon-overlay {
              position: absolute;
              inset: 0;
              background: rgba(0,0,0,0);
              display: flex;
              align-items: center;
              justify-content: center;
              transition: background 0.3s ease;
              zIndex: 5;
            }
            .ar-country-coming-soon:hover .ar-country-card-coming-soon-overlay {
              background: rgba(0,0,0,0.45);
            }
            .ar-country-card-coming-soon-text {
              color: white;
              text-align: center;
              opacity: 0;
              transition: opacity 0.3s ease;
              font-size: 1.2rem;
              font-weight: 900;
            }
            .ar-country-coming-soon:hover .ar-country-card-coming-soon-text {
              opacity: 1;
            }
          `}</style>
          <div className="ar-grid">
            {countries.map((country, i) => {
              const isAvailable = AVAILABLE_COUNTRIES.has(country.name)
              const isExternalLink = typeof country.to === 'string' && /^https?:\/\//.test(country.to)
              const CardTag = isAvailable && !isExternalLink ? Link : isAvailable ? 'a' : 'div'
              const cardProps = isAvailable && !isExternalLink
                ? { to: country.to }
                : isAvailable ? { href: country.to }
                : {}
              
              const cardContent = (
                <>
                  <div style={{ height: '200px', position: 'relative', overflow: 'hidden' }}>
                    {country.img
                      ? <img src={country.img} alt={country.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: isAvailable ? 'transform 0.6s ease' : 'none' }} onMouseEnter={e => isAvailable && (e.currentTarget.style.transform = 'scale(1.07)')} onMouseLeave={e => isAvailable && (e.currentTarget.style.transform = 'scale(1)')} />
                      : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #0c1f32, #0369a1)' }} />
                    }
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)' }} />
                    {!isAvailable && (
                      <>
                        <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '5px 12px', display: 'flex', alignItems: 'center', gap: '4px', zIndex: 10 }}>
                          <span style={{ color: 'white', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.05em' }}>COMING SOON</span>
                        </div>
                        <div className="ar-country-card-coming-soon-overlay">
                          <div className="ar-country-card-coming-soon-text">Coming Soon</div>
                        </div>
                      </>
                    )}
                  </div>
                  <div style={{ padding: '20px 24px' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px' }}>{country.name}</h3>
                    {country.desc && <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62, marginBottom: '16px' }}>{country.desc}</p>}
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: isAvailable ? '#0369a1' : '#999', fontWeight: 700, fontSize: '0.82rem', padding: '6px 14px', borderRadius: '9999px', background: isAvailable ? '#eff6ff' : '#f0f0f0', border: isAvailable ? '1.5px solid #bfdbfe' : '1.5px solid #ddd', pointerEvents: 'none' }}>
                      {isAvailable ? `Explore ${country.name}` : 'Coming Soon'} {isAvailable && <ArrowRight size={13} />}
                    </div>
                  </div>
                </>
              )

              return (
                <CardTag key={i} {...cardProps} className={`reveal-item ar-card ${!isAvailable ? 'ar-country-coming-soon' : ''}`} style={{ textDecoration: 'none', cursor: isAvailable ? 'pointer' : 'default' }}>
                  {cardContent}
                </CardTag>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Plan Your {regionName} Journey</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Become a member to unlock exclusive pricing and private tours.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
              Become a Member <ArrowRight size={15} />
            </Link>
            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
              Custom Tour Request
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default AfricaRegionPage
