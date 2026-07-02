import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const Resources = () => {
  return (
    <div>
      {/* HERO */}
      <div style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '60px', paddingLeft: '24px', paddingRight: '24px', background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 className="text-5xl font-black text-white mb-4" style={{ fontFamily: FONT }}>Travel Resources</h1>
          <p className="text-sky-100 text-lg font-medium max-w-2xl">Practical guides, packing lists, cultural etiquette, destination tips, events, and career opportunities.</p>
        </div>
      </div>

      {/* TRAVEL RESOURCES */}
      <div className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '32px', fontFamily: FONT }}>Travel Guides & Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Packing Guides', desc: 'Expert packing lists for different destinations and seasons', to: '/resources/packing-lists' },
              { title: 'Visa Information', desc: 'Entry requirements and visa guidance for popular destinations', to: '/resources/visa-requirements' },
              { title: 'Health & Safety', desc: 'Stay safe and healthy on your travels with our expert guides', to: '/resources/health-safety' },
              { title: 'Destination Guides', desc: 'Detailed guides to help you explore key destinations', to: '/resources/travel-guides' },
              { title: 'FAQs', desc: 'Answers to the most common travel questions', to: '/resources/faqs' },
              { title: 'Affiliate Toolkit', desc: 'Resources and tools for our affiliate partners', to: '/resources/affiliate-toolkit' },
            ].map((resource, i) => (
              <Link key={i} to={resource.to} style={{ textDecoration: 'none', display: 'block', background: 'white', borderRadius: '24px', padding: '32px', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(14,165,233,0.16)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 40px rgba(14,165,233,0.08)' }}
              >
                <h3 className="text-2xl font-black text-gray-900 mb-3" style={{ fontFamily: FONT }}>{resource.title}</h3>
                <p className="text-gray-600 mb-6 font-medium">{resource.desc}</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0369a1', fontWeight: 700, fontSize: '0.9rem' }}>Learn More <ArrowRight size={14} /></div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* EVENTS */}
      <div className="py-20 px-6" style={{ background: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>Events</h2>
              <p style={{ color: '#587089', fontSize: '1rem' }}>Conferences, expos, festivals, trade shows, and sporting events.</p>
            </div>
            <Link to="/events" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 22px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>
              All Events <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Conferences', desc: 'International business and industry conferences.', to: '/events/conferences', emoji: '🎤' },
              { title: 'Expos & Trade Shows', desc: 'Connect African producers with global markets.', to: '/events/expos', emoji: '🏭' },
              { title: 'Festivals', desc: 'Cultural festivals celebrating Africa\'s heritage.', to: '/events/festivals', emoji: '🎭' },
              { title: 'Trade Shows', desc: 'Sector-specific shows for agriculture, tech, and more.', to: '/events/trade-shows', emoji: '🤝' },
              { title: 'Cultural Events', desc: 'Art exhibitions and heritage celebrations.', to: '/events/cultural-events', emoji: '🎨' },
              { title: 'Sporting Events', desc: 'Marathons, football, and athletic competitions.', to: '/events/sporting-events', emoji: '🏆' },
            ].map((ev, i) => (
              <Link key={i} to={ev.to} style={{ textDecoration: 'none', display: 'block', background: 'linear-gradient(135deg, rgba(14,165,233,0.06), rgba(3,105,161,0.04))', borderRadius: '16px', padding: '24px', border: '2px solid rgba(14,165,233,0.12)', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = '#0ea5e9' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(14,165,233,0.12)' }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{ev.emoji}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>{ev.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.6, marginBottom: '12px' }}>{ev.desc}</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#0369a1', fontWeight: 700, fontSize: '0.82rem' }}>Explore <ArrowRight size={12} /></div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* CAREERS */}
      <div className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>Careers & Opportunities</h2>
              <p style={{ color: '#587089', fontSize: '1rem' }}>Employment, internships, apprenticeships, and entrepreneurship pathways.</p>
            </div>
            <Link to="/careers" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 22px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>
              All Careers <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Employment', desc: 'Full-time and part-time positions across all departments.', to: '/careers/employment', emoji: '💼' },
              { title: 'Internships', desc: 'Our 10,000 interns vision — structured programs for graduates.', to: '/careers/internships', emoji: '🎓' },
              { title: 'Apprenticeships', desc: 'Earn while you learn in tourism, technology, and business.', to: '/careers/apprenticeships', emoji: '🔧' },
              { title: 'Entrepreneurship', desc: 'Build your business within the ODIECLOUD ecosystem.', to: '/careers/entrepreneurship', emoji: '🚀' },
              { title: 'Developer Network', desc: 'Join our global developer community building African tech.', to: '/careers/developer-network', emoji: '💻' },
              { title: 'Channel Partners', desc: 'Become an AAL Channel Partner and build a thriving business.', to: '/solutions/business-opportunities', emoji: '🤝' },
            ].map((career, i) => (
              <Link key={i} to={career.to} style={{ textDecoration: 'none', display: 'block', background: 'white', borderRadius: '16px', padding: '24px', border: '2px solid rgba(14,165,233,0.12)', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = '#0ea5e9' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(14,165,233,0.12)' }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{career.emoji}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>{career.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.6, marginBottom: '12px' }}>{career.desc}</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#0369a1', fontWeight: 700, fontSize: '0.82rem' }}>Learn More <ArrowRight size={12} /></div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Resources
