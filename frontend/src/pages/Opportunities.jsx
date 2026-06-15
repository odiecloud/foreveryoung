import React from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, TrendingUp, Factory, Building2, ArrowRight, CheckCircle } from 'lucide-react'

const Opportunities = () => {
  const opportunities = [
    {
      id: 1,
      icon: Briefcase,
      title: 'Trade Opportunities',
      desc: 'Connect with suppliers, distributors, and markets',
      details: [
        'Meet vetted suppliers and manufacturers',
        'Explore market entry strategies',
        'Build distribution partnerships',
        'Participate in trade missions'
      ],
      color: 'from-sky-400 to-sky-600'
    },
    {
      id: 2,
      icon: TrendingUp,
      title: 'Investment Opportunities',
      desc: 'Explore projects across Africa and the Caribbean',
      details: [
        'Access vetted investment projects',
        'Meet local partners and developers',
        'Understand emerging market dynamics',
        'Build your portfolio with global opportunities'
      ],
      color: 'from-cyan-400 to-cyan-600'
    },
    {
      id: 3,
      icon: Factory,
      title: 'Manufacturing Opportunities',
      desc: 'Identify production and industrial partnerships',
      details: [
        'Visit production facilities',
        'Meet manufacturing partners',
        'Explore outsourcing possibilities',
        'Understand supply chain solutions'
      ],
      color: 'from-blue-400 to-blue-600'
    },
    {
      id: 4,
      icon: Building2,
      title: 'Business Expansion',
      desc: 'Enter new markets through ecosystem networks',
      details: [
        'Access new market opportunities',
        'Build strategic partnerships',
        'Expand your business footprint',
        'Connect with ecosystem members'
      ],
      color: 'from-sky-400 to-blue-600'
    }
  ]

  const benefits = [
    'Verified connections and introductions',
    'Market intelligence and insights',
    'Professional relationship building',
    'Structured programs with clear outcomes'
  ]

  return (
    <div>
      {/* HERO SECTION */}
      <section style={{
        paddingTop: 'calc(7rem + 48px)',
        paddingBottom: '80px',
        paddingLeft: '20px',
        paddingRight: '20px',
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh'
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
          <img src="/images/luca-bravo-O453M2Liufs-unsplash.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.4) 0%, rgba(3,105,161,0.3) 60%, rgba(14,165,233,0.2) 100%)' }} />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Travel with <span style={{ color: '#7dd3fc' }}>Purpose & Profit</span>
          </h1>
          <p className="text-xl text-white/85 mb-8 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Explore trade opportunities, investment ventures, and business partnerships while experiencing the world's most vibrant destinations.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            Request Access to Opportunities
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* OPPORTUNITIES GRID */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Discover Economic Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {opportunities.map((opp) => (
              <div
                key={opp.id}
                className="rounded-3xl border p-8 transition-all hover:shadow-xl hover:-translate-y-3 group"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className={`bg-gradient-to-br ${opp.color} p-4 rounded-xl mb-6 w-fit group-hover:scale-110 transition-transform`}>
                  <opp.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {opp.title}
                </h3>
                <p className="text-gray-700 font-medium mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {opp.desc}
                </p>
                <div className="space-y-3">
                  {opp.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-medium">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            What You'll Experience
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="rounded-3xl p-8 text-center transition-all hover:shadow-xl hover:-translate-y-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <CheckCircle className="w-12 h-12 text-sky-600 mx-auto mb-4" />
                <p className="text-xl font-black text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Apply', desc: 'Share your interests and background' },
              { step: 2, title: 'Verify', desc: 'We verify your profile and credentials' },
              { step: 3, title: 'Connect', desc: 'Join curated opportunities for your industry' },
              { step: 4, title: 'Explore', desc: 'Travel, meet, and build lasting connections' }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-black text-xl"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)'
                  }}
                >
                  {item.step}
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {item.title}
                </h3>
                <p className="text-gray-700 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6" style={{
        background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)'
      }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Ready to Unlock Global Opportunities?
          </h2>
          <p className="text-xl text-white mb-12 opacity-95 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Join a global network of travelers, entrepreneurs, and business leaders exploring unprecedented opportunities.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
            style={{
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
            }}
          >
            Request Access Now
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-xs text-sky-100 mt-8 font-medium">
            Disclaimer: This page is informational. Introductions and access are subject to verification and compliance with our policies.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Opportunities