import React from 'react'
import { HiGlobeAlt, HiLightningBolt, HiUsers, HiOfficeBuilding, HiArrowCircleUp, HiLockClosed, HiArrowRight } from 'react-icons/hi'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Trade = () => {
  const features = [
    { icon: HiGlobeAlt, title: 'Global Trade Network', desc: 'Connect with businesses across continents for seamless trade relationships and commerce opportunities.' },
    { icon: HiLightningBolt, title: 'Fast Transactions', desc: 'Streamlined processes enabling quick negotiation and execution of trade agreements.' },
    { icon: HiUsers, title: 'Partnership Focused', desc: 'Build long-term relationships with verified vendors, buyers, and distributors worldwide.' },
    { icon: HiOfficeBuilding, title: 'Enterprise Solutions', desc: 'Scalable solutions tailored for businesses of all sizes, from startups to large corporations.' },
    { icon: HiArrowCircleUp, title: 'Market Insights', desc: 'Access real-time market data and trends to make informed business decisions.' },
    { icon: HiLockClosed, title: 'Secure & Verified', desc: 'All partners verified for credibility, ensuring safe and reliable trade transactions.' }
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
          backgroundImage: 'url(/images/trade%20and%20commerce.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12, 74, 110, 0.4), rgba(12, 74, 110, 0.7))' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Trade & Commerce</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Position FYT as a gateway for cross-border commerce and diaspora trade engagement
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
            <span>Become a Trade Partner</span>
            <HiArrowRight style={{ width: '20px', height: '20px', color: '#0369a1' }} />
          </button>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
            Why Trade with Forever Young Tours
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
            Leverage our established network and expertise to grow your business internationally
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '28px',
          marginBottom: '60px'
        }}>
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div key={idx} style={{
                background: 'white',
                padding: '30px',
                borderRadius: '12px',
                border: '1px solid rgba(14,165,233,0.15)',
                boxShadow: '0 2px 12px rgba(14,165,233,0.08)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(14,165,233,0.15)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(14,165,233,0.08)' }}
              >
                <Icon style={{ width: '40px', height: '40px', color: '#000000', marginBottom: '16px' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0c1f32', marginBottom: '10px' }}>
                  {feature.title}
                </h3>
                <p style={{ color: '#587089', lineHeight: 1.6, fontSize: '0.95rem' }}>
                  {feature.desc}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* INFO SECTION */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(3,105,161,0.05) 100%)',
        padding: '60px 20px',
        borderTop: '1px solid rgba(14,165,233,0.15)',
        borderBottom: '1px solid rgba(14,165,233,0.15)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px'
          }}>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0c1f32', marginBottom: '14px' }}>Global Trade Facilitation</h3>
              <p style={{ color: '#587089', lineHeight: 1.7, marginBottom: '16px' }}>
                We connect businesses across borders, enabling seamless trade relationships and commerce opportunities through our extensive network of verified partners.
              </p>
              <button style={{
                background: 'transparent',
                color: '#0369a1',
                border: '2px solid #0369a1',
                padding: '10px 20px',
                borderRadius: '6px',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => { e.target.style.background = '#0369a1'; e.target.style.color = 'white' }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#0369a1' }}
              >
                Learn More
              </button>
            </div>

            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0c1f32', marginBottom: '14px' }}>ODIECLOUD²π Ecosystem</h3>
              <p style={{ color: '#587089', lineHeight: 1.7, marginBottom: '16px' }}>
                Integrated with our comprehensive ecosystem for supply chain optimization, logistics coordination, and business intelligence powered by cutting-edge technology.
              </p>
              <button style={{
                background: 'transparent',
                color: '#0369a1',
                border: '2px solid #0369a1',
                padding: '10px 20px',
                borderRadius: '6px',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => { e.target.style.background = '#0369a1'; e.target.style.color = 'white' }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#0369a1' }}
              >
                Explore
              </button>
            </div>

            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0c1f32', marginBottom: '14px' }}>Tourism-Driven Trade</h3>
              <p style={{ color: '#587089', lineHeight: 1.7, marginBottom: '16px' }}>
                Leverage tourism to facilitate trade in souvenirs, cultural goods, and regional exports. Connect producers directly with international customers through our platform.
              </p>
              <button style={{
                background: 'transparent',
                color: '#0369a1',
                border: '2px solid #0369a1',
                padding: '10px 20px',
                borderRadius: '6px',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => { e.target.style.background = '#0369a1'; e.target.style.color = 'white' }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#0369a1' }}
              >
                Discover
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CTA SECTION */}
      <section style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '80px 20px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
          padding: '60px',
          borderRadius: '16px',
          color: 'white',
          textAlign: 'center',
          boxShadow: '0 20px 50px rgba(14,165,233,0.2)'
        }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '16px' }}>Ready to Expand Your Business?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px', lineHeight: 1.6 }}>
            Join our global trade network and connect with opportunities worldwide
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              padding: '14px 32px',
              background: 'white',
              color: '#0369a1',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
              transition: 'all 0.2s'
            }}
            onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 6px 24px rgba(0,0,0,0.15)' }}
            onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)' }}
            >
              Become a Supplier
            </button>
            <button style={{
              padding: '14px 32px',
              background: 'transparent',
              color: 'white',
              border: '2px solid white',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.1)' }}
            onMouseLeave={e => { e.target.style.background = 'transparent' }}
            >
              Become a Buyer
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT INFO SECTION */}
      <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '10px', fontFamily: "'Inter', system-ui, sans-serif" }}>Get in Touch</h2>
          <p style={{ fontSize: '1rem', color: '#587089', marginBottom: '40px', fontFamily: "'Inter', system-ui, sans-serif" }}>
            Have questions about trade opportunities? Reach out to us directly.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '32px' }}>
            <div style={{ padding: '24px', background: 'white', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
              <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 700, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'Inter', system-ui, sans-serif" }}>Email</div>
              <a href="mailto:info@iforeveryoungtours.com" style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', textDecoration: 'none', fontFamily: "'Inter', system-ui, sans-serif" }}>
                info@iforeveryoungtours.com
              </a>
            </div>
            <div style={{ padding: '24px', background: 'white', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
              <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 700, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'Inter', system-ui, sans-serif" }}>Phone</div>
              <a href="tel:+16787017785" style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', textDecoration: 'none', fontFamily: "'Inter', system-ui, sans-serif" }}>
                +1 (678) 701-7785
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <OpportunityForm type="Trade" title="Become a Trade Partner" />
    </div>
  )
}

export default Trade
