import React, { useState, useEffect, useRef } from 'react'
import LoadingSpinner from '../components/LoadingSpinner'
import { useFeaturedTours, useFeaturedCountries, useRegionsWithCountries } from '../hooks/useConvex'
import FeaturedDestination from '../components/FeaturedDestination'
import SearchBar from '../components/SearchBar'
import FeaturedOpportunities from '../components/FeaturedOpportunities'
import { CheckCircle, Zap, Globe, Star, ArrowRight, Briefcase, Lightbulb, Users, TrendingUp, MapPin, Clock } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'

const SLUG_MAP = {
  'Rwanda': 'discover-rw', 'Kenya': 'discover-ke', 'Ghana': 'discover-gh',
  'Morocco': 'discover-ma', 'Tanzania': 'discover-tz', 'South Africa': 'discover-za',
  'Uganda': 'discover-ug', 'Nigeria': 'discover-ng', 'Egypt': 'discover-eg',
  'Africa': 'africa', 'Caribbean': 'caribbean', 'Europe': 'europe',
  'Asia': 'asia', 'North America': 'north-america', 'South America': 'south-america',
  'Oceania': 'oceania',
}
const COUNTRY_SLUGS = new Set(['discover-rw','discover-ke','discover-gh','discover-ma','discover-tz','discover-za','discover-ug','discover-ng','discover-eg'])

const getDestinationHref = (name) => {
  const slug = SLUG_MAP[name]
  if (!slug) return `/tours`
  const isLocalDev = typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(window.location.hostname))
  if (isLocalDev) return COUNTRY_SLUGS.has(slug) ? `/subdomains/country/${slug}` : `/discover/${slug}`
  const parts = window.location.hostname.split('.')
  const base = parts.length >= 2 ? parts.slice(-2).join('.') : 'iforeveryoungtours.com'
  return `https://${slug}.${base}`
}

