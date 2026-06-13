import React from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, TrendingUp, Building2, Users, ArrowRight } from 'lucide-react'

const FeaturedOpportunities = () => {
  const opportunities = [
    {
      id: 1,
      title: 'Rwanda Tech Investment',
      type: 'Investment',
      location: 'Kigali, Rwanda',
      sector: 'Technology',
      icon: TrendingUp,
      description: 'High-growth fintech opportunity in East Africa\'s tech hub',
      link: '/solutions/investment'
    },
    {
      id: 2,
      title: 'Kenya Export Partners',
      type: 'Trade',
      location: 'Nairobi, Kenya',
      sector: 'Agriculture',
      icon: Briefcase,
      description: 'Connect with premium coffee & tea exporters',
      link: '/solutions/trade'
    },
    {
      id: 3,
      title: 'Ghana Manufacturing Hub',
      type: 'Manufacturing',
      location: 'Accra, Ghana',
      sector: 'Manufacturing',
      icon: Building2,
      description: 'Industrial park opportunities in West Africa',
      link: '/solutions/manufacturing'
    },
    {
      id: 4,
      title: 'Morocco Business Missions',
      type: 'Business',
      location: 'Casablanca, Morocco',
      sector: 'Multiple',
      icon: Users,
      description: 'Join vetted delegations to North African markets',
      link: '/solutions/business-opportunities'
    }
  ]

  return (
    <section className="py-24 px-6" style={{ background: 'linear-gradient(160deg, #fefce8 0%, #fef3c7 100%)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.1, letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
            Featured Opportunities
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6 }}>
            Discover vetted business, investment, and trade opportunities across Africa and beyond
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          {opportunities.map((opp) => {
            const Icon = opp.icon
            return (
              <Link
                key={opp.id}
                to={opp.link}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '24px',
                  border: '2px solid rgba(14, 165, 233, 0.1)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  display: 'block'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(14, 165, 233, 0.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)'
                  }}>
                    <Icon size={24} color="white" />
                  </div>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    background: '#f0f9ff',
                    color: '#0369a1',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    fontFamily: 'Inter, sans-serif'
                  }}>
                    {opp.type}
                  </span>
                </div>

                <h3 style={{
                  fontSize: '1.15rem',
                  fontWeight: 800,
                  color: '#0c1f32',
                  marginBottom: '8px',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '-0.01em'
                }}>
                  {opp.title}
                </h3>

                <p style={{
                  fontSize: '0.9rem',
                  color: '#587089',
                  marginBottom: '12px',
                  lineHeight: 1.5,
                  fontFamily: 'Inter, sans-serif'
                }}>
                  {opp.description}
                </p>

                <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem', color: '#6b7280', marginBottom: '16px', fontFamily: 'Inter, sans-serif' }}>
                  <span>📍 {opp.location}</span>
                  <span>•</span>
                  <span>{opp.sector}</span>
                </div>

                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#0ea5e9',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  fontFamily: 'Inter, sans-serif'
                }}>
                  Learn More <ArrowRight size={14} />
                </div>
              </Link>
            )
          })}
        </div>

        <div className="text-center">
          <Link
            to="/opportunities"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 32px',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              color: 'white',
              fontSize: '1rem',
              fontWeight: 700,
              fontFamily: 'Inter, sans-serif',
              textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            View All Opportunities <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FeaturedOpportunities
