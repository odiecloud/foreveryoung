import React from 'react'
import { HiUsers, HiChartBar, HiCrown, HiInformationCircle, HiCurrencyDollar, HiRocketLaunch, HiOfficeBuilding } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const TIERS = [
  {
    name: 'Advisor',
    tag: 'ENTRY LEVEL',
    icon: Star,
    color: '#0ea5e9',
    bg: '#e0f2fe',
    grad: 'linear-gradient(135deg,#0ea5e9,#0369a1)',
    commission: '10%',
    monthly: '$500–$2,000',
    perks: [
      'Tour booking commissions (10% per sale)',
      'Access to FYT affiliate dashboard',
      'Marketing materials & toolkits',
      'Personal referral link',
      'Email & chat support',
      'Onboarding training session',
    ],
    requirement: 'No minimum sales required to join',
  },
  {
    name: 'MCA',
    tag: 'GROWTH TIER',
    icon: TrendingUp,
    color: '#8b5cf6',
    bg: '#ede9fe',
    grad: 'linear-gradient(135deg,#8b5cf6,#6d28d9)',
    commission: '10% + 5% override',
    monthly: '$2,000–$8,000',
    highlight: true,
    perks: [
      'Everything in Advisor',
      '5% override on your Advisor network',
      'Priority booking queue',
      'Quarterly performance bonuses',
      'Dedicated account manager',
      'Co-branded marketing assets',
    ],
    requirement: 'Achieve 5+ bookings in first 60 days',
  },
  {
    name: 'Executive',
    tag: 'ELITE TIER',
    icon: Crown,
    color: '#d97706',
    bg: '#fef3c7',
    grad: 'linear-gradient(135deg,#f59e0b,#d97706)',
    commission: '10% + 5% + 3% leadership',
    monthly: '$8,000+',
    perks: [
      'Everything in MCA',
      '3% leadership override on MCA team',
      'Profit-sharing from ODIECLOUD ventures',
      'Seat at quarterly strategy sessions',
      'VIP tour familiarisation trips',
      'Custom partnership agreements',
    ],
    requirement: 'Lead a team of 10+ active MCAs',
  },
]

const STEPS = [
  { n: '01', title: 'Create Your Account', desc: 'Register for free on the platform — takes under 2 minutes.' },
  { n: '02', title: 'Complete Onboarding', desc: 'Watch the training series and receive your partner toolkit.' },
  { n: '03', title: 'Share & Sell Tours', desc: 'Use your personalised referral link to promote FYT tours.' },
  { n: '04', title: 'Earn Commissions', desc: 'Get paid monthly on every confirmed booking you generate.' },
  { n: '05', title: 'Build Your Team', desc: 'Recruit Advisors under you and earn override commissions.' },
  { n: '06', title: 'Unlock Elite Status', desc: 'Hit targets, advance tiers, and access premium benefits.' },
]

const FAQS = [
  { q: 'Is there a fee to join the AAL program?', a: 'No. Registration as an Advisor is completely free. There are no upfront costs or monthly fees.' },
  { q: 'When and how do I get paid?', a: 'Commissions are paid monthly via bank transfer or mobile money. The cutoff is the last day of each month and payment is issued within 5 business days.' },
  { q: 'Can I do this part-time alongside my current job?', a: 'Absolutely. Many of our top Advisors started part-time. The platform is fully remote and flexible — sell tours from anywhere, anytime.' },
  { q: 'What countries can I operate from?', a: 'AAL is open worldwide. We currently have active partners in over 12 countries across Africa, Europe, and the diaspora.' },
  { q: 'How do I track my sales and commissions?', a: 'Your affiliate dashboard shows real-time booking data, commission earnings, referral link performance, and team activity.' },
]

