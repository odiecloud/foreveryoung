import React from 'react'
import { HiGlobe, HiLightningBolt, HiUsers, HiOfficeBuilding, HiArrowTrendingUp, HiLockClosed, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Trade = () => {
  const features = [
    { icon: HiGlobe, title: 'Global Trade Network', desc: 'Connect with businesses across continents for seamless trade relationships and commerce opportunities.' },
    { icon: HiLightningBolt, title: 'Fast Transactions', desc: 'Streamlined processes enabling quick negotiation and execution of trade agreements.' },
    { icon: HiUsers, title: 'Partnership Focused', desc: 'Build long-term relationships with verified vendors, buyers, and distributors worldwide.' },
    { icon: HiOfficeBuilding, title: 'Enterprise Solutions', desc: 'Scalable solutions tailored for businesses of all sizes, from startups to large corporations.' },
    { icon: HiArrowTrendingUp, title: 'Market Insights', desc: 'Access real-time market data and trends to make informed business decisions.' },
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
          background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <img src="/images/Global Curated Experiences.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Trade & Commerce</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Position FYT as a gateway for cross-border commerce and diaspora trade engagement
          </p>
          <Link to="/contact"
            style={{
              marginTop: '32px',
              padding: '14px 32px',
              background: 'white',
              color: '#0369a1',
              borderRadius: '9999px',
              fontSize: '1rem',
              fontWeight: 700,
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none'
            }}
          >
            <span>Become a Trade Partner</span>
            <HiArrowRight style={{ width: '20px', height: '20px', color: '#000000' }} />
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
              <Link to="/contact" style={{ display: 'inline-block', background: 'transparent', color: '#0369a1', border: '2px solid #0369a1', padding: '10px 20px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none' }}>Learn More</Link>
            </div>

            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0c1f32', marginBottom: '14px' }}>ODIECLOUD²π Ecosystem</h3>
              <p style={{ color: '#587089', lineHeight: 1.7, marginBottom: '16px' }}>
                Integrated with our comprehensive ecosystem for supply chain optimization, logistics coordination, and business intelligence powered by cutting-edge technology.
              </p>
              <Link to="/solutions/investment" style={{ display: 'inline-block', color: '#0369a1', border: '2px solid #0369a1', padding: '10px 20px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none' }}>Explore</Link>
            </div>

            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0c1f32', marginBottom: '14px' }}>Tourism-Driven Trade</h3>
              <p style={{ color: '#587089', lineHeight: 1.7, marginBottom: '16px' }}>
                Leverage tourism to facilitate trade in souvenirs, cultural goods, and regional exports. Connect producers directly with international customers through our platform.
              </p>
              <Link to="/solutions/manufacturing" style={{ display: 'inline-block', color: '#0369a1', border: '2px solid #0369a1', padding: '10px 20px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none' }}>Discover</Link>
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
            <Link to="/contact" style={{ padding: '14px 32px', background: 'white', color: '#0369a1', borderRadius: '8px', fontSize: '1rem', fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}>Become a Supplier</Link>
            <Link to="/contact" style={{ padding: '14px 32px', background: 'transparent', color: 'white', border: '2px solid white', borderRadius: '8px', fontSize: '1rem', fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}>Become a Buyer</Link>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Trade
