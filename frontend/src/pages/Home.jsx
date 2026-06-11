import React, { useState, useEffect } from 'react'
import LoadingSpinner from '../components/LoadingSpinner'
import { useFeaturedTours, useFeaturedCountries, useRegionsWithCountries } from '../hooks/useConvex'
import FeaturedDestination from '../components/FeaturedDestination'
import { CheckCircle, Zap, Globe, Star, ArrowRight, Briefcase, Lightbulb, Users, TrendingUp, MapPin, Clock } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'

const SLUG_MAP = {
  'Rwanda': 'visit-rw', 'Kenya': 'visit-ke', 'Ghana': 'visit-gh',
  'Morocco': 'visit-ma', 'Tanzania': 'visit-tz', 'South Africa': 'visit-za',
  'Uganda': 'visit-ug', 'Nigeria': 'visit-ng', 'Egypt': 'visit-eg',
  'Africa': 'africa', 'Caribbean': 'caribbean', 'Europe': 'europe',
  'Asia': 'asia', 'North America': 'north-america', 'South America': 'south-america',
  'Oceania': 'oceania',
}
const COUNTRY_SLUGS = new Set(['visit-rw','visit-ke','visit-gh','visit-ma','visit-tz','visit-za','visit-ug','visit-ng','visit-eg'])

