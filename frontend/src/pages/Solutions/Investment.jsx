import React from 'react'
import { HiBriefcase, HiUsers, HiGlobe, HiChartBar, HiDocument } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const VEHICLES = [
  {
    icon: Briefcase,
    title: 'Equity Investment',
    color: '#0ea5e9', bg: '#e0f2fe',
    desc: 'Take a direct ownership stake in Forever Young Tours. Participate in revenue growth as we expand across new African markets.',
    perks: ['Proportional profit sharing', 'Board observer seat (Series A+)', 'Preferential future round access'],
  },
  {
    icon: Users,
    title: 'Joint Ventures',
    color: '#10b981', bg: '#dcfce7',
    highlight: true,
    desc: 'Co-develop regional tour operations or destination-specific ventures. Share risk, share reward, leverage FYT\'s brand and network.',
    perks: ['Shared P&L structure', 'Local market co-management', 'Jointly branded marketing assets'],
  },
  {
    icon: Layers,
    title: 'ODIECLOUD Ecosystem',
    color: '#8b5cf6', bg: '#ede9fe',
    desc: 'Invest in or integrate with the broader ODIECLOUD digital ecosystem — technology, trade, manufacturing, and travel under one umbrella.',
    perks: ['Cross-venture revenue streams', 'Tech platform licensing', 'Strategic ecosystem positioning'],
  },
]

const STATS = [
  { v: '5.5%',  l: 'Africa Tourism CAGR' },
  { v: '$168B', l: 'African Tourism Market 2030' },
  { v: '3×',    l: 'Projected 5yr Revenue Growth' },
  { v: '15+',   l: 'Active Market Destinations' },
]

const WHY = [
  { icon: TrendingUp, title: 'Fastest-growing region',  desc: 'Africa is the world\'s fastest-growing outbound and inbound tourism market through 2030.' },
  { icon: Globe,      title: 'First-mover advantage',   desc: 'FYT operates in underserved corridors where digital tour platforms are nascent.' },
  { icon: Shield,     title: 'Asset-light model',       desc: 'Technology-led operations mean high margins with minimal fixed asset exposure.' },
  { icon: DollarSign, title: 'Multiple revenue streams', desc: 'Tour sales, affiliate commissions, MICE, and B2B licensing create diversified income.' },
  { icon: Zap,        title: 'ODIECLOUD synergies',     desc: 'FYT sits at the centre of the ODIECLOUD ecosystem — manufacturing, trade, and tech amplify returns.' },
  { icon: Building2,  title: 'Proven operations',       desc: '10+ years of tour operations, established brand, and a growing channel partner network.' },
]

