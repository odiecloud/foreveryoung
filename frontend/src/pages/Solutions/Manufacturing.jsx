import React from 'react'
import { HiSparkles, HiPalette, HiBriefcase, HiTruck, HiGlobe, HiUsers } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const PRODUCTS = [
  { icon: Shirt,     color: '#0ea5e9', bg: '#e0f2fe', title: 'Travel Apparel',       desc: 'Branded tour wear, safari clothing, and cultural fashion lines produced in Africa and distributed globally.' },
  { icon: Palette,   color: '#8b5cf6', bg: '#ede9fe', title: 'Cultural Goods',       desc: 'Authentic African crafts, curated souvenirs, and artisanal products sourced directly from local producers.' },
  { icon: Briefcase, color: '#10b981', bg: '#dcfce7', title: 'Travel Accessories',   desc: 'Premium luggage tags, travel kits, and branded accessories sold through FYT tours and the online store.' },
  { icon: Package,   color: '#d97706', bg: '#fef3c7', title: 'Custom Merchandise',   desc: 'White-label and co-branded production for corporate clients, events, and tour operator partners.' },
]

const PIPELINE = [
  { icon: Truck,      title: 'Local Sourcing',     desc: 'We partner with African manufacturers and artisans to ensure quality and community impact.' },
  { icon: Globe,      title: 'Global Distribution', desc: 'ODIECLOUD²π connects our production to buyers, agents, and platforms in 40+ countries.' },
  { icon: TrendingUp, title: 'Revenue Sharing',     desc: 'Producers, channel partners, and FYT all share in the value chain — no margin monopoly.' },
  { icon: Zap,        title: 'Fast to Market',      desc: 'From design to shelf in weeks, not months. Agile supply chain built for travel timelines.' },
]

const Manufacturing = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

    {/* HERO */}
    <section style={{ paddingTop: 'calc(64px + 56px)', paddingBottom: '72px', background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 55%,#0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
      <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '360px', height: '360px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '6px 18px', marginBottom: '20px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.9)', fontWeight: 700, letterSpacing: '0.1em' }}>
          <Package size={12} /> MANUFACTURING · ODIECLOUD PRODUCTION NETWORK
        </div>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
          Made in Africa,<br /><span style={{ color: '#7dd3fc' }}>Sold to the World</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '32px' }}>
          FYT's manufacturing arm bridges tourism and the production economy — creating authentic African products distributed globally through the ODIECLOUD ecosystem.
        </p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '14px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.18)' }}>
          Become a Production Partner <ArrowRight size={15} />
        </Link>
      </div>
    </section>

    {/* STATS */}
    <div style={{ background: '#0f172a', padding: '24px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: '20px', textAlign: 'center' }}>
        {[{ v: '4', l: 'Product Categories' }, { v: '40+', l: 'Countries via ODIECLOUD' }, { v: '100%', l: 'Africa-Sourced' }, { v: 'B2B', l: 'Custom Orders Available' }].map(s => (
          <div key={s.l}><div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#38bdf8' }}>{s.v}</div><div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px', fontWeight: 600 }}>{s.l}</div></div>
        ))}
      </div>
    </div>

    {/* PRODUCTS */}
    <section style={{ padding: '80px 24px', background: 'white' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>WHAT WE MAKE</div>
          <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>Product Categories</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '20px' }}>
          {PRODUCTS.map(p => {
            const Icon = p.icon
            return (
              <div key={p.title} style={{ background: '#f8fafc', borderRadius: '16px', padding: '24px', border: '1.5px solid #e2e8f0', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} style={{ color: p.color }} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0f172a', marginBottom: '6px' }}>{p.title}</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.6 }}>{p.desc}</div>
                </div>
              </div>
            )
          })}
      {/* INFO CARDS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiSparkles size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Apparel</h2>
            <p className="text-gray-600">Branded travel wear and cultural fashion</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiPalette size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Cultural Goods</h2>
            <p className="text-gray-600">Authentic local crafts and souvenirs</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiBriefcase size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Travel Accessories</h2>
            <p className="text-gray-600">High-quality travel products</p>
          </div>
        </div>
      </div>
    </section>

    {/* PIPELINE */}
    <section style={{ padding: '80px 24px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>HOW IT WORKS</div>
          <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>The Production Pipeline</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '20px' }}>
          {PIPELINE.map(p => {
            const Icon = p.icon
            return (
              <div key={p.title} style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1.5px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <Icon size={20} style={{ color: 'white' }} />
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', marginBottom: '6px' }}>{p.title}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.6 }}>{p.desc}</div>
              </div>
            )
          })}
      {/* SUPPLY CHAIN SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card p-8 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
            <HiTruck size={32} style={{ color: '#000000', marginBottom: '8px' }} />
            <div className="font-bold text-lg mb-1">Supply Chain Integration</div>
            <div className="text-gray-700 text-sm">Seamless integration with our tourism operations ensures quality and sustainability across the supply chain.</div>
          </div>
          <div className="card p-8 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
            <Globe size={32} className="text-sky-700 mb-2" />
            <div className="font-bold text-lg mb-1">Export Pipeline via ODIECLOUD</div>
            <div className="text-gray-700 text-sm">Leverage ODIECLOUD²π to reach global markets and scale your manufacturing operations.</div>
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0c4a6e,#0369a1,#0ea5e9)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '260px', height: '260px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '560px', margin: '0 auto' }}>
        <Package size={40} style={{ color: '#7dd3fc', marginBottom: '18px' }} />
        <h2 style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.02em', marginBottom: '14px' }}>Join Our Production Network</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '32px' }}>
          Whether you're a manufacturer, artisan, or distributor — there's a place for you in the ODIECLOUD production ecosystem.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '12px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.2)' }}>
            Get in Touch <ArrowRight size={15} />
          </Link>
          <Link to="/solutions/partnerships" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 24px', background: 'rgba(255,255,255,0.12)', color: 'white', borderRadius: '12px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', border: '1.5px solid rgba(255,255,255,0.25)' }}>
            View All Partnerships
          </Link>
        </div>
      </div>
    </section>

  </div>
)

export default Manufacturing
