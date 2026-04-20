import React from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, Users, TrendingUp, Target, Globe, Lightbulb, ArrowRight, CheckCircle } from 'lucide-react'

const solutions = [
  {
    id: 1,
    title: 'Group Travel & Tours',
    desc: 'Structured, curated travel experiences for individuals and groups.',
    icon: Users,
    details: 'From corporate team-building to educational expeditions, we design and execute seamless group travel experiences with professional coordination.',
    features: ['Custom itineraries', 'Group discounts', 'Professional guides', 'Logistics management'],
    color: 'from-sky-400 to-sky-600',
    img: 'Group Travel Specialization.jpg'
  },
  {
    id: 2,
    title: 'Corporate Travel',
    desc: 'Business travel, retreats, executive programs, and delegation coordination.',
    icon: Briefcase,
    details: 'Streamline your business travel with our corporate solutions including executive retreats, delegation coordination, and business conferences.',
    features: ['Executive retreats', 'Business conferences', 'Team building', 'VIP logistics'],
    color: 'from-cyan-400 to-cyan-600',
    img: 'Conferences & Expos.jpg'
  },
  {
    id: 3,
    title: 'Investment & Exploration Travel',
    desc: 'Travel designed to explore investment opportunities.',
    icon: TrendingUp,
    details: 'Discover emerging markets and investment opportunities through curated exploration journeys that combine travel with business insights.',
    features: ['Market research tours', 'Investment site visits', 'Business networking', 'Opportunity analysis'],
    color: 'from-blue-400 to-blue-600',
    img: 'Integrated Travel + Business.jpg'
  },
  {
    id: 4,
    title: 'Trade Missions',
    desc: 'Organized travel for trade, partnerships, and cross-border collaboration.',
    icon: Globe,
    details: 'Connect with international partners through organized trade missions that foster partnerships and business collaboration.',
    features: ['Trade shows', 'Partner meetings', 'Market access', 'B2B networking'],
    color: 'from-sky-400 to-blue-600',
    img: 'Access to Trade Networks.jpg'
  },
  {
    id: 5,
    title: 'Cultural & Educational Programs',
    desc: 'Learning-based travel experiences and exchange programs.',
    icon: Lightbulb,
    details: 'Enrich knowledge and cultural understanding through educational travel programs and cultural exchange experiences.',
    features: ['Educational tours', 'Cultural exchanges', 'School programs', 'University partnerships'],
    color: 'from-cyan-400 to-sky-600',
    img: 'Cultural Exchanges.jpg'
  },
  {
    id: 6,
    title: 'Custom Curated Tours',
    desc: 'Fully personalized travel design for individuals and organizations.',
    icon: Target,
    details: 'Every journey is unique. We create bespoke travel experiences tailored to your specific goals and preferences.',
    features: ['Custom planning', 'Exclusive access', 'VIP treatment', 'Personalized guides'],
    color: 'from-blue-400 to-sky-600',
    img: 'Premium Travel Planning.jpg'
  }
]

const Solutions = () => {
  return (
    <div>
      {/* HERO */}
      <section style={{
        height: '100vh',
        minHeight: '700px',
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        marginTop: '-64px',
        paddingTop: '64px'
      }}>
        <div className="absolute inset-0">
          <img src="/images/global-residence-index-9l0N1zyo_sA-unsplash.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.85 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.25) 0%, rgba(3,105,161,0.2) 60%, rgba(14,165,233,0.15) 100%)' }} />
        </div>
        <div className="max-w-6xl mx-auto text-center relative z-10" style={{ paddingTop: 'clamp(5rem, 12vw, 9rem)', paddingLeft: '20px', paddingRight: '20px', paddingBottom: '3rem' }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-5" style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}>
            What We Offer
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            A Multi-Dimensional<br /><span style={{ color: '#7dd3fc' }}>Global Travel Platform</span>
          </h1>
          <p className="text-xl text-white/80 mb-10 max-w-3xl mx-auto font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
            Position FYT as more than a travel company — we deliver structured solutions that combine travel with business, trade, investment, and cultural exchange.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{ background: 'white', color: '#0369a1', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}
          >
            Explore Solutions
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* SOLUTIONS GRID */}
      <section className="py-20 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '16px' }}>Our Solutions</h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, maxWidth: '512px', margin: '0 auto', lineHeight: 1.6 }}>
              Six core pillars that define how we serve travelers, businesses, and organizations worldwide.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-section">
            {solutions.map((solution) => (
              <div
                key={solution.id}
                className="rounded-3xl border overflow-hidden group transition-all hover:shadow-2xl hover:-translate-y-3 flex flex-col reveal-item"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(240, 249, 255, 0.95) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={`/images/${solution.img}`}
                    alt={solution.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className={`absolute bottom-4 left-4 bg-gradient-to-br ${solution.color} p-2.5 rounded-xl`}>
                    <solution.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '4px' }}>
                    {solution.title}
                  </h3>
                  <p style={{ color: '#0284c7', fontWeight: 600, fontSize: '0.875rem', marginBottom: '12px', fontFamily: 'Inter, sans-serif' }}>
                    {solution.desc}
                  </p>
                  <p style={{ fontSize: '0.98rem', color: '#587089', fontFamily: 'Inter, sans-serif', marginBottom: '20px', flex: 1, lineHeight: 1.6 }}>
                    {solution.details}
                  </p>
                  <div className="space-y-2 border-t border-gray-100 pt-4">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm font-medium" style={{ color: '#587089' }}>
                        <CheckCircle className="w-4 h-4 text-sky-500 flex-shrink-0" />
                        <span style={{ fontSize: '0.98rem' }}>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Ready to Transform Your Travel?
          </h2>
          <p className="text-xl text-white mb-12 opacity-90 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Let us design a custom solution that meets your unique needs and objectives.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
              style={{ boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)' }}
            >
              Get in Touch
            </Link>
            <Link
              to="/become-a-partner"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Solutions
