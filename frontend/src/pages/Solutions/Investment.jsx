import React from 'react'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'
import { HiBriefcase, HiArrowTrendingUp, HiGlobeAlt, HiShieldCheck, HiLightBulb, HiCurrencyDollar, HiCheckCircle } from 'react-icons/hi2'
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

const keyMetrics = [
  { label: 'Market Growth',       value: '5.5%',   subtitle: 'Annual African tourism expansion' },
  { label: 'Digital Opportunity', value: '300%',   subtitle: 'Expected digital economy growth' },
  { label: 'ROI Timeline',        value: '3–5 yrs',subtitle: 'Projected return window' },
  { label: 'Total TAM',           value: '$295B',  subtitle: 'African travel & tourism market' },
]

const highlights = [
  { icon: HiShieldCheck,    title: 'Proven Track Record',      desc: 'Established operations across Africa with growing market penetration and strong customer base.' },
  { icon: HiLightBulb,      title: 'Innovation-Driven',        desc: 'Integrating cutting-edge digital solutions with traditional tourism to create unique value.' },
  { icon: HiCurrencyDollar, title: 'Multiple Revenue Streams', desc: 'Tourism, digital commerce, manufacturing, partnerships & affiliate programs diversify income.' },
]

const investmentVehicles = [
  { icon: HiBriefcase,      title: 'Equity Investment',    desc: 'Direct equity stake in Forever Young Tours with full participation in growth and decision-making.', features: ['Voting rights', 'Dividend sharing', 'Board representation'] },
  { icon: HiArrowTrendingUp,title: 'Joint Ventures',       desc: 'Co-develop and co-operate regional expansion with shared investment and profits.',                  features: ['Shared control', 'Regional focus', 'Scaled growth'] },
  { icon: HiGlobeAlt,       title: 'Strategic Partnerships',desc: 'Integrate with ODIECLOUD ecosystem for enhanced digital commerce reach.',                          features: ['Ecosystem access', 'Tech infrastructure', 'Global reach'] },
]

const marketPoints = ['5.5% annual growth rate', 'Underserved diaspora market', 'Digital transformation tailwind', 'Multi-sector revenue streams']

const Investment = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

    {/* HERO */}
    <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundImage: 'url(/images/Investment%20Opportunities.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>Forever Young Tours</span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Investment Opportunities</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>Invest in the future of African tourism and the digital economy with proven returns and exponential growth potential.</p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Connect With Our Team <HiArrowRight size={16} />
        </Link>
      </div>
    </section>

    {/* KEY METRICS */}
    <section style={{ padding: '60px 24px', background: 'linear-gradient(135deg,rgba(14,165,233,0.06),rgba(3,105,161,0.04))' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '20px' }}>
        {keyMetrics.map((m, i) => (
          <div key={i} style={{
            textAlign: 'center',
            padding: '28px 22px',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(240,249,255,0.96) 100%)',
            borderRadius: '24px',
            border: '2px solid rgba(14,165,233,0.12)',
            boxShadow: '0 8px 24px rgba(14,165,233,0.08)',
            minHeight: '190px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '18px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0369a1' }}>{i + 1}</span>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 900, color: '#0369a1', marginBottom: '8px', lineHeight: 1.05 }}>{m.value}</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', letterSpacing: '0.01em' }}>{m.label}</div>
            <div style={{ fontSize: '0.78rem', color: '#587089', lineHeight: 1.5, maxWidth: '180px' }}>{m.subtitle}</div>
          </div>
        ))}
      </div>
    </section>

    {/* INVESTMENT THESIS */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Why Invest</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Investment Thesis</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Tourism + Infrastructure + Digital Innovation = Exponential Growth.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
          {highlights.map((h, i) => { const Icon = h.icon; return (
            <div key={i} style={CARD} onMouseEnter={hover.enter} onMouseLeave={hover.leave}>
              <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{h.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{h.desc}</p>
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* INVESTMENT VEHICLES */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>How to Invest</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Investment Vehicles</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Multiple pathways tailored to your investment profile and strategic goals.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
          {investmentVehicles.map((v, i) => { const Icon = v.icon; return (
            <div key={i} style={{ ...CARD, flexDirection: 'column', alignItems: 'flex-start' }} onMouseEnter={hover.enter} onMouseLeave={hover.leave}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, alignSelf: 'center' }}>{v.title}</h3>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62, marginBottom: '14px' }}>{v.desc}</p>
              <div style={{ borderTop: '1px solid rgba(14,165,233,0.12)', paddingTop: '12px', width: '100%' }}>
                {v.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: j < v.features.length - 1 ? '6px' : 0 }}>
                    <span style={{ width: '6px', height: '6px', background: '#0ea5e9', borderRadius: '50%', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.83rem', color: '#374151', fontWeight: 600, fontFamily: FONT }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* MARKET OPPORTUNITY */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(400px,1fr))', gap: '40px', alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '16px' }}>Market</span>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.4rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '20px' }}>Untapped Market Opportunity</h2>
          <p style={{ color: '#587089', lineHeight: 1.8, marginBottom: '20px', fontSize: '0.95rem' }}>Africa's tourism market represents one of the world's most exciting investment opportunities. With growing middle-class populations, increasing business travel, and rising diaspora engagement, the region is positioned for transformative growth.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {marketPoints.map((pt, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <HiCheckCircle size={16} style={{ color: '#0ea5e9', flexShrink: 0 }} />
                <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: 600, fontFamily: FONT }}>{pt}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', padding: '48px', borderRadius: '24px', textAlign: 'center', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
          <div style={{ fontSize: '3.5rem', fontWeight: 900, color: 'white', marginBottom: '12px' }}>$295B</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'rgba(255,255,255,0.9)', marginBottom: '10px' }}>Total Addressable Market</div>
          <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.65 }}>African travel & tourism market with significant untapped potential for digital innovation and diaspora engagement.</div>
        </div>
      </div>
    </section>

    <OpportunityForm type="Investment" title="Connect With Our Investment Team" />

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to Invest in Africa's Future?</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Connect with our investment team to explore opportunities tailored to your goals.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Connect With Us <HiArrowRight size={15} />
          </Link>
          <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Become a Member
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default Investment
