import React from 'react'
import { HiBriefcase, HiUsers, HiChartBar, HiDocumentText as HiDocument, HiTrendingUp, HiLightBulb, HiGlobe, HiShieldCheck, HiCurrencyDollar, HiArrowRight } from 'react-icons/hi'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Investment = () => {
  const investmentVehicles = [
    { 
      icon: HiBriefcase, 
      title: 'Equity Investment', 
      desc: 'Direct equity stake in Forever Young Tours with full participation in growth and decision-making',
      features: ['Voting rights', 'Dividend sharing', 'Board representation'] 
    },
    { 
      icon: HiTrendingUp, 
      title: 'Joint Ventures', 
      desc: 'Co-develop and co-operate regional expansion with shared investment and profits',
      features: ['Shared control', 'Regional focus', 'Scaled growth'] 
    },
    { 
      icon: HiGlobe, 
      title: 'Strategic Partnerships', 
      desc: 'Integrate with ODIECLOUD ecosystem for enhanced digital commerce reach',
      features: ['Ecosystem access', 'Tech infrastructure', 'Global reach'] 
    }
  ]

  const keyMetrics = [
    { label: 'Market Growth', value: '5.5%', subtitle: 'Annual African tourism expansion' },
    { label: 'Digital Opportunity', value: '300%', subtitle: 'Expected digital economy growth' },
    { label: 'ROI Timeline', value: '3-5 yrs', subtitle: 'Projected return window' },
    { label: 'Total TAM', value: '$295B', subtitle: 'African travel & tourism market' }
  ]

  const highlights = [
    {
      icon: HiShieldCheck,
      title: 'Proven Track Record',
      desc: 'Established operations across Africa with growing market penetration and strong customer base'
    },
    {
      icon: HiLightBulb,
      title: 'Innovation-Driven',
      desc: 'Integrating cutting-edge digital solutions with traditional tourism to create unique value'
    },
    {
      icon: HiCurrencyDollar,
      title: 'Multiple Revenue Streams',
      desc: 'Tourism, digital commerce, manufacturing, partnerships & affiliate programs diversify income'
    }
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', fontFamily: FONT }}>
      {/* HERO SECTION */}
      <section
        className="text-white text-center animate-fade-in"
        style={{
          paddingTop: 'calc(7rem + 48px)',
          paddingBottom: '80px',
          paddingLeft: '24px',
          paddingRight: '24px',
          backgroundImage: 'url(/images/Investment%20Opportunities.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12, 74, 110, 0.4), rgba(12, 74, 110, 0.7))' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Investment Opportunities</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Invest in the future of African tourism and the digital economy with proven returns and exponential growth potential
          </p>
          <button
            style={{
              marginTop: '32px',
              padding: '14px 32px',
              background: 'white',
              color: '#0369a1',
              border: 'none',
              borderRadius: '9999px',
              fontSize: '1rem',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(0,0,0,0.2)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)' }}
          >
            <span>Connect With Our Team</span>
            <HiArrowRight style={{ width: '20px', height: '20px', color: '#0369a1' }} />
          </button>
        </div>
      </section>

      {/* KEY METRICS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.05) 0%, rgba(3, 105, 161, 0.03) 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            {keyMetrics.map((metric, idx) => (
              <div key={idx} style={{
                textAlign: 'center',
                padding: '24px',
                background: 'white',
                borderRadius: '12px',
                border: '1px solid rgba(14,165,233,0.2)',
                boxShadow: '0 2px 8px rgba(14,165,233,0.08)',
              }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0369a1', marginBottom: '8px' }}>{metric.value}</div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '4px' }}>{metric.label}</div>
                <div style={{ fontSize: '0.85rem', color: '#587089' }}>{metric.subtitle}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTMENT THESIS SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: '#ffffff' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              Investment Thesis
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
              Tourism + Infrastructure + Digital Innovation = Exponential Growth
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '28px'
          }}>
            {highlights.map((highlight, idx) => {
              const Icon = highlight.icon
              return (
                <div key={idx} style={{
                  background: '#f8fafc',
                  padding: '32px',
                  borderRadius: '12px',
                  border: '1px solid rgba(14,165,233,0.15)',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(14,165,233,0.15)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(14,165,233,0.08)' }}
                >
                  <Icon style={{ width: '44px', height: '44px', color: '#0ea5e9', marginBottom: '20px' }} />
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0c1f32', marginBottom: '12px' }}>
                    {highlight.title}
                  </h3>
                  <p style={{ color: '#587089', lineHeight: 1.6, fontSize: '0.95rem' }}>
                    {highlight.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* INVESTMENT VEHICLES SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(3,105,161,0.05) 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              Investment Vehicles
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
              Multiple pathways tailored to your investment profile and strategic goals
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px'
          }}>
            {investmentVehicles.map((vehicle, idx) => {
              const Icon = vehicle.icon
              return (
                <div key={idx} style={{
                  background: 'white',
                  padding: '32px',
                  borderRadius: '12px',
                  border: '2px solid rgba(14,165,233,0.15)',
                  boxShadow: '0 4px 16px rgba(14,165,233,0.08)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
                onMouseEnter={e => { 
                  e.currentTarget.style.transform = 'translateY(-8px)'; 
                  e.currentTarget.style.boxShadow = '0 16px 32px rgba(14,165,233,0.2)';
                  e.currentTarget.style.borderColor = '#0ea5e9';
                }}
                onMouseLeave={e => { 
                  e.currentTarget.style.transform = 'translateY(0)'; 
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.08)';
                  e.currentTarget.style.borderColor = 'rgba(14,165,233,0.15)';
                }}
                >
                  <Icon style={{ width: '44px', height: '44px', color: '#0369a1', marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0c1f32', marginBottom: '12px' }}>
                    {vehicle.title}
                  </h3>
                  <p style={{ color: '#587089', lineHeight: 1.6, fontSize: '0.95rem', marginBottom: '20px' }}>
                    {vehicle.desc}
                  </p>
                  <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(14,165,233,0.1)' }}>
                    {vehicle.features.map((feature, fidx) => (
                      <div key={fidx} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: fidx < vehicle.features.length - 1 ? '8px' : 0, fontSize: '0.9rem', color: '#0c1f32', fontWeight: 600 }}>
                        <span style={{ width: '6px', height: '6px', background: '#0ea5e9', borderRadius: '50%' }}></span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* MARKET OPPORTUNITY SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: '#ffffff' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '40px',
            alignItems: 'center'
          }}>
            <div>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '24px' }}>
                Untapped Market Opportunity
              </h2>
              <p style={{ color: '#587089', lineHeight: 1.8, marginBottom: '20px', fontSize: '1rem' }}>
                Africa's tourism market represents one of the world's most exciting investment opportunities. With growing middle-class populations, increasing business travel, and rising diaspora engagement, the region is positioned for transformative growth.
              </p>
              <p style={{ color: '#587089', lineHeight: 1.8, marginBottom: '20px', fontSize: '1rem' }}>
                Our digital-first approach combined with ground operations positions Forever Young Tours to capture disproportionate market share and create outsized returns.
              </p>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {['5.5% annual growth rate', 'Underserved diaspora market', 'Digital transformation tailwind', 'Multi-sector revenue streams'].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', color: '#0c1f32', fontWeight: 600 }}>
                    <span style={{ width: '8px', height: '8px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', borderRadius: '50%' }}></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{
              background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1) 0%, rgba(3, 105, 161, 0.08) 100%)',
              padding: '40px',
              borderRadius: '16px',
              border: '2px solid rgba(14, 165, 233, 0.2)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: '#0369a1', marginBottom: '16px' }}>$295B</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0c1f32', marginBottom: '8px' }}>Total Addressable Market</div>
              <div style={{ fontSize: '0.95rem', color: '#587089', lineHeight: 1.6 }}>
                African travel & tourism market with significant untapped potential for digital innovation and diaspora engagement
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CONTACT INFO SECTION */}
      <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '10px', fontFamily: FONT }}>Get in Touch</h2>
          <p style={{ fontSize: '1rem', color: '#587089', marginBottom: '40px', fontFamily: FONT }}>
            Have questions about investment opportunities? Reach out to us directly.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '32px' }}>
            <div style={{ padding: '24px', background: 'white', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
              <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 700, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: FONT }}>Email</div>
              <a href="mailto:info@iforeveryoungtours.com" style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', textDecoration: 'none', fontFamily: FONT }}>
                info@iforeveryoungtours.com
              </a>
            </div>
            <div style={{ padding: '24px', background: 'white', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
              <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 700, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: FONT }}>Phone</div>
              <a href="tel:+16787017785" style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', textDecoration: 'none', fontFamily: FONT }}>
                +1 (678) 701-7785
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <OpportunityForm type="Investment" title="Connect With Our Investment Team" />
    </div>
  )
}

export default Investment
