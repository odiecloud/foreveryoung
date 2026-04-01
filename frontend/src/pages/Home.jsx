import React, { useState } from 'react'
import { useFeaturedTours, useFeaturedCountries, useRegionsWithCountries } from '../hooks/useConvex'
import TourCard from '../components/TourCard'
import FeaturedDestination from '../components/FeaturedDestination'
import { CheckCircle, Zap, Globe, Star, ArrowRight, Briefcase, Lightbulb, Users, TrendingUp } from 'lucide-react'

const Home = () => {
  const featuredTours = useFeaturedTours() ?? []
  const featuredCountries = useFeaturedCountries() ?? []
  const regionsWithCountries = useRegionsWithCountries('active') ?? []
  const [selectedRegion, setSelectedRegion] = useState('Africa')

  const regions = ['Africa', 'Caribbean', 'Europe', 'Asia', 'Middle East', 'Americas']

  const tourCategories = [
    { title: 'Adventure Tours', desc: 'Explore the world\'s most breathtaking landscapes through curated adventure experiences.', img: 'Adventure Tours.jpg' },
    { title: 'Agro Tours', desc: 'Discover agricultural innovation, agribusiness opportunities, and sustainable practices.', img: 'agro tours.jpg' },
    { title: 'City Breaks', desc: 'Experience the energy of global cities through curated short-stay experiences.', img: 'city break.jpg' },
    { title: 'Cultural Exchanges', desc: 'Engage deeply with local communities, traditions, and heritage.', img: 'Cultural Exchanges.jpg' },
    { title: 'Sports Tourism', desc: 'Travel around global sporting events, training camps, and competitions.', img: 'Sports Tourism.jpg' },
    { title: 'Conferences & Expos', desc: 'Participate in international trade shows, exhibitions, and business summits.', img: 'Conferences & Expos.jpg' },
    { title: 'Cruises', desc: 'Luxury and experiential journeys across oceans, rivers, and coastal regions.', img: 'Cruises.jpg' },
    { title: 'Motorcoach Tours', desc: 'Structured group travel across multiple destinations.', img: 'motorcoach tours (2).jpg' },
    { title: 'Rail Tours', desc: 'Scenic and immersive journeys by rail.', img: 'Rail Tours.jpg' }
  ]

  const whyChooseUs = [
    { title: 'Global Curated Experiences', desc: 'Handpicked destinations and journeys designed for maximum impact', img: 'Global Curated Experiences.jpg', icon: Globe },
    { title: 'Group Travel Specialization', desc: 'Expert coordination for corporate, educational, and social groups', img: 'Group Travel Specialization.jpg', icon: Users },
    { title: 'Integrated Travel + Business', desc: 'Tourism combined with real trade and investment opportunities', img: 'Integrated Travel + Business.jpg', icon: Briefcase },
    { title: 'Access to Trade Networks', desc: 'Connect with suppliers, distributors, and market leaders worldwide', img: 'aidan-tottori-J-38P6-oIeQ-unsplash.jpg', icon: TrendingUp },
    { title: 'Premium Travel Planning', desc: 'Luxury accommodations, seamless logistics, VIP experiences', img: 'Premium Travel Planning.jpg', icon: Star },
    { title: 'Reliable Operations', desc: 'Decades of excellence in travel coordination and execution', img: 'Reliable Operations.jpg', icon: CheckCircle }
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
        /* iPad / medium screens: hide circle, reduce padding */
        @media (max-width: 1280px) {
          .home-hero-content {
            padding-left: 40px !important;
            padding-right: 40px !important;
            gap: 40px !important;
          }
          .hero-circle { display: none !important; }
        }
        /* Tablet portrait */
        @media (max-width: 1024px) {
          .home-hero-content {
            padding-left: 32px !important;
            padding-right: 32px !important;
            gap: 0 !important;
          }
          .hero-circle { display: none !important; }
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
        }
        /* Responsive hero height — not 100vh on tablets */
        @media (max-width: 1024px) and (min-width: 481px) {
          .home-hero-section {
            height: auto !important;
            min-height: 100vh !important;
            padding-bottom: 48px;
          }
        }
        @media (max-width: 480px) {
          .home-hero-section {
            height: auto !important;
            min-height: 100svh !important;
            padding-bottom: 40px;
          }
        }
      `}</style>
      
      {/* HERO SECTION - FULL BLEED WITH PARALLAX */}
      <section className="home-hero-section" style={{
        height: '100vh',
        minHeight: '560px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center'
      }}>
        {/* PARALLAX BACKGROUND - fixed attachment creates the scroll effect */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/tholaal-mohamed-0VGDSqt_-Ew-unsplash.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          opacity: 0.85
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.25) 0%, rgba(3,105,161,0.2) 60%, rgba(14,165,233,0.15) 100%)' }} />

        <div className="home-hero-content relative z-10">
          <div style={{ flex: '1', minWidth: 0, textAlign: 'left' }}>
            <h1
              className="font-black text-white leading-tight mb-6"
              style={{
                fontSize: 'clamp(1.75rem, 5vw, 3.5rem)',
                lineHeight: '1.05',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                fontWeight: 900
              }}
            >
              Explore the World.<br />Unlock Opportunity.<br />Stay Forever Young.
            </h1>
            <p
              className="text-white mb-10 leading-relaxed"
              style={{
                fontSize: '1.025rem',
                color: 'rgba(255, 255, 255, 0.92)',
                lineHeight: '1.6',
                textShadow: '0 1px 4px rgba(0, 0, 0, 0.2)',
                fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
              }}
            >
              Curated global travel experiences combined with access to business, trade, and investment opportunities across Africa, the Caribbean, and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
              <a
                href="/tours"
                className="inline-flex items-center justify-center gap-2 rounded-full text-white font-bold transition-all hover:shadow-lg hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)',
                  fontSize: 'clamp(0.82rem, 2vw, 0.95rem)',
                  padding: 'clamp(10px, 2vw, 12px) clamp(18px, 3vw, 24px)'
                }}
              >
                Plan Your Next Journey
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/membership"
                className="inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all hover:shadow-lg hover:-translate-y-0.5 border-2"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  borderColor: 'rgba(255, 255, 255, 0.4)',
                  color: 'white',
                  fontSize: 'clamp(0.82rem, 2vw, 0.95rem)',
                  padding: 'clamp(10px, 2vw, 12px) clamp(18px, 3vw, 24px)'
                }}
              >
                Join Our Community
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* CIRCLE ANIMATION — only on xl screens (1280px+) */}
          <div className="hero-circle flex-1 hidden xl:flex justify-center items-center" style={{ animation: 'float 3s ease-in-out infinite' }}>
            <div style={{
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

      {/* WHAT WE DO SECTION - REDESIGNED */}
      <section className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal-item">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4" style={{ background: 'rgba(14,165,233,0.12)', color: '#0369a1' }}>Our Platform</span>
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '20px' }}>What We Do</h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', maxWidth: '640px', margin: '0 auto', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6 }}>
              Forever Young Tours is a <strong style={{ color: '#0c1f32', fontWeight: 900 }}>multi-dimensional global travel platform</strong> — connecting travel with business, investment, culture, and opportunity.
            </p>
          </div>

          {/* Large feature row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 reveal-section">
            <div className="rounded-3xl p-8 flex gap-5 items-start group hover:-translate-y-1 transition-all reveal-item" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
              <div className="p-3 rounded-2xl flex-shrink-0" style={{ background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)' }}>
                <Globe className="w-7 h-7 text-sky-600" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '8px' }}>Curated Travel Experiences</h3>
                <p style={{ fontSize: '0.98rem', color: '#587089', fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>Handpicked destinations and journeys across Africa, the Caribbean, Europe, Asia, and beyond — designed for maximum impact and discovery.</p>
              </div>
            </div>
            <div className="rounded-3xl p-8 flex gap-5 items-start group hover:-translate-y-1 transition-all reveal-item" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
              <div className="p-3 rounded-2xl flex-shrink-0" style={{ background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)' }}>
                <Briefcase className="w-7 h-7 text-sky-600" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '8px' }}>Business & Investment Access</h3>
                <p style={{ fontSize: '0.98rem', color: '#587089', fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>Every journey connects you to real trade, investment, and business opportunities through the ODIECLOUD²π Ecosystem.</p>
              </div>
            </div>
          </div>

          {/* 4-column row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-section">
            {[
              { icon: Users, title: 'Group & Corporate Travel', desc: 'Expert coordination for corporate retreats, delegations, and group expeditions.' },
              { icon: TrendingUp, title: 'Trade Missions', desc: 'Organized cross-border travel for trade, partnerships, and market access.' },
              { icon: Lightbulb, title: 'Cultural & Educational', desc: 'Learning-based travel, exchange programs, and cultural immersion.' },
              { icon: Star, title: 'Custom Curated Tours', desc: 'Fully personalized travel design for individuals and organizations.' }
            ].map((item, i) => (
              <div key={i} className="rounded-3xl p-6 text-center group hover:-translate-y-1 transition-all reveal-item" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 10px 40px rgba(14,165,233,0.06)' }}>
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-2xl" style={{ background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)' }}>
                    <item.icon className="w-6 h-6 text-sky-600" />
                  </div>
                </div>
                <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '0.98rem', color: '#587089', fontFamily: 'Inter, sans-serif' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOUR CATEGORIES SECTION */}
      <section className="py-20 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="reveal-item" style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: '64px' }}>Tour Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-section">
            {tourCategories.map((category, i) => (
              <div
                key={i}
                className="rounded-3xl border overflow-hidden group transition-all hover:shadow-2xl hover:-translate-y-3 reveal-item"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className="h-48 overflow-hidden bg-gray-200 relative">
                  <img
                    src={`/images/${category.img}`}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>{category.title}</h3>
                  <p style={{ fontSize: '0.98rem', color: '#587089', fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>{category.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: '24px' }}>Featured Destinations</h2>
          <p style={{ fontSize: '1.05rem', color: '#587089', textAlign: 'center', marginBottom: '48px', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>Explore by Region:</p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {regions.map(region => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-6 py-3 rounded-full font-bold transition-all text-base`}
                style={{
                  background: selectedRegion === region ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : '#f0f9ff',
                  color: selectedRegion === region ? 'white' : '#0c4a6e',
                  border: selectedRegion === region ? 'none' : '2px solid #e0f2fe',
                  boxShadow: selectedRegion === region ? '0 4px 15px rgba(14, 165, 233, 0.3)' : 'none'
                }}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {(() => {
              // Find the selected region in the regionsWithCountries data
              const region = regionsWithCountries.find(r => r.name === selectedRegion)
              
              // Get unique featured countries from selected region by name
              if (region && region.countries) {
                const uniqueCountries = {}
                region.countries
                  .filter(country => country.featured === true && country.status === 'active')
                  .forEach(country => {
                    if (!uniqueCountries[country.name]) {
                      uniqueCountries[country.name] = country
                    }
                  })
                
                return Object.values(uniqueCountries)
                  .slice(0, 9)
                  .map(country => (
                    <FeaturedDestination key={country._id} country={country} />
                  ))
              }
              
              // Fallback: show unique featured countries by name
              const uniqueCountries = {}
              featuredCountries.forEach(c => {
                if (!uniqueCountries[c.name]) {
                  uniqueCountries[c.name] = c
                }
              })
              
              return Object.values(uniqueCountries)
                .slice(0, 9)
                .map(country => (
                  <FeaturedDestination key={country._id || country.id} country={country} />
                ))
            })()}
          </div>
        </div>
      </section>

      {/* WHY FOREVER YOUNG TOURS SECTION - ENHANCED WITH CARDS */}
      <section className="py-20 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="reveal-item" style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: '16px' }}>Why Forever Young Tours</h2>
          <p className="reveal-item" style={{ fontSize: '1.05rem', color: '#587089', textAlign: 'center', marginBottom: '64px', fontFamily: 'Inter, sans-serif', fontWeight: 500, maxWidth: '100%' }}>
            Discover what makes our platform extraordinary
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-section">
            {whyChooseUs.map((reason, i) => (
              <div
                key={i}
                className="rounded-3xl border overflow-hidden group transition-all hover:shadow-2xl hover:-translate-y-3 reveal-item"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className="h-40 overflow-hidden bg-gray-200 relative">
                  <img
                    src={`/images/${reason.img}`}
                    alt={reason.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-sky-100 p-2 rounded-lg">
                      <reason.icon className="w-6 h-6 text-sky-600" />
                    </div>
                    <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif' }}>{reason.title}</h3>
                  </div>
                  <p style={{ fontSize: '0.98rem', color: '#587089', fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ECONOMIC GATEWAY SECTION - CRITICAL */}
      <section className="py-20 px-6 reveal-section" style={{
        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(14, 165, 233, 0.08) 50%, rgba(30, 64, 175, 0.08) 100%)'
      }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="reveal-item" style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: '16px' }}>Travel That Opens Doors</h2>
          <p className="reveal-item" style={{ fontSize: '1.05rem', color: '#587089', textAlign: 'center', marginBottom: '64px', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6, maxWidth: '768px', margin: '0 auto 64px' }}>
            Every journey with Forever Young Tours connects you to transformative opportunities through the <span className="text-sky-600">ODIECLOUD²π Ecosystem</span>:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 reveal-section">
            {economicGatewayItems.map((item, i) => (
              <div
                key={i}
                className="rounded-3xl p-8 text-center transition-all hover:shadow-xl hover:-translate-y-2 group reveal-item"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  boxShadow: '0 10px 30px rgba(14, 165, 233, 0.2)'
                }}
              >
                <div className="flex justify-center mb-4">
                  <item.icon className="w-10 h-10 text-white group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-white text-lg font-black mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>{item.title}</h3>
                <p className="text-white text-sm opacity-90" style={{ fontFamily: 'Inter, sans-serif' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TOURS SECTION */}
      <section className="py-20 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="reveal-item" style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: '64px' }}>Featured Tours</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 reveal-section">
            {featuredTours.slice(0, 6).map(tour => (
              <TourCard key={tour.id} tour={tour} />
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
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-20 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="reveal-item" style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: '64px' }}>Global Travelers & Business Leaders</h2>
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

      {/* FINAL CTA SECTION */}
      <section className="py-24 px-6" style={{
        background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)'
      }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Ready to Explore?</h2>
          <p className="text-xl text-white mb-12 opacity-95 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Join thousands of travelers discovering the world while unlocking business opportunities.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <a
              href="/membership"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
              style={{
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}
            >
              Become a Member
            </a>
            <a
              href="/tours"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10"
            >
              Explore Tours
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10"
            >
              Request Custom Planning
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