const Home = () => {
  const featuredToursRaw = useFeaturedTours()
  const featuredTours = featuredToursRaw ?? []
  const featuredCountries = useFeaturedCountries() ?? []
  const regionsWithCountries = useRegionsWithCountries('active') ?? []
  const [selectedRegion, setSelectedRegion] = useState('Africa')
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [heroImageIndex, setHeroImageIndex] = useState(0)
  const [heroVideoReady, setHeroVideoReady] = useState(false)
  const heroVideoRef = useRef(null)

  useEffect(() => {
    const vid = heroVideoRef.current
    if (!vid) return

    const finishReady = () => setHeroVideoReady(true)
    const tryPlay = async () => {
      try {
        vid.currentTime = 0
        await vid.play()
      } catch (err) {
        // Autoplay may fail in some environments; proceed to show the ready state anyway.
      } finally {
        finishReady()
      }
    }

    if (vid.readyState >= 2) {
      tryPlay()
    } else {
      vid.addEventListener('loadeddata', tryPlay, { once: true })
      vid.addEventListener('canplay', finishReady, { once: true })
    }

    return () => {
      vid.removeEventListener('loadeddata', tryPlay)
      vid.removeEventListener('canplay', finishReady)
    }
  }, [])

  const carouselImages = [
    'eva-darron-oCdVtGFeDC0-unsplash.jpg',
    'karl-paul-baldacchino-88GJt1cCKKs-unsplash.jpg',
    'justin-lane-fzsJesR92jE-unsplash.jpg'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const featuredTabs = [
    { label: 'North', value: 'Africa' },
    { label: 'Central', value: 'Caribbean' },
    { label: 'South', value: 'Americas' },
    { label: 'East', value: 'Asia' },
    { label: 'North East', value: 'Europe' },
    { label: 'West', value: 'Middle East' },
  ]

  const regions = ['Africa', 'Caribbean', 'Europe', 'Asia', 'Middle East', 'Americas']

  const tourCategories = [
    { title: 'Adventure Tours', value: 'adventure_tours', desc: 'Explore the world\'s most breathtaking landscapes through curated adventure experiences.', img: 'Adventure Tours.jpg' },
    { title: 'Agro Tours', value: 'agro_tours', desc: 'Discover agricultural innovation, agribusiness opportunities, and sustainable practices.', img: 'agro.jpg' },
    { title: 'City Breaks', value: 'city_break_tours', desc: 'Experience the energy of global cities through curated short-stay experiences.', img: 'city breaks.jpg' },
    { title: 'Cultural Exchanges', value: 'cultural_tours', desc: 'Engage deeply with local communities, traditions, and heritage.', img: 'cultural exchange.jpg' },
    { title: 'Sports Tourism', value: 'sports_tours', desc: 'Travel around global sporting events, training camps, and competitions.', img: 'sagar-kulkarni-2Pi3Tj8o7II-unsplash.jpg' },
    { title: 'Conferences & Expos', value: 'conference_tours', desc: 'Participate in international trade shows, exhibitions, and business summits.', img: 'Conferences & Expos.jpg' },
    { title: 'Cruises', value: 'cruises_tours', desc: 'Luxury and experiential journeys across oceans, rivers, and coastal regions.', img: 'Cruises.jpg' },
    { title: 'Motorcoach Tours', value: 'motorcoach_tours', desc: 'Structured group travel across multiple destinations.', img: 'motorcoach tours (2).jpg' },
    { title: 'Rail Tours', value: 'rail_tours', desc: 'Scenic and immersive journeys by rail.', img: 'Rail Tours.jpg' }
  ]

  const whyChooseUs = [
    { title: 'Trade', desc: 'Access international markets, connect with global suppliers, and expand your business network across continents', img: 'wolfgang-weiser-V7mYpUD1q3o-unsplash.jpg', href: '/solutions/trade' },
    { title: 'Business Opportunities', desc: 'Discover vetted partnerships, enterprise collaborations, and growth strategies through immersive business travel', img: 'charles-forerunner-3fPXt37X6UQ-unsplash.jpg', href: '/solutions/business-opportunities' },
    { title: 'Investment', desc: 'Evaluate real estate, project funding, and portfolio opportunities while experiencing destinations firsthand', img: 'aidan-tottori-J-38P6-oIeQ-unsplash.jpg', href: '/solutions/investment' },
    { title: 'Manufacturing', desc: 'Explore production facilities, meet suppliers, and develop manufacturing partnerships with premium quality assurance', img: 'ant-rozetsky-SLIFI67jv5k-unsplash.jpg', href: '/solutions/manufacturing' },
    { title: 'Careers', desc: 'Network with global professionals, attend conferences, and unlock international career advancement opportunities', img: 'alex-kotliarskyi-QBpZGqEMsKg-unsplash.jpg', href: '/careers' },
    { title: 'Partnerships', desc: 'Build strategic alliances with world-class brands, destinations, and service providers to grow together globally', img: 'rock-staar-NzIV4vOBA7s-unsplash.jpg', href: '/partnerships' }
  ]

  const testimonials = [
    { name: 'Aline M.', country: 'Rwanda', trip: 'Rwanda Signature Circuit', quote: 'Perfectly organized and deeply meaningful. Every detail was handled with care — from the gorilla trekking permits to the lodge transfers. I felt supported the entire journey and came home a different person.', rating: 5 },
    { name: 'David K.', country: 'United Kingdom', trip: 'Morocco Cultural Journey', quote: 'Culture, comfort, and a smooth itinerary. The guides were exceptional — knowledgeable, warm, and genuinely passionate about sharing their country. Exactly what I wanted from a premium travel experience.', rating: 5 },
    { name: 'Sophie T.', country: 'United States', trip: 'Caribbean Cruise Escape', quote: 'Effortless luxury from start to finish. The planning was flawless, the community of fellow travelers was incredible, and the destinations exceeded every expectation. Already planning my next trip.', rating: 5 }
  ]

  const economicGatewayItems = [
    { title: 'Trade Opportunities', desc: 'Connect with global suppliers and markets', icon: Briefcase },
    { title: 'Investment Opportunities', desc: 'Access vetted investment projects', icon: TrendingUp },
    { title: 'Manufacturing Partnerships', desc: 'Identify production opportunities', icon: Lightbulb },
    { title: 'Business Expansion', desc: 'Enter new markets through our networks', icon: Users }
  ]

  return (
    <div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes spin {
          from { transform: rotate(34deg); }
          to { transform: rotate(394deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInOut {
          0% { opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { opacity: 0; }
        }
        .carousel-image {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          animation: fadeInOut 4s ease-in-out infinite;
        }
        .carousel-image.active {
          animation: fadeInOut 4s ease-in-out;
        }
        .home-hero-content {
          padding-top: calc(5rem - 20px);
          padding-left: 60px;
          padding-right: 60px;
          display: flex;
          align-items: center;
          gap: 60px;
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
        }
        /* iPad / medium screens: show smaller circle, reduce padding */
        @media (max-width: 1280px) {
          .home-hero-content {
            padding-left: 40px !important;
            padding-right: 40px !important;
            gap: 40px !important;
          }
          /* Show circle on iPad range but smaller */
          .hero-circle { display: flex !important; }
          .hero-circle-inner { width: 220px !important; height: 220px !important; }
        }
        /* Tablet portrait */
        @media (max-width: 1024px) {
          .home-hero-content {
            padding-left: 32px !important;
            padding-right: 32px !important;
            gap: 32px !important;
          }
          .hero-circle { display: flex !important; }
          .hero-circle-inner { width: 180px !important; height: 180px !important; }
        }
        /* Mobile landscape / small tablet */
        @media (max-width: 768px) {
          .home-hero-content {
            padding-top: calc(5.5rem + 12px) !important;
            padding-left: 20px !important;
            padding-right: 20px !important;
            flex-direction: column !important;
            gap: 24px !important;
            align-items: flex-start !important;
          }
          .hero-circle { display: none !important; }
        }
        /* Small phones */
        @media (max-width: 480px) {
          .home-hero-content {
            padding-top: calc(5rem + 8px) !important;
            padding-left: 16px !important;
            padding-right: 16px !important;
            align-items: center !important;
            text-align: center !important;
          }
          .home-hero-content > div {
            text-align: center !important;
            width: 100% !important;
          }
          .home-hero-content h1 {
            text-align: center !important;
          }
          .home-hero-content p {
            text-align: center !important;
          }
          .hero-circle { display: none !important; }
          .hero-btns {
            justify-content: center !important;
          }
        }
        /* Responsive hero height
           border-box is global via Tailwind preflight, so height includes paddingTop.
           marginTop:-64px + height:calc(100vh+64px) = section fills exactly 0 to 100vh.
        */
        .home-hero-section {
          height: calc(100vh + 64px);
          min-height: 764px;
        }
        /* Nest Hub (1024x600) */
        @media (max-width: 1024px) and (max-height: 600px) {
          .home-hero-section {
            height: calc(100vh + 64px) !important;
            min-height: 664px !important;
          }
          .home-hero-content {
            padding-top: calc(4rem + 8px) !important;
          }
          .home-hero-content h1 {
            font-size: 1.5rem !important;
            margin-bottom: 0.75rem !important;
          }
          .home-hero-content p {
            font-size: 0.85rem !important;
            margin-bottom: 1rem !important;
          }
        }
        @media (max-width: 1024px) {
          .home-hero-section {
            height: calc(85vh + 64px) !important;
            min-height: 664px !important;
          }
        }
        @media (max-width: 768px) {
          .home-hero-section {
            height: calc(80vh + 64px) !important;
            min-height: 614px !important;
          }
        }
        @media (max-width: 640px) {
          .home-hero-section {
            height: calc(75vh + 64px) !important;
            min-height: 564px !important;
          }
        }
        @media (max-width: 480px) {
          .home-hero-section {
            height: calc(70vh + 64px) !important;
            min-height: 544px !important;
          }
        }
        @media (max-width: 380px) {
          .home-hero-section {
            height: calc(68vh + 64px) !important;
            min-height: 514px !important;
          }
        }
      `}</style>
      
      {/* HERO SECTION - FULL BLEED WITH VIDEO */}
      <section className="home-hero-section" style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        marginTop: '-64px',
        paddingTop: '64px',
        backgroundImage: 'url(/images/nathalie-lays-746phvt-D9w-unsplash.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        borderRadius: '0 0 40px 40px',
        overflow: 'hidden',
      }}>
        {/* HERO VIDEO BACKGROUND */}
        <video
          key="hero-video"
          autoPlay
          muted
          playsInline
          preload="auto"
          loop
          ref={heroVideoRef}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1,
            opacity: heroVideoReady ? 1 : 0,
            transition: 'opacity 0.35s ease-in',
            backgroundColor: 'transparent'
          }}
        >
          <source src="https://foreveryoung-assets.s3.eu-north-1.amazonaws.com/video/Beauty-is-Africa.mp4" type="video/mp4" />
        </video>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.25) 0%, rgba(3,105,161,0.2) 60%, rgba(14,165,233,0.15) 100%)', zIndex: 2, opacity: 1, transition: 'opacity 0.15s ease-in' }} />

        <div className="home-hero-content relative z-10" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ flex: '1', minWidth: 0, textAlign: 'left' }}>
            <h1
              className="font-black text-white leading-tight mb-6"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
                lineHeight: '1.2',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                fontWeight: 900,
                wordSpacing: '0.1em'
              }}
            >
              <span style={{ fontWeight: 300, letterSpacing: '0.04em', fontFamily: "'Copperplate Light', 'Copperplate Gothic Light', 'Copperplate', sans-serif" }}>Discover</span> <span style={{ fontWeight: 700 }}>The World</span>
            </h1>
            <p
              className="text-white mb-6 leading-relaxed"
              style={{
                fontSize: '1.05rem',
                color: 'rgba(255, 255, 255, 0.92)',
                lineHeight: '1.6',
                textShadow: '0 1px 4px rgba(0, 0, 0, 0.2)',
                fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                fontWeight: 500
              }}
            >
              Explore Africa's savannas, the Caribbean's turquoise shores, Asia's ancient temples, Europe's storybook villages, the Americas' wild frontiers, and the unmapped wonders beyond.
            </p>
            

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'nowrap', justifyContent: 'flex-start' }} className="hero-btns">
              <a
                href="/discover/africa"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  borderRadius: '9999px',
                  color: 'white',
                  fontWeight: 700,
                  transition: 'all 0.2s',
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)',
                  fontSize: 'clamp(0.75rem, 2vw, 0.95rem)',
                  padding: 'clamp(9px, 2vw, 12px) clamp(16px, 3vw, 24px)',
                  whiteSpace: 'nowrap',
                  textDecoration: 'none'
                }}
              >
                Discover Destinations
                <ArrowRight style={{ width: '16px', height: '16px' }} />
              </a>
              <a
                href="/membership"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  borderRadius: '9999px',
                  fontWeight: 700,
                  transition: 'all 0.2s',
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: '2px solid rgba(255, 255, 255, 0.4)',
                  color: 'white',
                  fontSize: 'clamp(0.75rem, 2vw, 0.95rem)',
                  padding: 'clamp(9px, 2vw, 12px) clamp(16px, 3vw, 24px)',
                  whiteSpace: 'nowrap',
                  textDecoration: 'none'
                }}
              >
                Join Our Community
                <ArrowRight style={{ width: '16px', height: '16px' }} />
              </a>
            </div>
          </div>

          {/* CIRCLE ANIMATION — visible on tablet+ (hidden on phones via CSS) */}
          <div className="hero-circle flex-1 flex justify-center items-center" style={{ animation: 'float 3s ease-in-out infinite' }}>
            <div className="hero-circle-inner" style={{
              position: 'relative',
              width: '360px',
              height: '360px',
              flexShrink: 0
            }}>
              {/* Outer spinning ring */}
              <div style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                border: '2px solid rgba(255,255,255,0.15)',
                borderTop: '2px solid rgba(255,255,255,0.85)',
                borderRight: '2px solid rgba(255,255,255,0.55)',
                animation: 'spin 8s linear infinite'
              }}>
                {/* Orbiting dot - right */}
                <div style={{
                  position: 'absolute',
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 100%)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
                  right: '-22px',
                  top: 'calc(50% - 22px)'
                }}></div>
                {/* Orbiting dot - top */}
                <div style={{
                  position: 'absolute',
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 100%)',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                  top: '-15px',
                  left: 'calc(50% - 15px)'
                }}></div>
              </div>
              {/* Second inner ring */}
              <div style={{
                position: 'absolute',
                inset: '40px',
                borderRadius: '50%',
                border: '1.5px solid rgba(255,255,255,0.25)',
                borderBottom: '1.5px solid rgba(255,255,255,0.7)',
                animation: 'spin 5s linear infinite reverse'
              }}>
                <div style={{
                  position: 'absolute',
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.8)',
                  bottom: '-11px',
                  left: 'calc(50% - 11px)'
                }}></div>
              </div>
              {/* Inner filled circle */}
              <div style={{
                position: 'absolute',
                inset: '90px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.08) 100%)',
                border: '1px solid rgba(255,255,255,0.3)'
              }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO SECTION - SPLIT LAYOUT */}
      <section className="py-24 px-6 reveal-section" style={{ background: '#ffffff' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* LEFT SIDE - TEXT CONTENT */}
            <div className="reveal-item">
              <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.1, letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '24px' }}>
                Premium Travel Experiences Designed for You
              </h2>
              
              <div style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', lineHeight: 1.8, marginBottom: '16px' }}>
                <p style={{ marginBottom: '16px' }}>
                 Forever Young Tours provides premium, curated travel through exclusive partnerships with elite resorts and vetted global destinations. Their expert team handles all logistics and personalized itineraries, ensuring a seamless experience for luxury, culture, or business travel. By blending high-end comfort with authentic exploration, they remove the stress of planning so you can focus on making memories and unlocking new opportunities.
                </p>
              </div>
            </div>

            {/* RIGHT SIDE - IMAGE CAROUSEL */}
            <div className="reveal-item">
              <div className="rounded-3xl overflow-hidden group transition-all hover:shadow-2xl relative" style={{ boxShadow: '0 10px 40px rgba(14, 165, 233, 0.12)', height: '400px' }}>
                {carouselImages.map((img, idx) => (
                  <img
                    key={idx}
                    src={`/images/${img}`}
                    alt={`Premium Travel Experience ${idx + 1}`}
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: currentImageIndex === idx ? 1 : 0,
                      transition: 'opacity 1s ease-in-out',
                      borderRadius: '24px'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOUR CATEGORIES SECTION - HORIZONTAL CAROUSEL */}
      <section className="py-24 px-0 reveal-section" style={{ background: 'linear-gradient(160deg, #f0f9ff 0%, #dbeafe 100%)', overflow: 'hidden' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
              Tour Categories
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6 }}>
              Explore our carefully curated selection of travel experiences
            </p>
          </div>
        </div>

        {/* Carousel */}
        {(() => {
          const [catIdx, setCatIdx] = React.useState(0)
          const [visibleCount, setVisibleCount] = React.useState(3)

          React.useEffect(() => {
            const update = () => {
              if (window.innerWidth < 480) setVisibleCount(1)
              else if (window.innerWidth < 768) setVisibleCount(2)
              else setVisibleCount(3)
            }
            update()
            window.addEventListener('resize', update)
            return () => window.removeEventListener('resize', update)
          }, [])

          const maxIdx = tourCategories.length - visibleCount
          const canPrev = catIdx > 0
          const canNext = catIdx < maxIdx
          return (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setCatIdx(i => Math.max(0, i - 1))}
                disabled={!canPrev}
                style={{ position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, width: '40px', height: '40px', borderRadius: '50%', background: canPrev ? 'white' : 'rgba(255,255,255,0.5)', border: '2px solid rgba(14,165,233,0.2)', boxShadow: '0 4px 16px rgba(0,0,0,0.12)', cursor: canPrev ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <svg width="16" height="16" fill="none" stroke={canPrev ? '#0369a1' : '#94a3b8'} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button
                onClick={() => setCatIdx(i => Math.min(maxIdx, i + 1))}
                disabled={!canNext}
                style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, width: '40px', height: '40px', borderRadius: '50%', background: canNext ? 'white' : 'rgba(255,255,255,0.5)', border: '2px solid rgba(14,165,233,0.2)', boxShadow: '0 4px 16px rgba(0,0,0,0.12)', cursor: canNext ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: canNext ? 'auto' : 'none' }}
              >
                <svg width="16" height="16" fill="none" stroke={canNext ? '#0369a1' : '#94a3b8'} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
              </button>
              <div style={{ overflow: 'hidden', padding: '0 56px' }}>
                <div style={{ display: 'flex', gap: '16px', transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)', transform: `translateX(calc(-${catIdx} * (100% / ${visibleCount} + 16px / ${visibleCount})))` }}>
                  {tourCategories.map((category, i) => (
                    <div
                      key={i}
                      className="group cursor-pointer"
                      onClick={() => window.location.href = `/tours?category=${category.value}`}
                      style={{ flex: `0 0 calc(${100 / visibleCount}% - ${16 * (visibleCount - 1) / visibleCount}px)`, minWidth: 0 }}
                    >
                      <div className="rounded-2xl overflow-hidden transition-all duration-500" style={{ boxShadow: '0 8px 24px rgba(14,165,233,0.08)', height: visibleCount === 1 ? '340px' : '300px', position: 'relative' }}>
                        <img src={`/images/${category.img}`} alt={category.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)' }} />
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 16px' }}>
                          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'white', fontFamily: 'Inter, sans-serif', marginBottom: '6px', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>{category.title}</h3>
                          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.85)', fontFamily: 'Inter, sans-serif', lineHeight: 1.5 }}>{category.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })()}
      </section>

      {/* WHY FOREVER YOUNG TOURS SECTION - UNIQUE SPLIT DESIGN */}
      <section className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(160deg, #f0fdf4 0%, #dcfce7 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.1, letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
              Why Choose Forever Young Tours?
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6, maxWidth: '600px', margin: '0 auto' }}>
              Discover the unique advantages that set us apart in global travel experiences
            </p>
          </div>

          {/* 3-col card grid — same structure as Featured Tours cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-section">
            {whyChooseUs.map((reason, idx) => (
              <div
                key={idx}
                className="reveal-item group"
                style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 44px rgba(14,165,233,0.16)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}
              >
                {/* Image */}
                <div style={{ height: '185px', position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={`/images/${reason.img}`}
                    alt={reason.title}
                    className="group-hover:scale-105 transition-transform duration-500"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.25) 0%,transparent 60%)' }} />
                </div>
                {/* Body */}
                <div style={{ padding: '20px 22px 22px' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', lineHeight: 1.35, fontFamily: 'Inter, sans-serif' }}>{reason.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.58, marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
                    {reason.desc}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <Link
                      to={reason.href}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', fontFamily: 'Inter, sans-serif' }}
                    >
                      Explore <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS SECTION */}
      <section className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-7xl mx-auto">

          {/* SECTION HEADER */}
          <div className="text-center mb-14 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>Featured Destinations</h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, maxWidth: '700px', margin: '0 auto' }}>Explore handpicked destinations across Africa and beyond, curated for unforgettable adventures</p>
          </div>

          {/* Region Tabs — pill bar with underline active indicator */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '48px' }} className="reveal-item">
            <div style={{ display: 'inline-flex', background: 'white', borderRadius: '9999px', padding: '6px 8px', boxShadow: '0 2px 16px rgba(14,165,233,0.10)', border: '1px solid rgba(14,165,233,0.12)', gap: '2px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {featuredTabs.map(tab => {
                const isActive = selectedRegion === tab.value
                return (
                  <button
                    key={tab.value}
                    onClick={() => setSelectedRegion(tab.value)}
                    style={{
                      position: 'relative',
                      padding: '8px 22px',
                      borderRadius: '9999px',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 'clamp(0.78rem, 2vw, 0.9rem)',
                      fontWeight: isActive ? 700 : 500,
                      cursor: 'pointer',
                      border: 'none',
                      background: 'transparent',
                      color: isActive ? '#0369a1' : '#374151',
                      transition: 'color 0.2s',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {tab.label}
                    {isActive && (
                      <span style={{ position: 'absolute', bottom: '2px', left: '50%', transform: 'translateX(-50%)', width: '28px', height: '3px', borderRadius: '9999px', background: 'linear-gradient(90deg, #0ea5e9, #0369a1)', display: 'block' }} />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Country Cards */}
          {(() => {
            const FONT = "'Inter', system-ui, sans-serif"

            const staticCountries = {
              Africa: [
                { name: 'Rwanda',       img: 'Rwanda.jpg',      desc: 'Land of a thousand hills — gorillas, culture, and breathtaking landscapes.', href: '/subdomains/country/discover-rw' },
                { name: 'Kenya',        img: 'Kenya.jpg',       desc: 'Safari capital of the world — the Maasai Mara and coastal paradise.', href: '/subdomains/country/discover-ke' },
                { name: 'Ghana',        img: 'Ghana.jpg',       desc: 'Gateway to West Africa — rich history, vibrant culture, warm hospitality.', href: '/subdomains/country/discover-gh' },
                { name: 'Morocco',      img: 'Morroco.jpg',     desc: 'Where the Sahara meets the Atlantic — ancient medinas and golden dunes.', href: '/subdomains/country/discover-ma' },
                { name: 'Tanzania',     img: 'tanzania.jpg',    desc: 'Serengeti, Kilimanjaro, and Zanzibar — Africa\'s crown jewel.', href: '/subdomains/country/discover-tz' },
              ],
              Caribbean: [
                { name: 'Jamaica',         img: 'jamaica.jpg',         desc: 'Reggae rhythms, Blue Mountains, and white-sand beaches at Negril and Montego Bay.', href: '/discover/caribbean' },
                { name: 'Barbados',        img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80', desc: 'Sophisticated island charm — coral-fringed beaches, rum distilleries, and vibrant culture.', href: '/discover/caribbean' },
                { name: 'The Bahamas',     img: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80', desc: '700+ islands of crystal-clear turquoise water, friendly sharks, and world-class diving.', href: '/discover/caribbean' },
                { name: 'Trinidad & Tobago', img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80', desc: 'Carnival capital — steelpan birthplace, leatherback turtles, and exotic birdlife.', href: '/discover/caribbean' },
                { name: 'Cuba',            img: 'https://images.unsplash.com/photo-1500759285222-a95626b934cb?auto=format&fit=crop&w=800&q=80', desc: 'Vintage cars, vibrant salsa, colonial Havana, and unspoiled beaches — unlike anywhere else.', href: '/discover/caribbean' },
                { name: 'St. Lucia',       img: 'omar-eagle-bG_xVUDGiQw-unsplash.jpg', desc: 'Dramatic Piton peaks, lush rainforest, volcanic beaches, and world-class honeymoon resorts.', href: '/discover/caribbean' },
              ],
              Europe: [
                { name: 'France',      img: '../images/paris.jpg', desc: 'From the Eiffel Tower to Provence lavender fields — romance, cuisine, and timeless elegance.', href: '/discover/europe' },
                { name: 'Italy',       img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80', desc: 'The Colosseum, the Amalfi Coast, Venetian canals, and the finest cuisine in the world.', href: '/discover/europe' },
                { name: 'Spain',       img: 'https://images.unsplash.com/photo-1543785734-4b6e564642f8?auto=format&fit=crop&w=800&q=80', desc: 'Flamenco, Gaudí, tapas culture, and sun-drenched beaches along the Costa del Sol.', href: '/discover/europe' },
                { name: 'Greece',      img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80', desc: 'Santorini sunsets, ancient Athens, turquoise Aegean waters, and 6,000 islands to discover.', href: '/discover/europe' },
                { name: 'Portugal',    img: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=800&q=80', desc: 'Fado music, azulejo tiles, golden Algarve beaches, and Europe\'s westernmost cliffs.', href: '/discover/europe' },
                { name: 'Switzerland', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80', desc: 'Alpine peaks, pristine lakes, chocolate, watches, and the world\'s most breathtaking train journeys.', href: '/discover/europe' },
              ],
              Asia: [
                { name: 'Japan',     img: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80', desc: 'Cherry blossoms, ancient temples, bullet trains, and the perfect blend of tradition and ultramodernity.', href: '/discover/asia' },
                { name: 'Thailand',  img: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80', desc: 'Golden temples, floating markets, tropical islands, and legendary street food culture.', href: '/discover/asia' },
                { name: 'India',     img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80', desc: 'The Taj Mahal, Rajasthani palaces, backwaters of Kerala, and a billion stories waiting to be discovered.', href: '/discover/asia' },
                { name: 'Vietnam',   img: 'https://images.unsplash.com/photo-1557750255-c76072a7aad1?auto=format&fit=crop&w=800&q=80', desc: 'Ha Long Bay limestone karsts, ancient Hoi An lantern town, and pho so good it changes your life.', href: '/discover/asia' },
                { name: 'Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', desc: 'Bali\'s rice terraces and temples, Komodo dragons, and 17,000 islands of tropical paradise.', href: '/discover/asia' },
              ],
              'Middle East': [
                { name: 'UAE',          img: '../images/UAE.jpg', desc: 'Dubai\'s futuristic skyline, Abu Dhabi\'s grand mosques, and luxury desert safari experiences.', href: '/discover/middle-east' },
                { name: 'Jordan',       img: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=800&q=80', desc: 'Petra\'s rose-red rock temples, Dead Sea float, Wadi Rum desert, and ancient biblical history.', href: '/discover/middle-east' },
                { name: 'Oman',         img: '../images/oman.jpg', desc: 'Dramatic desert landscapes, pristine beaches, ancient forts, and authentic Arabian hospitality.', href: '/discover/middle-east' },
                { name: 'Qatar',         img: '../images/qatar.jpg', desc: 'a wealthy, highly developed sovereign Arab state in West Asia, occupying a peninsula on the northeastern coast of the Arabian Peninsula.', href: '/discover/middle-east' },
                { name: 'Saudi Arabia', img: 'middleeast.jpg', desc: 'AlUla\'s ancient tombs, Red Sea diving, modern Riyadh, and the birthplace of Islam opening to tourism.', href: '/discover/middle-east' },
              ],
              Americas: [
                { name: 'United States', img: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=800&q=80', desc: 'From New York City to the Grand Canyon, Yellowstone to New Orleans — a continent within a country.', href: '/discover/north-america' },
                { name: 'Canada',        img: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80', desc: 'Banff\'s turquoise lakes, Niagara Falls, multicultural Toronto, and the Northern Lights in the Yukon.', href: '/discover/north-america' },
                { name: 'Mexico',        img: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80', desc: 'Ancient Mayan temples, Tulum beaches, vibrant Mexico City culture, and the world\'s best mezcal.', href: '/discover/north-america' },
                { name: 'Brazil',        img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80', desc: 'The Amazon rainforest, Rio Carnival, Iguazu Falls, and the world\'s most passionate football culture.', href: '/discover/south-america' },
                { name: 'Peru',          img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80', desc: 'Machu Picchu\'s lost citadel, the Sacred Valley, Lake Titicaca, and ancient Inca civilisation.', href: '/discover/south-america' },
                { name: 'Argentina',     img: 'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=800&q=80', desc: 'Patagonian glaciers, Buenos Aires tango, Mendoza wine country, and the dramatic Andes mountains.', href: '/discover/south-america' },
                { name: 'Colombia',      img: 'colombia.jpg', desc: 'Colonial Cartagena, coffee country highlands, emerald Caribbean coast, and vibrant salsa culture.', href: '/discover/south-america' },
                { name: 'Costa Rica',    img: 'lisanto-D-zjBZPoWGk-unsplash.jpg', desc: 'Pristine rainforests, incredible biodiversity, active volcanoes, and the world\'s happiest people.', href: '/discover/central-america' },
                { name: 'Panama',        img: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80', desc: 'The Panama Canal, San Blas Islands paradise, cloud forests, and vibrant Panama City skyline.', href: '/discover/central-america' },
              ],
            }

            const countries = staticCountries[selectedRegion] || []

            const CardContent = ({ country, titleSize = '1.25rem', showFullDesc = false }) => (
              <>
                <img
                  src={country.img?.startsWith('http') ? country.img : `/images/${country.img}`}
                  alt={country.name}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                {/* Gradient */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.12) 55%, transparent 100%)' }} />
                {/* Text */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 22px' }}>
                  <h3 style={{ fontSize: titleSize, fontWeight: 900, color: 'white', fontFamily: FONT, marginBottom: '6px', letterSpacing: '-0.02em', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                    {country.name}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.88)', fontFamily: FONT, lineHeight: 1.5, marginBottom: '14px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: showFullDesc ? 3 : 2, WebkitBoxOrient: 'vertical' }}>
                    {country.desc}
                  </p>
                  <a
                    href={country.href || getDestinationHref(country.name)}
                    onClick={e => e.stopPropagation()}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 16px', borderRadius: '9999px', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.35)', color: 'white', fontSize: '0.8rem', fontWeight: 700, fontFamily: FONT, textDecoration: 'none', transition: 'background 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.32)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
                  >
                    Explore
                    <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                  </a>
                </div>
              </>
            )

            // ALL REGIONS: featured (left tall) + 2x2 grid (right)
            const [featured, ...rest] = countries
            return (
              <>
                <style>{`
                  .region-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                  .region-right { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                  .region-featured { position: relative; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 32px rgba(0,0,0,0.14); grid-row: span 2; min-height: 540px; cursor: pointer; }
                  .region-small { position: relative; border-radius: 16px; overflow: hidden; box-shadow: 0 6px 20px rgba(0,0,0,0.12); height: 260px; cursor: pointer; }
                  @media (max-width: 640px) {
                    .region-grid { grid-template-columns: 1fr !important; }
                    .region-right { grid-template-columns: 1fr !important; }
                    .region-featured { min-height: 300px !important; grid-row: span 1 !important; }
                    .region-small { height: 220px !important; }
                  }
                  @media (max-width: 768px) and (min-width: 641px) {
                    .region-right { grid-template-columns: 1fr 1fr !important; }
                    .region-featured { min-height: 400px !important; }
                    .region-small { height: 200px !important; }
                  }
                `}</style>
                <div className="region-grid">
                  <div className="region-featured reveal-item group" onClick={() => featured.href && (window.location.href = featured.href)}>
                    <CardContent country={featured} titleSize="2rem" showFullDesc />
                  </div>
                  <div className="region-right">
                    {rest.slice(0, 4).map((country) => (
                      <div key={country.name} className="region-small reveal-item group" onClick={() => country.href && (window.location.href = country.href)}>
                        <CardContent country={country} titleSize="1.1rem" />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )
          })()}
        </div>
      </section>

      {/* FEATURED TOURS SECTION */}
      <section className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
              Featured Tours
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6 }}>
              Discover our most popular curated travel experiences and exclusive resort destinations
            </p>
          </div>
          
          {featuredTours === undefined ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '60px 20px' }}>
              <LoadingSpinner size="sm" text="Loading featured tours..." />
            </div>
          ) : featuredTours && Array.isArray(featuredTours) && featuredTours.length > 0 ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                {featuredTours.slice(0, 3).map((tour) => (
                  <TourCardHome key={tour._id || tour.id} tour={tour} />
                ))}
              </div>

              <div className="text-center">
                <a
                  href="/tours"
                  className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                    boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
                  }}
                >
                  Explore All Tours
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p style={{ fontSize: '1rem', color: '#587089', fontFamily: 'Inter, sans-serif', marginBottom: '16px' }}>
                No featured tours available at this time
              </p>
              <a
                href="/tours"
                className="inline-flex items-center gap-2 py-3 px-6 rounded-full text-white font-bold transition-all hover:shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)'
                }}
              >
                Browse All Tours
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* TESTIMONIALS SECTION — editorial, no cards */}
      <section className="py-24 px-6 reveal-section" style={{ background: '#ffffff', overflow: 'hidden' }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal-item" style={{ marginBottom: '64px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f0f9ff', color: '#0369a1', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '16px' }}>Traveler Reviews</span>
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '0', maxWidth: '520px' }}>
              Voices from the Journey
            </h2>
          </div>

          <style>{`
            .testimonial-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0; }
            .testimonial-item { padding: 0 40px 0 0; border-right: 1px solid #e5e7eb; }
            .testimonial-item:last-child { border-right: none; padding-right: 0; padding-left: 40px; }
            .testimonial-item:nth-child(2) { padding: 0 40px; }
            @media (max-width: 768px) {
              .testimonial-row { grid-template-columns: 1fr; gap: 48px; }
              .testimonial-item { border-right: none !important; border-bottom: 1px solid #e5e7eb; padding: 0 0 48px 0 !important; }
              .testimonial-item:last-child { border-bottom: none; padding-bottom: 0 !important; }
            }
          `}</style>

          <div className="testimonial-row reveal-section">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-item reveal-item">
                {/* Stars */}
                <div style={{ display: 'flex', gap: '3px', marginBottom: '20px' }}>
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} style={{ color: '#f59e0b', fill: '#f59e0b' }} />
                  ))}
                </div>
                {/* Quote mark */}
                <div style={{ fontSize: '4rem', lineHeight: 0.8, color: '#bae6fd', fontFamily: 'Georgia, serif', marginBottom: '16px', userSelect: 'none' }}>&ldquo;</div>
                {/* Quote text */}
                <p style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)', color: '#1e293b', lineHeight: 1.78, fontFamily: 'Inter, sans-serif', fontWeight: 400, marginBottom: '28px', fontStyle: 'italic' }}>
                  {t.quote}
                </p>
                {/* Divider */}
                <div style={{ width: '32px', height: '2px', background: 'linear-gradient(90deg, #0ea5e9, #0369a1)', borderRadius: '9999px', marginBottom: '16px' }} />
                {/* Author */}
                <div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: '0.95rem', color: '#0c1f32', marginBottom: '2px' }}>{t.name}</p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: '#0369a1', fontWeight: 600, marginBottom: '2px' }}>{t.trip}</p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>{t.country}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* READY TO EXPLORE SECTION - TEXT LEFT, IMAGE CARD RIGHT */}
      <section className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
            <div className="w-full lg:w-1/2" style={{ minWidth: 0 }}>
              <div style={{ maxWidth: '520px' }}>
                <h2 className="text-3xl lg:text-4xl font-black mb-5" style={{ fontFamily: 'Inter, sans-serif', color: '#0f172a', lineHeight: 1.1 }}>Ready to explore?</h2>
                <p className="text-base lg:text-lg opacity-95 mb-8" style={{ fontFamily: 'Inter, sans-serif', color: '#334155', lineHeight: 1.8 }}>
                  Discover how our curated travel experiences connect you to authentic destinations, memorable adventures, and powerful business opportunities — all in one seamless journey.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
                  <a
                    href="/membership"
                    className="inline-flex items-center justify-center gap-2 py-4 px-8 rounded-full font-bold text-base transition-all hover:-translate-y-0.5"
                    style={{
                      background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                      color: '#ffffff',
                      boxShadow: '0 12px 30px rgba(14, 165, 233, 0.25)'
                    }}
                  >
                    Become a Member
                  </a>
                  <a
                    href="/tours"
                    className="inline-flex items-center justify-center gap-2 py-4 px-8 rounded-full font-bold text-base transition-all hover:-translate-y-0.5"
                    style={{
                      background: 'rgba(255, 255, 255, 0.92)',
                      color: '#0f172a',
                      border: '2px solid rgba(14, 165, 233, 0.16)',
                      boxShadow: '0 10px 24px rgba(15, 23, 42, 0.08)'
                    }}
                  >
                    Explore Tours
                  </a>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 flex justify-end" style={{ minWidth: 0 }}>
              <div className="rounded-3xl overflow-hidden shadow-2xl" style={{ border: '2px solid rgba(14, 165, 233, 0.14)', background: '#ffffff', width: '100%', maxWidth: '560px', minHeight: '340px' }}>
                <img
                  src="/images/pietro-de-grandi-T7K4aEPoGGk-unsplash.jpg"
                  alt="Ready to Explore"
                  className="w-full h-full object-cover"
                  style={{ minHeight: '340px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const HFONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const detectBase64MimeHome = (b64) => {
  try {
    const head = atob(b64.slice(0, 16))
    if (head.startsWith('\x89PNG')) return 'image/png'
    if (head.startsWith('GIF8')) return 'image/gif'
    if (head.charCodeAt(0) === 0xFF && head.charCodeAt(1) === 0xD8) return 'image/jpeg'
  } catch { /* ignore */ }
  return 'image/jpeg'
}

const getImageSrcHome = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== 'string') return null
  if (imageUrl.startsWith('data:')) return imageUrl
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) return imageUrl
  if (imageUrl.startsWith('/') && /\.(jpe?g|png|gif|webp|svg|avif)(\?.*)?$/i.test(imageUrl)) return imageUrl
  if (imageUrl.length > 100) {
    const clean = imageUrl.replace(/^data:[^,]+,/, '')
    const mime = detectBase64MimeHome(clean)
    return `data:${mime};base64,${clean}`
  }
  return null
}

const TourCardHome = ({ tour }) => {
  const navigate = useNavigate()
  const imgSrc = getImageSrcHome(tour.imageUrl)

  return (
    <div
      style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease', cursor: 'pointer' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 44px rgba(14,165,233,0.16)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}
      onClick={() => navigate(`/tour/${tour._id}`)}
    >
      {/* Image */}
      <div style={{ height: '185px', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)', position: 'relative', overflow: 'hidden' }}>
        {imgSrc && (
          <img src={imgSrc} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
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
      {/* Body */}
      <div style={{ padding: '20px 22px 22px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', lineHeight: 1.35, fontFamily: HFONT }}>{tour.name}</h3>
        {tour.description && (
          <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.58, marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: HFONT }}>
            {tour.description}
          </p>
        )}
        <div style={{ display: 'flex', gap: '14px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {tour.durationDays && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: HFONT }}>
              <Clock size={12} style={{ color: '#0ea5e9' }} />{tour.durationDays} days
            </span>
          )}
          {tour.maxParticipants && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: HFONT }}>
              <Users size={12} style={{ color: '#0ea5e9' }} />Max {tour.maxParticipants}
            </span>
          )}
          {(tour.destinationCountry || tour.destination) && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: HFONT }}>
              <MapPin size={12} style={{ color: '#0ea5e9' }} />{tour.destinationCountry || tour.destination}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <button
            onClick={e => { e.stopPropagation(); navigate(`/tour/${tour._id}`) }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', fontFamily: HFONT }}
          >
            View <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
