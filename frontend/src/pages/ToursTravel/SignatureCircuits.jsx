import React from 'react'
import { Link } from 'react-router-dom'
import { HiStar, HiArrowRight, HiCheckCircle, HiMapPin, HiClock, HiUsers } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const circuits = [
  {
    title: 'Rwanda in 7 Days',
    desc: 'Experience the volcanoes, wildlife, and culture of Rwanda on this signature circuit.',
    duration: '7 Days / 6 Nights', groupSize: 'Max 12', destination: 'Rwanda',
    highlights: ['Volcanoes National Park gorilla trek', 'Nyungwe Forest chimpanzee trek', 'Lake Kivu experience', 'Kigali Genocide Memorial'],
  },
  {
    title: 'East Africa Grand Tour',
    desc: 'Multi-country experience across Kenya and Tanzania — the ultimate East Africa journey.',
    duration: '14 Days / 13 Nights', groupSize: 'Max 16', destination: 'Kenya & Tanzania',
    highlights: ['Maasai Mara Great Migration safari', 'Mount Kilimanjaro views', 'Zanzibar beach escape', 'Cultural immersion experiences'],
  },
  {
    title: 'Morocco Imperial Cities',
    desc: 'From Casablanca to the Sahara — explore Morocco\'s four imperial cities and golden dunes.',
    duration: '10 Days / 9 Nights', groupSize: 'Max 16', destination: 'Morocco',
    highlights: ['Fes ancient medina', 'Sahara desert camel trek', 'Marrakech souks', 'Atlas Mountains crossing'],
  },
  {
    title: 'West Africa Heritage Trail',
    desc: 'Discover the roots of the African diaspora across Ghana and Nigeria\'s cultural heartlands.',
    duration: '12 Days / 11 Nights', groupSize: 'Max 14', destination: 'Ghana & Nigeria',
    highlights: ['Cape Coast slave castles', 'Ashanti Kingdom Kumasi', 'Lagos Afrobeats scene', 'Calabar cultural festival'],
  },
]

const whyItems = [
  { icon: HiStar, title: 'Curated Itineraries', desc: 'Every circuit is meticulously designed by destination experts for maximum impact.' },
  { icon: HiMapPin, title: 'Exclusive Access', desc: 'Private experiences and venues not available on standard tours.' },
  { icon: HiUsers, title: 'Small Groups', desc: 'Intimate group sizes ensure personalized attention and authentic connections.' },
  { icon: HiClock, title: 'Perfectly Paced', desc: 'Balanced itineraries with time to explore, rest, and absorb each destination.' },
]

const SignatureCircuits = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
    {/* HERO */}
    <section style={{
      paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
      backgroundImage: 'url(/images/Signature%20Circuits.jpg)',
      backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
          Premium Experiences
        </span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Signature Circuits</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>
          Premium flagship tours designed for the discerning traveler seeking authentic luxury experiences.
        </p>
        <a href="#circuits" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          View Circuits <HiArrowRight size={16} />
        </a>
      </div>
    </section>

    {/* WHY */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Why Signature</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>The Signature Difference</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Every detail crafted for those who demand the extraordinary.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '20px' }}>
          {whyItems.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={i} style={{ background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', display: 'flex', gap: '16px', alignItems: 'flex-start', transition: 'all 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '13px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} style={{ color: '#0369a1' }} />
                </div>
                <div>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{item.title}</h3>
                  <p style={{ fontSize: '0.83rem', color: '#587089', lineHeight: 1.62 }}>{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>

    {/* CIRCUITS */}
    <section id="circuits" style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Our Circuits</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Featured Signature Circuits</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Handcrafted journeys across Africa's most extraordinary destinations.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(480px,1fr))', gap: '28px' }}>
          {circuits.map((circuit, i) => (
            <div key={i} style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', borderRadius: '24px', padding: '36px', boxShadow: '0 10px 40px rgba(14,165,233,0.2)', transition: 'all 0.25s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(14,165,233,0.3)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 40px rgba(14,165,233,0.2)' }}>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '9999px', color: 'rgba(255,255,255,0.9)', fontSize: '0.75rem', fontWeight: 700 }}>
                  <HiClock size={12} /> {circuit.duration}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '9999px', color: 'rgba(255,255,255,0.9)', fontSize: '0.75rem', fontWeight: 700 }}>
                  <HiUsers size={12} /> {circuit.groupSize}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '9999px', color: 'rgba(255,255,255,0.9)', fontSize: '0.75rem', fontWeight: 700 }}>
                  <HiMapPin size={12} /> {circuit.destination}
                </span>
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: 'white', marginBottom: '10px', fontFamily: FONT }}>{circuit.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.65, marginBottom: '20px', fontSize: '0.9rem' }}>{circuit.desc}</p>
              <div style={{ marginBottom: '24px' }}>
                {circuit.highlights.map((h, j) => (
                  <div key={j} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                    <HiCheckCircle size={15} style={{ color: '#7dd3fc', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.88)', fontFamily: FONT }}>{h}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 24px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.88rem', textDecoration: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
                Book This Circuit <HiArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready for Your Signature Experience?</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>
          Book your premium circuit today and immerse yourself in unforgettable travel.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Get Expert Advice <HiArrowRight size={15} />
          </Link>
          <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Become a Member
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default SignatureCircuits
