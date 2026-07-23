import React from 'react'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'
import { HiGlobeAlt, HiBolt, HiUsers, HiArrowTrendingUp, HiShieldCheck, HiCheckCircle } from 'react-icons/hi2'
import { HiOfficeBuilding } from "react-icons/hi";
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

const features = [
  { icon: HiGlobeAlt,       title: 'Global Trade Network',  desc: 'Connect with businesses across continents for seamless trade relationships and commerce opportunities.' },
  { icon: HiBolt,           title: 'Fast Transactions',     desc: 'Streamlined processes enabling quick negotiation and execution of trade agreements.' },
  { icon: HiUsers,          title: 'Partnership Focused',   desc: 'Build long-term relationships with verified vendors, buyers, and distributors worldwide.' },
  { icon: HiOfficeBuilding, title: 'Enterprise Solutions',  desc: 'Scalable solutions tailored for businesses of all sizes, from startups to large corporations.' },
  { icon: HiArrowTrendingUp,title: 'Market Insights',       desc: 'Access real-time market data and trends to make informed business decisions.' },
  { icon: HiShieldCheck,    title: 'Secure & Verified',     desc: 'All partners verified for credibility, ensuring safe and reliable trade transactions.' },
]

const tradeAreas = [
  { title: 'Global Trade Facilitation', desc: 'We connect businesses across borders, enabling seamless trade relationships and commerce opportunities through our extensive network of verified partners.' },
  { title: 'ODIECLOUD²π Ecosystem',     desc: 'Integrated with our comprehensive ecosystem for supply chain optimization, logistics coordination, and business intelligence powered by cutting-edge technology.' },
  { title: 'Tourism-Driven Trade',      desc: 'Leverage tourism to facilitate trade in souvenirs, cultural goods, and regional exports. Connect producers directly with international customers through our platform.' },
]

const Trade = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

    {/* HERO */}
    <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundImage: 'url(/images/trade%20and%20commerce.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>Forever Young Tours</span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Trade & Commerce</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>Position FYT as a gateway for cross-border commerce and diaspora trade engagement.</p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Become a Trade Partner <HiArrowRight size={16} />
        </Link>
      </div>
    </section>

    {/* FEATURES */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Why Trade With Us</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Why Trade with Forever Young Tours</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Leverage our established network and expertise to grow your business internationally.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
          {features.map((f, i) => { const Icon = f.icon; return (
            <div key={i} style={CARD} onMouseEnter={hover.enter} onMouseLeave={hover.leave}>
              <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{f.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{f.desc}</p>
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* TRADE AREAS */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Our Approach</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>How We Facilitate Trade</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Three pillars of our trade and commerce ecosystem.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
          {tradeAreas.map((ta, i) => (
            <div key={i} style={{ ...CARD, flexDirection: 'column', alignItems: 'flex-start' }} onMouseEnter={hover.enter} onMouseLeave={hover.leave}>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <HiGlobeAlt size={22} style={{ color: '#0369a1' }} />
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>{ta.title}</h3>
              <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.65 }}>{ta.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <OpportunityForm type="Trade" title="Become a Trade Partner" />

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to Expand Your Business?</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Join our global trade network and connect with opportunities worldwide.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Become a Supplier <HiArrowRight size={15} />
          </Link>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Become a Buyer
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default Trade
