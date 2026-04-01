import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Clock, DollarSign } from 'lucide-react'
import Footer from '../../../components/Footer'
import { useToursByRegion, useRegions, useCountriesByRegion } from '../../../hooks/useConvex'
import useReveal from '../../../hooks/useReveal'

const FONT = "'Inter', system-ui, sans-serif"

// African countries with their subdomain paths and images
const AFRICA_COUNTRIES = [
  { name: 'Rwanda', slug: 'rwanda', img: '/images/Rwanda.jpg', desc: 'Land of a thousand hills — gorillas, culture, and breathtaking landscapes.' },
  { name: 'Kenya', slug: 'kenya', img: '/images/Kenya.jpg', desc: 'Safari capital of the world — the Maasai Mara, Amboseli, and coastal paradise.' },
  { name: 'Tanzania', slug: 'tanzania', img: '/images/Tanzania.jpg', desc: 'Serengeti, Kilimanjaro, and Zanzibar — Africa\'s crown jewel.' },
  { name: 'Ghana', slug: 'ghana', img: '/images/Ghana.jpg', desc: 'Gateway to West Africa — rich history, vibrant culture, and warm hospitality.' },
  { name: 'South Africa', slug: 'south-africa', img: '/images/Southafrica.jpg', desc: 'The Rainbow Nation — Cape Town, Kruger, and world-class wine country.' },
  { name: 'Morocco', slug: 'morocco', img: '/images/Morroco.jpg', desc: 'Where the Sahara meets the Atlantic — ancient medinas and golden dunes.' },
]

const Africa = () => {
  useReveal()
  const regions = useRegions('active') ?? []
  const africaRegion = regions.find(r => r.name?.toLowerCase().includes('africa'))
  const tours = useToursByRegion(africaRegion?._id) ?? []
  const countries = useCountriesByRegion(africaRegion?._id) ?? []

  // Merge Convex countries with static display data
  const displayCountries = AFRICA_COUNTRIES.map(ac => {
    const convexCountry = countries.find(c => c.name?.toLowerCase() === ac.name.toLowerCase())
    return { ...ac, convexId: convexCountry?._id }
  })

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>

      {/* HERO — parallax fixed background */}
      <section style={{
        height: '100vh',
        minHeight: '600px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/images/thomas-bennie-1jlJrr4XGkU-unsplash.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          opacity: 0.85
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.45) 0%, rgba(3,105,161,0.35) 60%, rgba(14,165,233,0.2) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 24px', maxWidth: '800px' }}>
          <span style={{ display: 'inline-block', padding: '6px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '20px', fontFamily: FONT }}>
            Explore the Continent
          </span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 900, color: 'white', lineHeight: 1.05, letterSpacing: '-0.03em', fontFamily: FONT, marginBottom: '20px', textShadow: '0 2px 12px rgba(0,0,0,0.3)' }}>
            Discover Africa
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'rgba(255,255,255,0.88)', fontFamily: FONT, fontWeight: 400, lineHeight: 1.6, marginBottom: '36px', maxWidth: '600px', margin: '0 auto 36px' }}>
            The world's most diverse continent — from the Sahara to the Serengeti, ancient kingdoms to modern cities. Explore curated tours across Africa's most extraordinary destinations.
          </p>
          <a
            href="#countries"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 700, fontSize: '1rem', fontFamily: FONT, textDecoration: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.2)', transition: 'transform 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Explore Countries <ArrowRight style={{ width: '18px', height: '18px' }} />
          </a>
        </div>
      </section>

      {/* COUNTRIES SECTION */}
      <section id="countries" style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, marginBottom: '12px', letterSpacing: '-0.03em' }}>
              African Destinations
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: FONT, maxWidth: '560px', margin: '0 auto', lineHeight: 1.6 }}>
              Click on a country to explore its tours, landscapes, and travel experiences.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {displayCountries.map(country => (
              <Link
                key={country.slug}
                to={`/subdomains/africa/${country.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', display: 'block', borderRadius: '20px', overflow: 'hidden', background: 'white', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.08)', transition: 'transform 0.25s, box-shadow 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.18)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.08)' }}
              >
                <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                  <img src={country.img} alt={country.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)' }} />
                  <div style={{ position: 'absolute', bottom: '14px', left: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin style={{ width: '14px', height: '14px', color: 'white' }} />
                    <span style={{ color: 'white', fontSize: '0.8rem', fontWeight: 600, fontFamily: FONT }}>Africa</span>
                  </div>
                </div>
                <div style={{ padding: '20px 22px 22px' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '8px', letterSpacing: '-0.02em' }}>{country.name}</h3>
                  <p style={{ fontSize: '0.9rem', color: '#587089', fontFamily: FONT, lineHeight: 1.55, marginBottom: '16px' }}>{country.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#0369a1', fontWeight: 700, fontSize: '0.875rem', fontFamily: FONT }}>
                    Explore {country.name} <ArrowRight style={{ width: '14px', height: '14px' }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TOURS FROM CONVEX */}
      {tours.length > 0 && (
        <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, marginBottom: '48px', textAlign: 'center', letterSpacing: '-0.03em' }}>
              Featured African Tours
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {tours.slice(0, 6).map(tour => (
                <div key={tour._id} style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', transition: 'transform 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <div style={{ height: '160px', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', position: 'relative', overflow: 'hidden' }}>
                    {tour.imageUrl && (
                      <img src={tour.imageUrl} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
                    )}
                  </div>
                  <div style={{ padding: '18px 20px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, marginBottom: '8px' }}>{tour.name}</h3>
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '14px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#587089', fontFamily: FONT }}>
                        <Clock style={{ width: '12px', height: '12px' }} />{tour.durationDays} days
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#587089', fontFamily: FONT }}>
                        <DollarSign style={{ width: '12px', height: '12px' }} />From ${tour.price}
                      </span>
                    </div>
                    <Link to={`/tours`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontSize: '0.8rem', fontWeight: 700, fontFamily: FONT, textDecoration: 'none' }}>
                      View Tour <ArrowRight style={{ width: '12px', height: '12px' }} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 900, color: 'white', fontFamily: FONT, marginBottom: '16px', letterSpacing: '-0.03em' }}>
          Ready to Explore Africa?
        </h2>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.85)', fontFamily: FONT, marginBottom: '36px', maxWidth: '500px', margin: '0 auto 36px' }}>
          Join Forever Young Tours for curated African experiences that go beyond tourism.
        </p>
        <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 700, fontSize: '1rem', fontFamily: FONT, textDecoration: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
          Become a Member <ArrowRight style={{ width: '18px', height: '18px' }} />
        </Link>
      </section>

      <Footer />
    </div>
  )
}

export default Africa
