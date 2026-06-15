import React from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, TrendingUp, Building2, ArrowRight, Users } from 'lucide-react'

const CountryOpportunities = ({ countryName, countrySlug }) => {
  const opportunities = {
    'discover-rw': {
      business: 'Rwanda offers investor-friendly policies, strong infrastructure, and growing sectors in tech, tourism, and agribusiness.',
      investment: 'Priority sectors: fintech, renewable energy, real estate, and manufacturing with government incentives.',
      trade: 'Export opportunities in coffee, tea, minerals, and handicrafts. Regional hub for East African Community.',
      manufacturing: 'Special Economic Zones with tax benefits, streamlined processes, and modern infrastructure.'
    },
    'discover-ke': {
      business: 'East Africa\'s economic powerhouse with vibrant tech scene, strong entrepreneurship culture, and regional headquarters.',
      investment: 'Hot sectors: technology, agriculture, real estate, renewable energy, and hospitality.',
      trade: 'Major export hub for flowers, tea, coffee, and manufactured goods to global markets.',
      manufacturing: 'Growing industrial base with access to EAC, COMESA markets, and port infrastructure.'
    },
    'discover-tz': {
      business: 'Large domestic market, natural resource wealth, and strategic location for regional trade.',
      investment: 'Mining, agriculture, tourism, and infrastructure projects with government support.',
      trade: 'Agricultural exports (coffee, cashews, cotton), minerals, and growing manufacturing sector.',
      manufacturing: 'Industrial zones in Dar es Salaam and Mwanza with competitive labor costs.'
    },
    'discover-gh': {
      business: 'Stable democracy, business-friendly climate, and gateway to West African markets.',
      investment: 'Gold, cocoa, oil & gas, real estate, and technology sectors with strong returns.',
      trade: 'Leading cocoa exporter, growing tech services, and regional trade hub.',
      manufacturing: 'Automotive assembly, food processing, and textile opportunities.'
    },
    'discover-za': {
      business: 'Africa\'s most developed economy with world-class infrastructure and financial services.',
      investment: 'Diversified economy: mining, manufacturing, finance, renewable energy, and tech.',
      trade: 'Sophisticated export market for wine, automotive parts, minerals, and services.',
      manufacturing: 'Advanced industrial base with automotive, aerospace, and pharmaceutical sectors.'
    },
    'discover-ma': {
      business: 'Strategic gateway between Europe and Africa with strong trade agreements.',
      investment: 'Automotive, aerospace, tourism, renewable energy, and agriculture sectors.',
      trade: 'Export hub for automotive parts, textiles, phosphates, and agricultural products.',
      manufacturing: 'Modern industrial zones, skilled workforce, and proximity to European markets.'
    }
  }

  const data = opportunities[countrySlug] || {
    business: `Explore business opportunities in ${countryName}.`,
    investment: `Discover investment potential in ${countryName}.`,
    trade: `Connect with trade partners in ${countryName}.`,
    manufacturing: `Manufacturing opportunities available in ${countryName}.`
  }

  const cards = [
    { icon: Briefcase, title: 'Business Opportunities', desc: data.business, link: '/solutions/business-opportunities', color: '#0ea5e9' },
    { icon: TrendingUp, title: 'Investment', desc: data.investment, link: '/solutions/investment', color: '#16a34a' },
    { icon: Building2, title: 'Trade', desc: data.trade, link: '/solutions/trade', color: '#d97706' },
    { icon: Users, title: 'Manufacturing', desc: data.manufacturing, link: '/solutions/manufacturing', color: '#7c3aed' }
  ]

  return (
    <section className="reveal-section" style={{ padding: '96px 24px', background: 'linear-gradient(160deg, #fef3c7 0%, #fde68a 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="reveal-item" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{
            display: 'inline-block',
            padding: '5px 16px',
            borderRadius: '9999px',
            background: '#fbbf24',
            color: '#78350f',
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            marginBottom: '14px'
          }}>
            Economic Gateway
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
            fontWeight: 900,
            color: '#0c1f32',
            letterSpacing: '-0.03em',
            marginBottom: '12px',
            fontFamily: 'Inter, sans-serif'
          }}>
            Business & Investment in {countryName}
          </h2>
          <p style={{
            fontSize: '1.05rem',
            color: '#587089',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: 1.65,
            fontFamily: 'Inter, sans-serif'
          }}>
            Unlock vetted business opportunities, investment projects, trade partnerships, and manufacturing networks in {countryName}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '48px' }}>
          {cards.map((card, idx) => {
            const Icon = card.icon
            return (
              <div
                key={idx}
                className="reveal-item"
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '32px',
                  border: '2px solid rgba(0, 0, 0, 0.05)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                  transition: 'all 0.3s',
                  fontFamily: 'Inter, sans-serif'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.12)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)'
                }}
              >
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  background: `${card.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px'
                }}>
                  <Icon size={28} style={{ color: card.color }} />
                </div>

                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: '#0c1f32',
                  marginBottom: '12px',
                  letterSpacing: '-0.01em'
                }}>
                  {card.title}
                </h3>

                <p style={{
                  fontSize: '0.95rem',
                  color: '#587089',
                  lineHeight: 1.6,
                  marginBottom: '20px'
                }}>
                  {card.desc}
                </p>

                <Link
                  to={card.link}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: card.color,
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    transition: 'gap 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.gap = '10px'}
                  onMouseLeave={(e) => e.currentTarget.style.gap = '6px'}
                >
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            )
          })}
        </div>

        <div className="reveal-item text-center">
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

export default CountryOpportunities
