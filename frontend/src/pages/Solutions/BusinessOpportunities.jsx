import React from 'react'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiExternalLink } from 'react-icons/hi'
import { HiUser, HiCheckCircle, HiArrowTrendingUp, HiLightBulb, HiShieldCheck, HiUsers, HiShieldCheck as HiShieldCheckHi, HiGlobeAlt, HiBolt } from 'react-icons/hi2'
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

const aalBenefits = [
  { icon: HiCheckCircle,    title: 'Competitive Commissions', desc: 'Earn 15–25% commissions on direct bookings, 5–10% on referrals.' },
  { icon: HiArrowTrendingUp,title: 'Passive Income',          desc: 'Build recurring revenue streams through membership referrals.' },
  { icon: HiLightBulb,      title: 'Marketing Support',       desc: 'Access promotional materials, training, and campaign support.' },
  { icon: HiShieldCheck,    title: 'Partner Protection',       desc: 'Transparent commission structure with quarterly payouts.' },
]

const incomePathways = [
  { icon: HiUser,          level: 'Advisor',   earnings: '$500 – $2,000/mo',  desc: 'Entry-level partner earning base commissions.',                    features: ['Base commissions', 'Training access', 'Marketing materials', '1:1 support'] },
  { icon: HiUsers,         level: 'Senior',    earnings: '$2,000 – $10,000/mo',desc: 'Mid-tier with higher commissions and team bonuses.',               features: ['Higher commissions', 'Team bonuses', 'Co-branding', 'Event invites'] },
  { icon: HiOfficeBuilding,level: 'Executive', earnings: '$10,000+/mo',        desc: 'Top-tier with premium benefits and strategic partnerships.',       features: ['Premium rates', 'Revenue sharing', 'Strategic input', 'Board access'] },
]

const ecosystemPartners = [
  { name: 'AUREON9',              url: 'https://www.aureon9.com/',   icon: HiShieldCheckHi, desc: 'A governed platform for participant classification, identity verification, tier progression, AUREX rewards, and controlled opportunity access — powered by ODIEBOARD.', benefits: ['Identity verification', 'Tier progression', 'AUREX rewards', 'Opportunity control'] },
  { name: 'The Unwilling Affiliate', url: 'https://imylonwason.com/', icon: HiBolt,          desc: 'The opportunity to build businesses, partnerships, and wealth within the ODIECLOUD²π ecosystem.',                                                                    benefits: ['Business building', 'Partnership network', 'Wealth creation', 'Ecosystem access'] },
  { name: 'ODIECLOUD²π',          url: 'https://odiecloud.com/',     icon: HiGlobeAlt,      desc: 'A governance-engineered digital and commercial infrastructure designed to connect businesses, entrepreneurs, investors, and innovators across Africa and the global diaspora.', benefits: ['Global infrastructure', 'Business connection', 'Innovation hub', 'Diaspora network'] },
]

const metrics = [
  { value: '5,000+', label: 'Active Partners' },
  { value: '40%',    label: 'Avg Growth/Year' },
  { value: '$2.5M+', label: 'Partner Commissions Paid' },
  { value: '98%',    label: 'Satisfaction Rate' },
]

const BusinessOpportunities = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

    {/* HERO */}
    <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundImage: 'url(/images/Business%20Opportunities.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>Forever Young Tours</span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Business Opportunities</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>Join as an AAL Channel Partner and build a thriving business with Forever Young Tours.</p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Start Your Journey <HiArrowRight size={16} />
        </Link>
      </div>
    </section>

    {/* AAL BENEFITS */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>AAL Program</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>About AAL (An Affiliate Life)</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Our comprehensive partner program designed to empower entrepreneurs and travel enthusiasts to build sustainable, scalable income.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '24px' }}>
          {aalBenefits.map((b, i) => { const Icon = b.icon; return (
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

    {/* INCOME PATHWAYS */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Earning Tiers</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Income Pathways</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Three tiers of partnership with increasing earning potential and benefits.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '28px' }}>
          {incomePathways.map((p, i) => { const Icon = p.icon; return (
            <div key={i} style={{ ...CARD, flexDirection: 'column', alignItems: 'flex-start' }} onMouseEnter={hover.enter} onMouseLeave={hover.leave}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
                <div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0c1f32', marginBottom: '2px', fontFamily: FONT }}>{p.level}</h3>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#0ea5e9' }}>{p.earnings}</div>
                </div>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62, marginBottom: '16px' }}>{p.desc}</p>
              <div style={{ borderTop: '1px solid rgba(14,165,233,0.12)', paddingTop: '14px', width: '100%' }}>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: j < p.features.length - 1 ? '8px' : 0 }}>
                    <HiCheckCircle size={14} style={{ color: '#0ea5e9', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.83rem', color: '#374151', fontWeight: 600, fontFamily: FONT }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* ECOSYSTEM PARTNERS */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Ecosystem</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Connected Ecosystem Partners</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Access powerful platforms and networks that amplify your reach and earning potential.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
          {ecosystemPartners.map((ep, i) => { const Icon = ep.icon; return (
            <div key={i} style={{ ...CARD, flexDirection: 'column', alignItems: 'flex-start' }} onMouseEnter={hover.enter} onMouseLeave={hover.leave}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, alignSelf: 'center' }}>{ep.name}</h3>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.65, marginBottom: '14px' }}>{ep.desc}</p>
              <div style={{ borderTop: '1px solid rgba(14,165,233,0.12)', paddingTop: '12px', width: '100%', marginBottom: '14px' }}>
                {ep.benefits.map((b, j) => (
                  <div key={j} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: j < ep.benefits.length - 1 ? '6px' : 0 }}>
                    <span style={{ width: '6px', height: '6px', background: '#0ea5e9', borderRadius: '50%', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.83rem', color: '#374151', fontWeight: 600, fontFamily: FONT }}>{b}</span>
                  </div>
                ))}
              </div>
              <a href={ep.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0369a1', textDecoration: 'none', fontWeight: 700, fontSize: '0.85rem' }}>
                Visit Platform <HiExternalLink size={14} />
              </a>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* METRICS */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Why Partners Choose Us</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '20px' }}>
          {metrics.map((m, i) => (
            <div key={i} style={{
              textAlign: 'center',
              padding: '28px 22px',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(240,249,255,0.96) 100%)',
              borderRadius: '24px',
              border: '2px solid rgba(14,165,233,0.12)',
              boxShadow: '0 8px 24px rgba(14,165,233,0.08)',
              minHeight: '180px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '18px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0369a1' }}>{i + 1}</span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#0369a1', marginBottom: '8px', lineHeight: 1.05 }}>{m.value}</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0c1f32' }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <OpportunityForm type="Business Opportunities" title="Start Your Business Journey" />

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to Start Your Business Journey?</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Join thousands of partners building sustainable income with Forever Young Tours.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Get Started <HiArrowRight size={15} />
          </Link>
          <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Become a Member
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default BusinessOpportunities
