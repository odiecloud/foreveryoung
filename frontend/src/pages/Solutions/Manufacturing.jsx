import React from 'react'
import { HiSparkles, HiBriefcase, HiTruck, HiUsers, HiArrowRight } from 'react-icons/hi'
import { HiGlobe, HiLightBulb, HiStar, HiShieldCheck, HiTrendingUp, HiCheckCircle as HiLeaf } from 'react-icons/hi'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Manufacturing = () => {
  const productCategories = [
    {
      icon: HiSparkles,
      title: 'Apparel & Fashion',
      desc: 'Branded travel wear and cultural fashion collections',
      details: ['Designer travel wear', 'Cultural prints', 'Sustainable fabrics', 'Limited editions']
    },
    {
      icon: HiLightBulb,
      title: 'Cultural Goods',
      desc: 'Authentic local crafts and artisanal souvenirs',
      details: ['Handcrafted items', 'Local artisan partnerships', 'Heritage preservation', 'Fair trade']
    },
    {
      icon: HiBriefcase,
      title: 'Travel Accessories',
      desc: 'Premium travel products and functional innovations',
      details: ['Smart luggage', 'Travel organizers', 'Tech accessories', 'Wellness products']
    }
  ]

  const benefits = [
    { icon: HiShieldCheck, title: 'Quality Assurance', desc: 'Rigorous quality control across all manufacturing processes' },
    { icon: HiTrendingUp, title: 'Market Access', desc: 'Direct access to thousands of tourists and diaspora customers' },
    { icon: HiLeaf, title: 'Sustainability', desc: 'Eco-friendly practices and ethical manufacturing standards' },
    { icon: HiGlobe, title: 'Global Reach', desc: 'Export capabilities through ODIECLOUD²π platform' }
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
          backgroundImage: 'url(/images/Manufacturing%20&%20Production.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12, 74, 110, 0.4), rgba(12, 74, 110, 0.7))' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Manufacturing & Production</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Integrate tourism with production economy for sustainable growth and market reach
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
            <span>Become a Manufacturer</span>
            <HiArrowRight style={{ width: '20px', height: '20px', color: '#0369a1' }} />
          </button>
        </div>
      </section>

      {/* PRODUCT CATEGORIES SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              Product Categories
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
              Diverse product lines creating multiple revenue streams through tourism and commerce
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '28px'
          }}>
            {productCategories.map((category, idx) => {
              const Icon = category.icon
              return (
                <div key={idx} style={{
                  background: 'white',
                  padding: '32px',
                  borderRadius: '12px',
                  border: '1px solid rgba(14,165,233,0.15)',
                  boxShadow: '0 2px 12px rgba(14,165,233,0.08)',
                  transition: 'transform 0.3s, box-shadow 0.3s'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(14,165,233,0.15)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(14,165,233,0.08)' }}
                >
                  <Icon style={{ width: '44px', height: '44px', color: '#0ea5e9', marginBottom: '20px' }} />
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0c1f32', marginBottom: '12px' }}>
                    {category.title}
                  </h3>
                  <p style={{ color: '#587089', lineHeight: 1.6, fontSize: '0.95rem', marginBottom: '20px' }}>
                    {category.desc}
                  </p>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    {category.details.map((detail, didx) => (
                      <div key={didx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#0c1f32', fontWeight: 600 }}>
                        <HiStar style={{ width: '14px', height: '14px', color: '#0ea5e9', flexShrink: 0 }} />
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: '#ffffff' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              Why Partner With Us
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
              Access unmatched market reach, quality standards, and global export capabilities
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px'
          }}>
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <div key={idx} style={{
                  background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(3,105,161,0.04) 100%)',
                  padding: '28px',
                  borderRadius: '12px',
                  border: '1px solid rgba(14,165,233,0.2)',
                  textAlign: 'center',
                  transition: 'transform 0.3s'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  <Icon style={{ width: '40px', height: '40px', color: '#0369a1', marginBottom: '16px', margin: '0 auto 16px' }} />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '10px' }}>
                    {benefit.title}
                  </h3>
                  <p style={{ color: '#587089', lineHeight: 1.6, fontSize: '0.9rem' }}>
                    {benefit.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SUPPLY CHAIN SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(3,105,161,0.05) 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '40px',
            alignItems: 'center'
          }}>
            <div>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '24px' }}>
                Integrated Supply Chain
              </h2>
              <p style={{ color: '#587089', lineHeight: 1.8, marginBottom: '20px', fontSize: '1rem' }}>
                Our manufacturing ecosystem seamlessly integrates with tourism operations, ensuring quality products reach customers instantly.
              </p>
              <p style={{ color: '#587089', lineHeight: 1.8, marginBottom: '20px', fontSize: '1rem' }}>
                From local artisans to international standards, every product is crafted with care and delivered with excellence.
              </p>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {['Real-time inventory management', 'Quality assurance protocols', 'Logistics optimization', 'Customer feedback integration'].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', color: '#0c1f32', fontWeight: 600 }}>
                    <span style={{ width: '8px', height: '8px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', borderRadius: '50%' }}></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{
              background: 'white',
              padding: '40px',
              borderRadius: '16px',
              border: '2px solid rgba(14, 165, 233, 0.2)',
              textAlign: 'center'
            }}>
              <HiTruck style={{ width: '60px', height: '60px', color: '#0ea5e9', margin: '0 auto 20px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
                Global Export Via ODIECLOUD²π
              </h3>
              <p style={{ color: '#587089', lineHeight: 1.7, marginBottom: '20px' }}>
                Leverage our structured marketplace to reach customers across Africa and the global diaspora with your products.
              </p>
              <div style={{ fontSize: '0.95rem', color: '#0ea5e9', fontWeight: 700 }}>
                Scale your reach exponentially
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INFO SECTION */}
      <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '10px', fontFamily: "'Inter', system-ui, sans-serif" }}>Get in Touch</h2>
          <p style={{ fontSize: '1rem', color: '#587089', marginBottom: '40px', fontFamily: "'Inter', system-ui, sans-serif" }}>
            Have questions about manufacturing partnerships? Reach out to us directly.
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
      <OpportunityForm type="Manufacturing" title="Partner With Us in Manufacturing" />
    </div>
  )
}

export default Manufacturing