const Investment = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

    {/* HERO */}
    <section style={{ paddingTop: 'calc(64px + 56px)', paddingBottom: '72px', background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 55%,#0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
      <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '380px', height: '380px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
      <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '280px', height: '280px', borderRadius: '50%', background: 'rgba(14,165,233,0.08)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '720px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '6px 18px', marginBottom: '20px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.9)', fontWeight: 700, letterSpacing: '0.1em' }}>
          <BarChart2 size={12} /> INVESTOR RELATIONS · ODIECLOUD VENTURES
        </div>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
          Invest in Africa's<br /><span style={{ color: '#7dd3fc' }}>Travel & Digital Future</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '32px', maxWidth: '560px', margin: '0 auto 32px' }}>
          Forever Young Tours is at the intersection of Africa's fastest-growing tourism market and a vertically integrated digital ecosystem. Early investors join at a compelling inflection point.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '14px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.18)' }}>
            Contact Investor Relations <ArrowRight size={15} />
          </Link>
          <a href="#vehicles" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 24px', background: 'rgba(255,255,255,0.12)', color: 'white', borderRadius: '14px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', border: '1.5px solid rgba(255,255,255,0.25)' }}>
            View Investment Options
          </a>
        </div>
      </div>
    </section>

      {/* INFO CARDS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiChartBar size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Investment Thesis</h2>
            <p className="text-gray-600">Tourism + Infrastructure + Digital Innovation = Exponential Growth</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiGlobe size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Market Opportunity</h2>
            <p className="text-gray-600">Africa's tourism market is growing at 5.5% annually. The digital transformation of travel creates unprecedented opportunities for early investors.</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiUsers size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Investment Vehicles</h2>
            <ul className="text-gray-600 text-left" style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}><HiBriefcase size={18} style={{ color: '#000000' }} /> <strong>Equity Investment</strong> - Direct stake in Forever Young Tours</li>
              <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}><HiUsers size={18} style={{ color: '#000000' }} /> <strong>Joint Ventures</strong> - Co-develop regional expansion</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><HiGlobe size={18} style={{ color: '#000000' }} /> <strong>Strategic Partnerships</strong> - ODIECLOUD ecosystem integration</li>
            </ul>
          </div>
        ))}
      </div>
    </div>

    {/* INVESTMENT VEHICLES */}
    <section id="vehicles" style={{ padding: '80px 24px', background: 'white' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>HOW TO INVEST</div>
          <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: '10px' }}>Investment Vehicles</h2>
          <p style={{ color: '#64748b', fontSize: '0.95rem', maxWidth: '520px', margin: '0 auto' }}>Three distinct paths to participate in FYT and the ODIECLOUD ecosystem.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '24px' }}>
          {VEHICLES.map(v => {
            const Icon = v.icon
            return (
              <div key={v.title} style={{ borderRadius: '20px', overflow: 'hidden', border: v.highlight ? `2px solid ${v.color}` : '1.5px solid #e2e8f0', boxShadow: v.highlight ? `0 20px 60px ${v.color}20` : '0 2px 12px rgba(0,0,0,0.04)' }}>
                {v.highlight && <div style={{ background: `linear-gradient(135deg,${v.color},#059669)`, color: 'white', textAlign: 'center', padding: '8px', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em' }}>MOST FLEXIBLE</div>}
                <div style={{ padding: '28px', background: v.highlight ? '#fafffe' : 'white' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: `linear-gradient(135deg,${v.color},${v.color}cc)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 16px ${v.color}40` }}>
                      <Icon size={22} style={{ color: 'white' }} />
                    </div>
                    <h3 style={{ fontWeight: 900, fontSize: '1.1rem', color: '#0f172a' }}>{v.title}</h3>
                  </div>
                  <p style={{ color: '#475569', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '20px' }}>{v.desc}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '24px' }}>
                    {v.perks.map(p => (
                      <div key={p} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <CheckCircle size={14} style={{ color: v.color, flexShrink: 0 }} />
                        <span style={{ fontSize: '0.82rem', color: '#374151' }}>{p}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '11px', background: `linear-gradient(135deg,${v.color},${v.color}bb)`, color: 'white', borderRadius: '12px', fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none' }}>
                    Enquire Now <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center grid grid-cols-1 md:grid-cols-2 gap-8">
          <a
            href="#contact-investor"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            <HiDocument size={22} style={{ color: '#ffffff' }} /> Investor Contact Form
          </a>
          <a
            href="#download-brief"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            <FileText size={22} /> Download Investor Brief
          </a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '20px' }}>
          {WHY.map(w => {
            const Icon = w.icon
            return (
              <div key={w.title} style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1.5px solid #e2e8f0', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} style={{ color: '#0369a1' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', marginBottom: '5px' }}>{w.title}</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.6 }}>{w.desc}</div>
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
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '580px', margin: '0 auto' }}>
        <BarChart2 size={40} style={{ color: '#7dd3fc', marginBottom: '18px' }} />
        <h2 style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.02em', marginBottom: '14px' }}>Ready to Invest?</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '32px' }}>
          We welcome serious inquiries from institutional investors, family offices, and strategic partners. Confidential investor brief available on request.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '12px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.2)' }}>
            Contact Investor Relations <ArrowRight size={15} />
          </Link>
          <Link to="/solutions/business-opportunities" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 24px', background: 'rgba(255,255,255,0.12)', color: 'white', borderRadius: '12px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', border: '1.5px solid rgba(255,255,255,0.25)' }}>
            View AAL Program
          </Link>
        </div>
      </div>
    </section>

  </div>
)

export default Investment
