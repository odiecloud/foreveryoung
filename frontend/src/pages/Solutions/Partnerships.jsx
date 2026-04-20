import React from 'react'
import { HiBuildingLibrary, HiCode, HiUsers, HiGlobalAlt, HiSparkles } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const TYPES = [
  { icon: Hotel,     color: '#0ea5e9', bg: '#e0f2fe', title: 'Tourism & Hospitality', desc: 'Hotels, lodges, airlines, and ground operators who want to reach FYT\'s growing traveller base across Africa.' },
  { icon: Code,      color: '#8b5cf6', bg: '#ede9fe', title: 'Technology & SaaS',     desc: 'Digital platforms and tech companies seeking integration with the ODIECLOUD ecosystem and FYT\'s booking infrastructure.' },
  { icon: Users,     color: '#10b981', bg: '#dcfce7', title: 'NGOs & Government',     desc: 'Development organisations, tourism boards, and government agencies driving sustainable community tourism.' },
  { icon: Globe,     color: '#d97706', bg: '#fef3c7', title: 'International Agents',  desc: 'Overseas travel agencies and DMCs looking to add curated Africa tours to their portfolio through a trusted operator.' },
  { icon: Leaf,      color: '#16a34a', bg: '#dcfce7', title: 'Eco & Conservation',    desc: 'Conservation trusts and eco-tourism initiatives that align with our responsible tourism values.' },
  { icon: Building2, color: '#0369a1', bg: '#dbeafe', title: 'Corporate & B2B',       desc: 'Businesses that need MICE, incentive travel, or staff wellbeing programmes in Africa.' },
]

const BENEFITS = [
  { icon: Network,   title: 'Access Our Network',      desc: 'Reach FYT\'s travellers, AAL channel partners, and corporate clients across 12+ countries.' },
  { icon: TrendingUp, title: 'Co-marketing Exposure',  desc: 'Joint campaigns, co-branded content, and platform placement to amplify your reach.' },
  { icon: Zap,       title: 'ODIECLOUD Integration',   desc: 'Plug into our digital ecosystem for referrals, API access, and cross-venture opportunities.' },
  { icon: Link2, title: 'Dedicated Account Lead',  desc: 'A named relationship manager to ensure the partnership delivers on both sides.' },
]

const Partnerships = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

    {/* HERO */}
    <section style={{ paddingTop: 'calc(64px + 56px)', paddingBottom: '72px', background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 55%,#0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
      <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '360px', height: '360px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '720px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '6px 18px', marginBottom: '20px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.9)', fontWeight: 700, letterSpacing: '0.1em' }}>
          <Link2 size={12} /> STRATEGIC PARTNERSHIPS · ODIECLOUD ECOSYSTEM
        </div>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
          Build Something Bigger<br /><span style={{ color: '#7dd3fc' }}>Together</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '32px', maxWidth: '560px', margin: '0 auto 32px' }}>
          We partner with organisations that share our commitment to Africa, quality travel, and sustainable growth. If that's you — let's talk.
        </p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '14px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.18)' }}>
          Propose a Partnership <ArrowRight size={15} />
        </Link>
      </div>
    </section>

    {/* STATS */}
    <div style={{ background: '#0f172a', padding: '24px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: '20px', textAlign: 'center' }}>
        {[{ v: '50+', l: 'Active Partners' }, { v: '12+', l: 'Countries' }, { v: '6', l: 'Partner Types' }, { v: '48hrs', l: 'Response Time' }].map(s => (
          <div key={s.l}><div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#38bdf8' }}>{s.v}</div><div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px', fontWeight: 600 }}>{s.l}</div></div>
        ))}
      </div>
    </div>

    {/* PARTNER TYPES */}
    <section style={{ padding: '80px 24px', background: 'white' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>WHO WE PARTNER WITH</div>
          <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>Partnership Types</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '20px' }}>
          {TYPES.map(t => {
            const Icon = t.icon
            return (
              <div key={t.title} style={{ background: '#f8fafc', borderRadius: '16px', padding: '24px', border: '1.5px solid #e2e8f0', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: t.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} style={{ color: t.color }} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0f172a', marginBottom: '6px' }}>{t.title}</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.6 }}>{t.desc}</div>
                </div>
              </div>
            )
          })}
      {/* PARTNERSHIP CATEGORIES SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiBuildingLibrary size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Tourism Partnerships</h2>
            <p className="text-gray-600">Hotels, airlines, tour operators and travel service providers</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiCode size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Tech Partnerships</h2>
            <p className="text-gray-600">ODIETECH integration and digital innovation development</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiUsers size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>NGO & Government</h2>
            <p className="text-gray-600">Community and sustainable development initiatives</p>
          </div>
        </div>
      </div>
    </section>

    {/* BENEFITS */}
    <section style={{ padding: '80px 24px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>WHAT YOU GAIN</div>
          <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>Why Partner With FYT?</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(380px,1fr))', gap: '20px' }}>
          {BENEFITS.map(b => {
            const Icon = b.icon
            return (
              <div key={b.title} style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1.5px solid #e2e8f0', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} style={{ color: '#0369a1' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', marginBottom: '5px' }}>{b.title}</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.6 }}>{b.desc}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0c4a6e,#0369a1,#0ea5e9)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '260px', height: '260px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '560px', margin: '0 auto' }}>
        <Link2 size={40} style={{ color: '#7dd3fc', marginBottom: '18px' }} />
        <h2 style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.02em', marginBottom: '14px' }}>Ready to Collaborate?</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '32px' }}>
          Tell us about your organisation and goals. We'll respond within 48 hours with a partnership proposal tailored to you.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '12px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.2)' }}>
            Apply for Partnership <ArrowRight size={15} />
          </Link>
          <Link to="/solutions/investment" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 24px', background: 'rgba(255,255,255,0.12)', color: 'white', borderRadius: '12px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', border: '1.5px solid rgba(255,255,255,0.25)' }}>
            View Investment Options
          </Link>
        </div>
      </div>
    </section>

  </div>
)

export default Partnerships
