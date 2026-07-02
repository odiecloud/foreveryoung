import React, { useState } from 'react'
import { Mountain, Sprout, Globe2, Building2, Users, Ship, Briefcase, Palette, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Experiences = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const experiences = [
    { id: 'adventure', title: 'Adventure Tours', icon: Mountain, description: 'Explore breathtaking landscapes through curated adventure experiences. Trek mountains, safari wildlife, and discover hidden gems.', image: 'Adventure Tours.jpg', destinations: ['Rwanda', 'Kenya', 'Tanzania'], activities: ['Hiking', 'Safari', 'Wildlife', 'Mountain Trekking'], link: '/experiences/adventure' },
    { id: 'agro', title: 'Agro Tours', icon: Sprout, description: 'Discover agricultural innovation, agribusiness opportunities, and sustainable farming practices across Africa.', image: 'yann-jacobsen-LeUZdLMpGLA-unsplash.jpg', destinations: ['Ghana', 'Kenya', 'Uganda'], activities: ['Farm Visits', 'Agribusiness', 'Sustainable Practices', 'Export Opportunities'], link: '/experiences/agro' },
    { id: 'cultural', title: 'Cultural Exchanges', icon: Globe2, description: 'Engage deeply with local communities, traditions, and heritage. Experience authentic cultural immersion.', image: 'cultural exchange.jpg', destinations: ['Rwanda', 'Morocco', 'Ghana'], activities: ['Community Visits', 'Traditional Ceremonies', 'Local Cuisine', 'Heritage Sites'], link: '/experiences/culture' },
    { id: 'city', title: 'City Breaks', icon: Building2, description: 'Experience the energy of global cities through curated short-stay experiences and urban exploration.', image: 'city breaks.jpg', destinations: ['Dubai', 'Morocco', 'South Africa'], activities: ['City Tours', 'Shopping', 'Nightlife', 'Urban Culture'], link: '/experiences/city-breaks' },
    { id: 'conferences', title: 'Conferences & Expos', icon: Users, description: 'Participate in international trade shows, exhibitions, and business summits across continents.', image: 'Conferences & Expos.jpg', destinations: ['Kenya', 'Ghana', 'UAE', 'Europe'], activities: ['Trade Shows', 'Business Summits', 'Networking', 'Professional Development'], link: '/experiences/conferences' },
    { id: 'cruises', title: 'Cruises', icon: Ship, description: 'Luxury and experiential journeys across oceans, rivers, and coastal regions worldwide.', image: 'Cruises.jpg', destinations: ['Mediterranean', 'Caribbean', 'Indian Ocean'], activities: ['Ocean Cruises', 'River Cruises', 'Island Hopping', 'Luxury Travel'], link: '/experiences/cruises' },
    { id: 'rail', title: 'Rail Tours', icon: Briefcase, description: 'Journey through breathtaking landscapes aboard iconic trains — a timeless way to discover the world.', image: 'Rail Tours.jpg', destinations: ['South Africa', 'Morocco', 'Europe'], activities: ['Scenic Rail', 'Luxury Trains', 'Heritage Routes', 'Mountain Railways'], link: '/experiences/rail' },
    { id: 'motorcoach', title: 'Motorcoach Tours', icon: Briefcase, description: 'Comfortable guided group travel through Africa\'s most spectacular routes and destinations.', image: 'motorcoach tours (2).jpg', destinations: ['South Africa', 'Morocco', 'Kenya'], activities: ['Guided Tours', 'Scenic Drives', 'Multi-Day Routes', 'City Circuits'], link: '/experiences/motorcoach' },
    { id: 'corporate', title: 'Corporate & MICE', icon: Briefcase, description: 'Meetings, Incentives, Conferences, and Events tailored for corporate groups and teams.', image: 'Global Curated Experiences.jpg', destinations: ['All Major Cities'], activities: ['Team Building', 'Corporate Retreats', 'Incentive Travel', 'Business Meetings'], link: '/experiences/corporate' },
    { id: 'custom', title: 'Custom Travel', icon: Palette, description: 'Personalized itineraries designed around your unique interests, schedule, and travel style.', image: 'justin-lane-fzsJesR92jE-unsplash.jpg', destinations: ['Worldwide'], activities: ['Tailored Itineraries', 'Private Tours', 'Flexible Schedules', 'Personal Guides'], link: '/experiences/custom' }
  ]

  const filteredExperiences = selectedCategory === 'all' 
    ? experiences 
    : experiences.filter(exp => exp.id === selectedCategory)

  return (
    <div>
      {/* HERO SECTION */}
      <section style={{
        position: 'relative',
        minHeight: '72vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 80px'
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/Adventure Tours.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(160deg, rgba(12,31,50,0.82) 0%, rgba(3,105,161,0.55) 60%, rgba(14,165,233,0.3) 100%)'
        }} />

        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center" style={{ maxWidth: '780px', width: '100%' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 18px',
            borderRadius: '9999px',
            background: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.25)',
            marginBottom: '20px'
          }}>
            <span style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase'
            }}>
              Forever Young Tours · Experiences
            </span>
          </div>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 900,
            color: 'white',
            marginBottom: '24px',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            fontFamily: 'Inter, sans-serif',
            textShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
          }}>
            Travel Experiences
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255, 255, 255, 0.95)',
            maxWidth: '700px',
            lineHeight: 1.7,
            fontFamily: 'Inter, sans-serif',
            fontWeight: 500,
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
            margin: '0 auto'
          }}>
            Discover curated experiences designed to match your travel style, interests, and aspirations across the globe.
          </p>
        </div>
      </section>

      {/* CATEGORY FILTERS */}
      <section className="py-16 px-6" style={{ background: '#f9fafb' }}>
        <div className="max-w-7xl mx-auto">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginBottom: '48px' }}>
            <button
              onClick={() => setSelectedCategory('all')}
              style={{
                padding: '10px 24px',
                borderRadius: '9999px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: selectedCategory === 'all' ? 'none' : '2px solid #d1d5db',
                background: selectedCategory === 'all' ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : 'white',
                color: selectedCategory === 'all' ? 'white' : '#374151',
                boxShadow: selectedCategory === 'all' ? '0 4px 14px rgba(14,165,233,0.35)' : 'none'
              }}
            >
              All Experiences
            </button>
            {experiences.map(exp => (
              <button
                key={exp.id}
                onClick={() => setSelectedCategory(exp.id)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '9999px',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  border: selectedCategory === exp.id ? 'none' : '2px solid #d1d5db',
                  background: selectedCategory === exp.id ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : 'white',
                  color: selectedCategory === exp.id ? 'white' : '#374151',
                  boxShadow: selectedCategory === exp.id ? '0 4px 14px rgba(14,165,233,0.35)' : 'none'
                }}
              >
                {exp.title}
              </button>
            ))}
          </div>

          {/* EXPERIENCE CARDS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {filteredExperiences.map(exp => {
              const Icon = exp.icon
              return (
                <Link
                  key={exp.id}
                  to={exp.link}
                  style={{
                    background: 'white',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    border: '2px solid rgba(14, 165, 233, 0.1)',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                    display: 'block'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)'
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(14, 165, 233, 0.15)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)'
                  }}
                >
                  {/* Image */}
                  <div style={{ height: '220px', position: 'relative', overflow: 'hidden' }}>
                    <img
                      src={`/images/${exp.image}`}
                      alt={exp.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)'
                    }} />
                    <div style={{
                      position: 'absolute',
                      top: '16px',
                      left: '16px',
                      padding: '10px',
                      borderRadius: '12px',
                      background: 'rgba(14, 165, 233, 0.9)',
                      backdropFilter: 'blur(10px)'
                    }}>
                      <Icon size={24} color="white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: '24px' }}>
                    <h3 style={{
                      fontSize: '1.4rem',
                      fontWeight: 800,
                      color: '#0c1f32',
                      marginBottom: '12px',
                      fontFamily: 'Inter, sans-serif',
                      letterSpacing: '-0.01em'
                    }}>
                      {exp.title}
                    </h3>

                    <p style={{
                      fontSize: '0.95rem',
                      color: '#587089',
                      marginBottom: '16px',
                      lineHeight: 1.6,
                      fontFamily: 'Inter, sans-serif'
                    }}>
                      {exp.description}
                    </p>

                    {/* Destinations */}
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#6b7280', marginBottom: '8px', fontFamily: 'Inter, sans-serif' }}>
                        DESTINATIONS
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {exp.destinations.map((dest, idx) => (
                          <span
                            key={idx}
                            style={{
                              padding: '4px 10px',
                              borderRadius: '9999px',
                              background: '#f0f9ff',
                              color: '#0369a1',
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              fontFamily: 'Inter, sans-serif'
                            }}
                          >
                            {dest}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Activities */}
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#6b7280', marginBottom: '8px', fontFamily: 'Inter, sans-serif' }}>
                        ACTIVITIES
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {exp.activities.slice(0, 3).map((activity, idx) => (
                          <span
                            key={idx}
                            style={{
                              padding: '4px 10px',
                              borderRadius: '9999px',
                              background: '#fef3c7',
                              color: '#92400e',
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              fontFamily: 'Inter, sans-serif'
                            }}
                          >
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: '#0ea5e9',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      fontFamily: 'Inter, sans-serif'
                    }}>
                      Explore Experiences <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 900,
            color: 'white',
            marginBottom: '16px',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '-0.02em'
          }}>
            Can't Find What You're Looking For?
          </h2>
          <p style={{
            fontSize: '1.15rem',
            color: 'rgba(255, 255, 255, 0.95)',
            marginBottom: '32px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 500
          }}>
            Create a custom travel experience tailored to your unique interests and schedule
          </p>
          <Link
            to="/create-your-own-tour"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '16px 36px',
              borderRadius: '9999px',
              background: 'white',
              color: '#0369a1',
              fontSize: '1.05rem',
              fontWeight: 700,
              fontFamily: 'Inter, sans-serif',
              textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Create Custom Tour <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Experiences