const BusinessOpportunities = () => {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: FONT }}>

      {/* ── HERO ── */}
      <section style={{ paddingTop: 'calc(64px + 56px)', paddingBottom: '72px', background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 55%,#0ea5e9 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(14,165,233,0.08)' }} />
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '6px 18px', marginBottom: '24px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.9)', fontWeight: 700, letterSpacing: '0.1em' }}>
            <Zap size={12} /> AN AFFILIATE LIFE (AAL) · CHANNEL PARTNER PROGRAM
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem,5vw,3.5rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '20px' }}>
            Turn Your Network Into<br /><span style={{ color: '#7dd3fc' }}>A Thriving Business</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '36px', maxWidth: '600px', margin: '0 auto 36px' }}>
            Partner with Forever Young Tours and earn commissions promoting Africa's most curated travel experiences. No experience required — just passion and ambition.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', background: 'white', color: '#0369a1', borderRadius: '14px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.18)', transition: 'all 0.18s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Start Today — It's Free <ArrowRight size={16} />
            </Link>
            <a href="#tiers" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', background: 'rgba(255,255,255,0.12)', color: 'white', borderRadius: '14px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', border: '1.5px solid rgba(255,255,255,0.25)' }}>
              View Commission Tiers
            </a>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <div style={{ background: '#0f172a', padding: '28px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '24px', textAlign: 'center' }}>
          {[
            { value: '10%',    label: 'Base Tour Commission' },
            { value: '12+',    label: 'Countries with Active Partners' },
            { value: '$2,850', label: 'Avg. Tour Value' },
            { value: 'Free',   label: 'To Join & Get Started' },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#38bdf8', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginTop: '6px', fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── WHAT IS AAL ── */}
      <section style={{ padding: '80px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>ABOUT THE PROGRAM</div>
            <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: '#0f172a', lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: '20px' }}>
              What is An Affiliate Life (AAL)?
            </h2>
            <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '20px' }}>
              AAL is Forever Young Tours' official channel partner program. As a partner, you promote and sell our curated Africa tours to your network — and earn a commission on every successful booking.
            </p>
            <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '28px' }}>
              As you grow your network and bring in more Advisors beneath you, you unlock higher tiers — MCA and Executive — where you earn override commissions on your entire team's sales.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                'Work from anywhere — fully remote & flexible',
                'No sales experience required to start',
                'Real-time dashboard to track earnings',
                'Marketing materials provided at every tier',
              ].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle size={16} style={{ color: '#10b981', flexShrink: 0 }} />
                  <span style={{ color: '#374151', fontSize: '0.88rem', fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[
              { icon: Globe,    color: '#0ea5e9', bg: '#e0f2fe', title: 'Global Reach',     desc: 'Sell tours worldwide from any device' },
              { icon: DollarSign, color: '#10b981', bg: '#dcfce7', title: 'Monthly Payouts', desc: 'Earn consistently every month' },
              { icon: Users,    color: '#8b5cf6', bg: '#ede9fe', title: 'Team Bonuses',     desc: 'Override commissions on your network' },
              { icon: Shield,   color: '#d97706', bg: '#fef3c7', title: 'Backed by FYT',    desc: 'Trusted brand with 10+ years experience' },
            ].map(c => {
              const Icon = c.icon
              return (
                <div key={c.title} style={{ background: 'white', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                    <Icon size={18} style={{ color: c.color }} />
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', marginBottom: '4px' }}>{c.title}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{c.desc}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── COMMISSION TIERS ── */}
      <section id="tiers" style={{ padding: '80px 24px', background: 'white' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>INCOME PATHWAYS</div>
            <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: '12px' }}>Commission Tiers</h2>
            <p style={{ color: '#64748b', fontSize: '0.95rem', maxWidth: '520px', margin: '0 auto' }}>Start as an Advisor and grow into leadership — your earnings scale with your network.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '24px' }}>
            {TIERS.map(tier => {
              const Icon = tier.icon
              return (
                <div key={tier.name} style={{ borderRadius: '20px', overflow: 'hidden', border: tier.highlight ? `2px solid ${tier.color}` : '1.5px solid #e2e8f0', boxShadow: tier.highlight ? `0 20px 60px ${tier.color}20` : '0 2px 12px rgba(0,0,0,0.05)', position: 'relative' }}>
                  {tier.highlight && (
                    <div style={{ background: tier.grad, color: 'white', textAlign: 'center', padding: '8px', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em' }}>MOST POPULAR</div>
                  )}
                  <div style={{ background: tier.highlight ? '#fafbff' : 'white', padding: '28px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: tier.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 16px ${tier.color}40` }}>
                        <Icon size={22} style={{ color: 'white' }} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.65rem', fontWeight: 700, color: tier.color, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{tier.tag}</div>
                        <div style={{ fontWeight: 900, fontSize: '1.2rem', color: '#0f172a' }}>{tier.name}</div>
                      </div>
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Commission Rate</div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 900, color: tier.color }}>{tier.commission}</div>
                    </div>
                    <div style={{ background: tier.bg, borderRadius: '10px', padding: '12px 16px', marginBottom: '20px' }}>
                      <div style={{ fontSize: '0.7rem', color: tier.color, fontWeight: 700, marginBottom: '2px' }}>ESTIMATED MONTHLY EARNINGS</div>
                      <div style={{ fontWeight: 900, fontSize: '1.1rem', color: '#0f172a' }}>{tier.monthly}</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                      {tier.perks.map(p => (
                        <div key={p} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                          <CheckCircle size={14} style={{ color: tier.color, flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ fontSize: '0.83rem', color: '#374151' }}>{p}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '16px', marginBottom: '20px' }}>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>REQUIREMENT</div>
                      <div style={{ fontSize: '0.83rem', color: '#475569', marginTop: '4px' }}>{tier.requirement}</div>
                    </div>
                    <Link to="/register" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '12px', background: tier.grad, color: 'white', borderRadius: '12px', fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none' }}>
                      Join as {tier.name} <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              )
            })}
      {/* INFO CARDS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiInformationCircle size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>About AAL (An Affiliate Life)</h2>
            <p className="text-gray-600">An Affiliate Life is our comprehensive partner program designed to empower entrepreneurs and travel enthusiasts to build sustainable income.</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiCurrencyDollar size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Commission Model</h2>
            <p className="text-gray-600">Earn competitive commissions on bookings, referrals, and membership sales. Scale your income as your network grows.</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiRocketLaunch size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Growth Pathways</h2>
            <p className="text-gray-600">Multiple ways to grow your income and impact as you progress through the program.</p>
          </div>
        </div>
      </section>

      {/* INCOME PATHWAYS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-10" style={{ fontFamily: FONT }}>Income Pathways</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-6 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
              <HiChartBar size={32} style={{ color: '#000000', marginBottom: '8px' }} />
              <div className="font-bold text-lg mb-1">Advisor</div>
              <div className="text-gray-700 text-sm">Entry-level partner earning base commissions</div>
            </div>
            <div className="card p-6 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
              <HiUsers size={32} style={{ color: '#000000', marginBottom: '8px' }} />
              <div className="font-bold text-lg mb-1">Senior</div>
              <div className="text-gray-700 text-sm">Mid-tier with higher commissions and team bonuses</div>
            </div>
            <div className="card p-6 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
              <HiCrown size={32} style={{ color: '#000000', marginBottom: '8px' }} />
              <div className="font-bold text-lg mb-1">Executive</div>
              <div className="text-gray-700 text-sm">Top-tier with premium benefits and strategic partnerships</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQS ── */}
      <section style={{ padding: '80px 24px', background: 'white' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>GOT QUESTIONS?</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ border: '1.5px solid #e2e8f0', borderRadius: '14px', overflow: 'hidden' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px', background: openFaq === i ? '#f0f9ff' : 'white', border: 'none', cursor: 'pointer', fontFamily: FONT, textAlign: 'left' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>{faq.q}</span>
                  {openFaq === i ? <ChevronUp size={18} style={{ color: '#0369a1', flexShrink: 0 }} /> : <ChevronDown size={18} style={{ color: '#94a3b8', flexShrink: 0 }} />}
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 20px 18px', color: '#475569', fontSize: '0.875rem', lineHeight: 1.7 }}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0c4a6e,#0369a1,#0ea5e9)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '280px', height: '280px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '620px', margin: '0 auto' }}>
          <Award size={40} style={{ color: '#7dd3fc', marginBottom: '20px' }} />
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '16px' }}>
            Ready to Build Your Business?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '36px' }}>
            Join hundreds of AAL partners already earning commissions. Registration is free and takes less than 2 minutes.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', background: 'white', color: '#0369a1', borderRadius: '14px', fontWeight: 800, fontSize: '1rem', textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.2)' }}>
              Start Today — Free <ArrowRight size={16} />
            </Link>
            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', background: 'rgba(255,255,255,0.12)', color: 'white', borderRadius: '14px', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', border: '1.5px solid rgba(255,255,255,0.25)' }}>
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}

export default BusinessOpportunities
