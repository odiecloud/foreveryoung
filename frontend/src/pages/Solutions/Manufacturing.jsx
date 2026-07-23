import React from 'react'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'
import { HiSparkles, HiLightBulb, HiBriefcase, HiShieldCheck, HiArrowTrendingUp, HiCheckCircle, HiGlobeAlt, HiTruck } from 'react-icons/hi2'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CARD = {
  background: 'white', borderRadius: '24px', padding: '28px',
  border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)',
  display: 'flex', gap: '16px', alignItems: 'flex-start', transition: 'all 0.25s',
}
const ICON_BOX = {
  width: '48px', height: '48px', borderRadius: '14px',
  background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
}
const hover = {
  enter: e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' },
  leave: e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' },
}

const productCategories = [
  { icon: HiSparkles,  title: 'Apparel & Fashion',   desc: 'Branded travel wear and cultural fashion collections.', details: ['Designer travel wear', 'Cultural prints', 'Sustainable fabrics', 'Limited editions'] },
  { icon: HiLightBulb, title: 'Cultural Goods',       desc: 'Authentic local crafts and artisanal souvenirs.',        details: ['Handcrafted items', 'Local artisan partnerships', 'Heritage preservation', 'Fair trade'] },
  { icon: HiBriefcase, title: 'Travel Accessories',   desc: 'Premium travel products and functional innovations.',    details: ['Smart luggage', 'Travel organizers', 'Tech accessories', 'Wellness products'] },
]

const benefits = [
  { icon: HiShieldCheck,    title: 'Quality Assurance', desc: 'Rigorous quality control across all manufacturing processes.' },
  { icon: HiArrowTrendingUp,title: 'Market Access',     desc: 'Direct access to thousands of tourists and diaspora customers.' },
  { icon: HiCheckCircle,    title: 'Sustainability',    desc: 'Eco-friendly practices and ethical manufacturing standards.' },
  { icon: HiGlobeAlt,       title: 'Global Reach',      desc: 'Export capabilities through ODIECLOUD²π platform.' },
]

const supplyChainPoints = ['Real-time inventory management', 'Quality assurance protocols', 'Logistics optimization', 'Customer feedback integration']

const Manufacturing = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

    {/* HERO */}
    <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundImage: 'url(/images/Manufacturing%20&%20Production.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>Forever Young Tours</span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Manufacturing & Production</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>Integrate tourism with production economy for sustainable growth and market reach.</p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Become a Manufacturer <HiArrowRight size={16} />
        </Link>
      </div>
    </section>

    {/* PRODUCT CATEGORIES */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Products</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Product Categories</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Diverse product lines creating multiple revenue streams through tourism and commerce.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
          {productCategories.map((cat, i) => { const Icon = cat.icon; return (
            <div key={i} style={{ ...CARD, flexDirection: 'column', alignItems: 'flex-start' }} onMouseEnter={hover.enter} onMouseLeave={hover.leave}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '4px', fontFamily: FONT }}>{cat.title}</h3>
                  <p style={{ fontSize: '0.83rem', color: '#587089', lineHeight: 1.55 }}>{cat.desc}</p>
                </div>
              </div>
              <div style={{ borderTop: '1px solid rgba(14,165,233,0.12)', paddingTop: '12px', width: '100%' }}>
                {cat.details.map((d, j) => (
                  <div key={j} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: j < cat.details.length - 1 ? '6px' : 0 }}>
                    <span style={{ width: '6px', height: '6px', background: '#0ea5e9', borderRadius: '50%', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.83rem', color: '#374151', fontWeight: 600, fontFamily: FONT }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* BENEFITS */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Why Us</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Why Partner With Us</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Access unmatched market reach, quality standards, and global export capabilities.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '24px' }}>
          {benefits.map((b, i) => { const Icon = b.icon; return (
            <div key={i} style={CARD} onMouseEnter={hover.enter} onMouseLeave={hover.leave}>
              <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{b.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{b.desc}</p>
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* SUPPLY CHAIN */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(400px,1fr))', gap: '40px', alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '16px' }}>Supply Chain</span>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.4rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '20px' }}>Integrated Supply Chain</h2>
          <p style={{ color: '#587089', lineHeight: 1.8, marginBottom: '20px', fontSize: '0.95rem' }}>Our manufacturing ecosystem seamlessly integrates with tourism operations, ensuring quality products reach customers instantly. From local artisans to international standards, every product is crafted with care.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {supplyChainPoints.map((pt, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <HiCheckCircle size={16} style={{ color: '#0ea5e9', flexShrink: 0 }} />
                <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: 600, fontFamily: FONT }}>{pt}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', padding: '48px', borderRadius: '24px', textAlign: 'center', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <HiTruck size={32} style={{ color: 'white' }} />
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: 'white', marginBottom: '12px', fontFamily: FONT }}>Global Export Via ODIECLOUD²π</h3>
          <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.65, marginBottom: '16px', fontSize: '0.9rem' }}>Leverage our structured marketplace to reach customers across Africa and the global diaspora with your products.</p>
          <div style={{ fontSize: '0.88rem', color: '#7dd3fc', fontWeight: 700 }}>Scale your reach exponentially</div>
        </div>
      </div>
    </section>

    <OpportunityForm type="Manufacturing" title="Partner With Us in Manufacturing" />

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to Partner in Manufacturing?</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Connect with our team to explore manufacturing and production partnership opportunities.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Get in Touch <HiArrowRight size={15} />
          </Link>
          <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Become a Member
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default Manufacturing