const getDestinationHref = (name) => {
  const slug = SLUG_MAP[name]
  if (!slug) return `/tours`
  const isLocalDev = typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(window.location.hostname))
  if (isLocalDev) return COUNTRY_SLUGS.has(slug) ? `/subdomains/country/${slug}` : `/subdomains/${slug}`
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

  const heroImages = [
    'nathalie-lays-746phvt-D9w-unsplash.jpg',
    'aj-robsin-BuQ1RZckYW4-unsplash.jpg',
    'tholaal-mohamed-0VGDSqt_-Ew-unsplash.jpg',
  ]

  const carouselImages = [
    'eva-darron-oCdVtGFeDC0-unsplash.jpg',
    'karl-paul-baldacchino-88GJt1cCKKs-unsplash.jpg',
    'justin-lane-fzsJesR92jE-unsplash.jpg'
  ]

  useEffect(() => {
    const heroInterval = setInterval(() => {
      setHeroImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(heroInterval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const regions = ['Africa', 'Caribbean', 'Europe', 'Asia', 'Middle East', 'Americas']

  const tourCategories = [
    { title: 'Adventure Tours', value: 'adventure_tours', desc: 'Explore the world\'s most breathtaking landscapes through curated adventure experiences.', img: 'Adventure Tours.jpg' },
    { title: 'Agro Tours', value: 'agro_tours', desc: 'Discover agricultural innovation, agribusiness opportunities, and sustainable practices.', img: 'yann-jacobsen-LeUZdLMpGLA-unsplash.jpg' },
    { title: 'City Breaks', value: 'city_break_tours', desc: 'Experience the energy of global cities through curated short-stay experiences.', img: 'city breaks.jpg' },
    { title: 'Cultural Exchanges', value: 'cultural_tours', desc: 'Engage deeply with local communities, traditions, and heritage.', img: 'cultural exchange.jpg' },
    { title: 'Sports Tourism', value: 'sports_tours', desc: 'Travel around global sporting events, training camps, and competitions.', img: 'sagar-kulkarni-2Pi3Tj8o7II-unsplash.jpg' },
    { title: 'Conferences & Expos', value: 'conference_tours', desc: 'Participate in international trade shows, exhibitions, and business summits.', img: 'Conferences & Expos.jpg' },
    { title: 'Cruises', value: 'cruises_tours', desc: 'Luxury and experiential journeys across oceans, rivers, and coastal regions.', img: 'Cruises.jpg' },
    { title: 'Motorcoach Tours', value: 'motorcoach_tours', desc: 'Structured group travel across multiple destinations.', img: 'motorcoach tours (2).jpg' },
    { title: 'Rail Tours', value: 'rail_tours', desc: 'Scenic and immersive journeys by rail.', img: 'Rail Tours.jpg' }
  ]

  const whyChooseUs = [
    { title: 'Global Curated Experiences', desc: 'Handpicked destinations and journeys designed for maximum impact', img: 'Global Curated Experiences.jpg', icon: Globe },
    { title: 'Trade', desc: 'Access international markets, connect with global suppliers, and expand your business network across continents', img: 'Group Travel Specialization.jpg', icon: Briefcase },
    { title: 'Business Opportunities', desc: 'Discover vetted partnerships, enterprise collaborations, and growth strategies through immersive business travel', img: 'Integrated Travel + Business.jpg', icon: Users },
    { title: 'Investment', desc: 'Evaluate real estate, project funding, and portfolio opportunities while experiencing destinations firsthand', img: 'aidan-tottori-J-38P6-oIeQ-unsplash.jpg', icon: TrendingUp },
    { title: 'Manufacturing', desc: 'Explore production facilities, meet suppliers, and develop manufacturing partnerships with premium quality assurance', img: 'Premium Travel Planning.jpg', icon: Lightbulb },
    { title: 'Career', desc: 'Network with global professionals, attend conferences, and unlock international career advancement opportunities', img: 'Reliable Operations.jpg', icon: CheckCircle }
  ]

  const testimonials = [
    { name: 'Aline M.', trip: 'Rwanda Signature Circuit', quote: 'Perfectly organized and deeply meaningful. I felt supported the entire journey.', rating: 5 },
    { name: 'David K.', trip: 'Morocco Cultural Journey', quote: 'Culture, comfort, and a smooth itinerary. Exactly what I wanted.', rating: 5 },
    { name: 'Sophie T.', trip: 'Caribbean Cruise Escape', quote: 'Effortless luxury. Great planning and an amazing community vibe.', rating: 5 }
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
          padding-top: calc(7rem + 20px);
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
          }
          .hero-circle { display: none !important; }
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
      
      {/* HERO SECTION - FULL BLEED WITH CAROUSEL */}
      <section className="home-hero-section" style={{
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        marginTop: '-64px',
        paddingTop: '64px'
      }}>
        {/* HERO CAROUSEL - rotating background images */}
        {heroImages.map((img, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(/images/${img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: heroImageIndex === idx ? 1 : 0,
              transition: 'opacity 1.5s ease-in-out'
            }}
          />
        ))}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.25) 0%, rgba(3,105,161,0.2) 60%, rgba(14,165,233,0.15) 100%)' }} />

        <div className="home-hero-content relative z-10">
          <div style={{ flex: '1', minWidth: 0, textAlign: 'left' }}>
            <h1
              className="font-black text-white leading-tight mb-6"
              style={{
                fontSize: 'clamp(2.2rem, 5vw, 4rem)',
                lineHeight: '1.1',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                fontWeight: 900
              }}
            >
              Discover the world 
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
            <p
              className="text-white mb-8 leading-relaxed"
              style={{
                fontSize: '1.1rem',
                color: '#fef3c7',
                lineHeight: '1.5',
                textShadow: '0 1px 4px rgba(0, 0, 0, 0.2)',
                fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                fontWeight: 800
              }}
            >
              Travel Bold. Stay Forever Young.
            </p>
            
            {/* Stat Cards */}
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'flex-start', flexWrap: 'wrap', marginBottom: '32px' }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                borderRadius: '16px',
                padding: '20px 28px',
                textAlign: 'center',
                minWidth: '180px'
              }}>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: '#fff',
                  lineHeight: 1,
                  marginBottom: '8px',
                  fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
                }}>10,000+</div>
                <div style={{
                  fontSize: '0.875rem',
                  color: 'rgba(255, 255, 255, 0.85)',
                  fontWeight: 600,
                  fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
                }}>Destinations</div>
              </div>
              
              <div style={{
                background: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                borderRadius: '16px',
                padding: '20px 28px',
                textAlign: 'center',
                minWidth: '180px'
              }}>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: '#fff',
                  lineHeight: 1,
                  marginBottom: '8px',
                  fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
                }}>One</div>
                <div style={{
                  fontSize: '0.875rem',
                  color: 'rgba(255, 255, 255, 0.85)',
                  fontWeight: 600,
                  fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
                }}>Trusted Travel Partner</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'nowrap', justifyContent: 'flex-start' }}>
              <a
                href="/subdomains/africa"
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

      {/* TOUR CATEGORIES SECTION - CLEAN CARD GRID */}
      <section className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(160deg, #f0f9ff 0%, #dbeafe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
              Tour Categories
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6 }}>
              Explore our carefully curated selection of travel experiences tailored to every interest and travel style
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-section">
            {tourCategories.map((category, i) => (
              <div key={i} className="reveal-item group cursor-pointer" onClick={() => window.location.href = `/tours?category=${category.value}`}>
                {/* IMAGE CARD */}
                <div
                  className="rounded-2xl overflow-hidden mb-6 transition-all duration-500 cursor-pointer"
                  style={{
                    boxShadow: '0 8px 24px rgba(14, 165, 233, 0.08)',
                    height: '280px'
                  }}
                >
                  <img
                    src={`/images/${category.img}`}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* TEXT CONTENT - BELOW IMAGE */}
                <div>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: '#0c1f32',
                    letterSpacing: '-0.01em',
                    fontFamily: 'Inter, sans-serif',
                    marginBottom: '8px',
                    lineHeight: 1.2
                  }}>
                    {category.title}
                  </h3>
                  <p style={{
                    fontSize: '0.95rem',
                    color: '#587089',
                    fontFamily: 'Inter, sans-serif',
                    lineHeight: 1.6,
                    fontWeight: 400
                  }}>
                    {category.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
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

          {/* 2x3 Grid Layout - Mixed Card Sizes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-section">
            {/* Large card - spans 2 rows on desktop with full image, no blue gradient */}
            <Link key={0} to="/tours" className="md:row-span-2 reveal-item group rounded-3xl overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-2 cursor-pointer block" style={{ position: 'relative', boxShadow: '0 10px 40px rgba(14, 165, 233, 0.15)', textDecoration: 'none', minHeight: '384px' }}>
              {/* Full image — no blue gradient overlay */}
              <img
                src="/images/annie-m-13BJIXmjOO8-unsplash.jpg"
                alt="Global Curated Experiences"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {/* Only a bottom gradient for text readability */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.05) 50%, transparent 100%)' }} />
              <div className="h-full p-8 flex flex-col justify-end text-white relative z-10" style={{ minHeight: '384px' }}>
                <div className="p-3 rounded-2xl bg-white bg-opacity-20 w-fit mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '10px', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>Global Curated Experiences</h3>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.92)', fontFamily: 'Inter, sans-serif', lineHeight: 1.6, textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>
                  Handpicked destinations across Africa, the Caribbean, Europe, Asia, and beyond—designed for maximum impact.
                </p>
              </div>
            </Link>

            {/* Regular cards with navigation */}
            {whyChooseUs.slice(1, 5).map((reason, idx) => {
              const routeMap = {
                1: '/solutions/trade',
                2: '/solutions/business-opportunities',
                3: '/solutions/investment',
                4: '/solutions/manufacturing'
              }
              return (
                <Link key={idx+1} to={routeMap[idx+1] || '#'} className="reveal-item group rounded-3xl overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-2 cursor-pointer block" style={{ textDecoration: 'none', background: '#ffffff', boxShadow: '0 8px 24px rgba(14, 165, 233, 0.08)' }}>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-sky-100 to-blue-100">
                        <reason.icon className="w-6 h-6 text-sky-600" />
                      </div>
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', letterSpacing: '-0.01em', fontFamily: 'Inter, sans-serif', marginBottom: '8px' }}>{reason.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: '#587089', fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>{reason.desc}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS SECTION */}
      <section className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-7xl mx-auto">

          {/* SECTION HEADER */}
          <div className="text-center mb-14 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>Featured Destinations</h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', textAlign: 'center', fontFamily: 'Inter, sans-serif', fontWeight: 500, maxWidth: '700px', margin: '0 auto' }}>Explore handpicked destinations across Africa and beyond, curated for unforgettable adventures</p>
          </div>

          {/* Region Tabs — all same style, active = blue bg + white text */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '48px' }} className="reveal-item">
            {['Africa', 'Caribbean', 'Europe', 'Asia', 'Middle East', 'Americas'].map(region => {
              const isActive = selectedRegion === region
              return (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  style={{
                    padding: 'clamp(7px, 1.5vw, 9px) clamp(14px, 3vw, 24px)',
                    borderRadius: '9999px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 'clamp(0.78rem, 2vw, 0.9rem)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: isActive ? 'none' : '2px solid #d1d5db',
                    background: isActive ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : '#f9fafb',
                    color: isActive ? '#ffffff' : '#374151',
                    boxShadow: isActive ? '0 4px 14px rgba(14,165,233,0.35)' : 'none',
                    transform: isActive ? 'translateY(-1px)' : 'translateY(0)',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {region}
                </button>
              )
            })}
          </div>

          {/* Country Cards */}
          {(() => {
            const FONT = "'Inter', system-ui, sans-serif"

            const staticCountries = {
              Africa: [
                { name: 'Rwanda',       img: 'Rwanda.jpg',      desc: 'Land of a thousand hills — gorillas, culture, and breathtaking landscapes.' },
                { name: 'Kenya',        img: 'Kenya.jpg',       desc: 'Safari capital of the world — the Maasai Mara and coastal paradise.' },
                { name: 'Ghana',        img: 'Ghana.jpg',       desc: 'Gateway to West Africa — rich history, vibrant culture, warm hospitality.' },
                { name: 'Morocco',      img: 'Morroco.jpg',     desc: 'Where the Sahara meets the Atlantic — ancient medinas and golden dunes.' },
                { name: 'Tanzania',     img: 'Tanzania.jpg',    desc: 'Serengeti, Kilimanjaro, and Zanzibar — Africa\'s crown jewel.' },
              ],
              Caribbean:   [{ name: 'Caribbean',  img: 'caribbean.jpg',  desc: 'Island paradise — turquoise waters, vibrant culture, and luxury escapes.' }],
              Europe:      [{ name: 'Europe',      img: 'europe.jpg',     desc: 'Historic cities, timeless beauty, and world-class cuisine.' }],
              Asia:        [{ name: 'Asia',        img: 'asia.jpg',       desc: 'Ancient traditions meet modern innovation across the world\'s largest continent.' }],
              'Middle East':[{ name: 'Middle East',img: 'middleEast.jpg', desc: 'Extraordinary experiences, luxury, and millennia of history.' }],
              Americas:    [{ name: 'Americas',    img: 'americas.jpg',   desc: 'Diverse landscapes and rich heritage from the Arctic to Patagonia.' }],
            }

            const countries = staticCountries[selectedRegion] || []

            const CardContent = ({ country, titleSize = '1.25rem', showFullDesc = false }) => (
              <>
                <img
                  src={`/images/${country.img}`}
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
                    href={getDestinationHref(country.name)}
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

            // AFRICA: Rwanda (left, tall) + 2x2 grid of 4 countries (right)
            if (selectedRegion === 'Africa' && countries.length === 5) {
              const [featured, ...rest] = countries
              return (
                <>
                  {/* Mobile: single column stack */}
                  <style>{`
                    .africa-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                    .africa-right { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                    .africa-featured { position: relative; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 32px rgba(0,0,0,0.14); grid-row: span 2; min-height: 540px; }
                    .africa-small { position: relative; border-radius: 16px; overflow: hidden; box-shadow: 0 6px 20px rgba(0,0,0,0.12); height: 260px; }
                    @media (max-width: 640px) {
                      .africa-grid { grid-template-columns: 1fr !important; }
                      .africa-right { grid-template-columns: 1fr !important; }
                      .africa-featured { min-height: 300px !important; grid-row: span 1 !important; }
                      .africa-small { height: 220px !important; }
                    }
                    @media (max-width: 768px) and (min-width: 641px) {
                      .africa-right { grid-template-columns: 1fr 1fr !important; }
                      .africa-featured { min-height: 400px !important; }
                      .africa-small { height: 200px !important; }
                    }
                  `}</style>
                  <div className="africa-grid">
                    {/* Rwanda — left column, full height */}
                    <div className="africa-featured reveal-item group">
                      <CardContent country={featured} titleSize="2rem" showFullDesc />
                    </div>

                    {/* Right column: 2x2 grid of 4 countries */}
                    <div className="africa-right">
                      {rest.map((country) => (
                        <div key={country.name} className="africa-small reveal-item group">
                          <CardContent country={country} titleSize="1.1rem" />
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )
            }

            // OTHER REGIONS: single full-width card
            return (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {countries.map((country, idx) => (
                  <div
                    key={country.name}
                    className="reveal-item group"
                    style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 8px 28px rgba(0,0,0,0.13)', height: '380px' }}
                  >
                    <CardContent country={country} titleSize="1.6rem" showFullDesc />
                  </div>
                ))}
              </div>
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

      {/* TESTIMONIALS SECTION */}
      <section className="py-24 px-6 reveal-section" style={{ background: '#ffffff' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
              Traveler Reviews
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6 }}>
              Hear from our global community of explorers who've experienced unforgettable journeys
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-section">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="rounded-3xl border p-8 transition-all hover:shadow-xl hover:-translate-y-2 reveal-item"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6 text-lg font-semibold leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>"{testimonial.quote}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-black text-gray-900 text-base" style={{ fontFamily: 'Inter, sans-serif' }}>{testimonial.name}</p>
                  <p className="text-sm text-sky-600 font-semibold">{testimonial.trip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* READY TO EXPLORE SECTION - EXTENDED IMAGE CARD */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div
            className="rounded-3xl border overflow-hidden group transition-all hover:shadow-2xl relative h-96 lg:h-96"
            style={{
              border: '2px solid rgba(14, 165, 233, 0.15)',
              boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
            }}
          >
            {/* Background Image */}
            <img
              src="/images/pietro-de-grandi-T7K4aEPoGGk-unsplash.jpg"
              alt="Ready to Explore"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Gradient Overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, rgba(12,74,110,0.5) 0%, rgba(3,105,161,0.4) 60%, rgba(14,165,233,0.3) 100%)'
            }}></div>
            
            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white px-6 lg:px-12">
                <h2 className="text-4xl lg:text-5xl font-black mb-4" style={{ fontFamily: 'Inter, sans-serif', textShadow: '0 4px 12px rgba(0, 0, 0, 0.3)' }}>Ready to Explore?</h2>
                <p className="text-lg lg:text-xl opacity-95 font-semibold mb-8" style={{ fontFamily: 'Inter, sans-serif', textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)' }}>
                  Join thousands of travelers discovering the world while unlocking business opportunities.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
                  <a
                    href="/membership"
                    className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-base transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white hover:bg-opacity-95"
                    style={{
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
                    }}
                  >
                    Become a Member
                  </a>
                  <a
                    href="/tours"
                    className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-base transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10"
                  >
                    Explore Tours
                  </a>
                </div>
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
