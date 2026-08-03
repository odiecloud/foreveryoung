import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, Lock, Globe, TrendingUp, Star, Users, Zap, ArrowRight, Shield } from 'lucide-react'

const benefits = [
  { icon: Globe, title: 'Access to All Tours', desc: 'Unlock the full catalog of global tours, destinations, and travel experiences.' },
  { icon: Star, title: 'Exclusive Pricing', desc: 'Member-only rates and discounts across all tours and travel packages.' },
  { icon: Zap, title: 'Early Access to New Destinations', desc: 'Be first to know and book when new destinations and departures are announced.' },
  { icon: Shield, title: 'Private Tours', desc: 'Access invitation-only and private group travel experiences.' },
  { icon: TrendingUp, title: 'Investment Insights', desc: 'Receive curated investment intelligence and market opportunity briefings.' },
  { icon: Users, title: 'ODIECLOUD²π Opportunities', desc: 'Full access to the ODIECLOUD²π ecosystem — trade, business, and investment opportunities.' },
]

const gatedItems = [
  { icon: Lock, label: 'Tour Pricing & Booking', desc: 'View full pricing and book tours directly through the member portal.' },
  { icon: Lock, label: 'Exclusive Tours', desc: 'Private, invitation-only, and members-first tour departures.' },
  { icon: Lock, label: 'Investment Opportunities', desc: 'Vetted investment projects and market access through ODIECLOUD²π.' },
]

const Membership = () => {
  return (
    <div>
      {/* HERO */}
      <section style={{
        height: '100vh',
        minHeight: '600px',
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="absolute inset-0">
          <img src="/images/chuttersnap-rPY6tF0TTCE-unsplash.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.85 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.25) 0%, rgba(3,105,161,0.2) 60%, rgba(14,165,233,0.15) 100%)' }} />
        </div>
        <div className="max-w-4xl mx-auto w-full text-center relative z-10" style={{ paddingTop: 'clamp(5rem, 12vw, 9rem)', paddingLeft: '20px', paddingRight: '20px', paddingBottom: '3rem' }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-5" style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}>
            Members Only
          </span>
          <h1 className="font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
            Unlock the Full<br /><span style={{ color: '#7dd3fc' }}>FYT Experience</span>
          </h1>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto font-medium" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.95rem, 2vw, 1.2rem)' }}>
            Membership gates access to pricing, booking, exclusive tours, and investment opportunities. Join the community of bold global explorers.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-full font-bold transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{ background: 'white', color: '#0369a1', boxShadow: '0 4px 20px rgba(0,0,0,0.2)', fontSize: 'clamp(0.875rem, 2vw, 1rem)', padding: 'clamp(10px, 2vw, 14px) clamp(20px, 4vw, 36px)' }}
          >
            Become a Member
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* GATED ACCESS SECTION */}
      <section className="py-20 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 reveal-item">
            <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>What Membership Unlocks</h2>
            <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
              These features are exclusively available to registered members.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 reveal-section">
            {gatedItems.map((item, i) => (
              <div
                key={i}
                className="rounded-3xl p-8 text-center reveal-item"
                style={{
                  background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 100%)',
                  boxShadow: '0 10px 40px rgba(14,165,233,0.2)'
                }}
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.15)' }}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-black text-white mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>{item.label}</h3>
                <p className="text-white/75 font-medium text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* BENEFITS GRID */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Member Benefits</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal-section">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="rounded-3xl p-7 flex gap-5 items-start group hover:-translate-y-1 transition-all reveal-item"
                style={{
                  background: 'white',
                  border: '2px solid rgba(14,165,233,0.12)',
                  boxShadow: '0 4px 20px rgba(14,165,233,0.07)'
                }}
              >
                <div className="p-3 rounded-2xl flex-shrink-0" style={{ background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)' }}>
                  <benefit.icon className="w-6 h-6 text-sky-600" />
                </div>
                <div>
                  <h3 className="text-base font-black text-gray-900 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>{benefit.title}</h3>
                  <p className="text-gray-600 text-sm font-medium leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP CTA BANNER */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-3xl p-12 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(240,249,255,0.95) 100%)',
              border: '2px solid rgba(14,165,233,0.2)',
              boxShadow: '0 20px 60px rgba(14,165,233,0.12)'
            }}
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-3xl" style={{ background: 'linear-gradient(135deg, #0ea5e9, #0369a1)' }}>
                <Users className="w-10 h-10 text-white" />
              </div>
            </div>
            <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              Ready to Join?
            </h2>
            <p className="text-lg text-gray-600 font-medium mb-8 max-w-xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
              Become a member today and unlock full access to tours, pricing, booking, exclusive destinations, and investment opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', boxShadow: '0 4px 20px rgba(14,165,233,0.3)' }}
              >
                Become a Member
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2"
                style={{ borderColor: 'rgba(14,165,233,0.4)', color: '#0369a1' }}
              >
                Already a Member? Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Travel Bold. Stay Forever Young.
          </h2>
          <p className="text-xl text-white mb-12 opacity-90 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Join thousands of explorers discovering the world while unlocking business and investment opportunities.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
              style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}
            >
              Become a Member
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/tours/all"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white"
            >
              Browse All Tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Membership
