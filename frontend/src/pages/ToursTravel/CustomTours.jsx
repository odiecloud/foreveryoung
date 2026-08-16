import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  HiSparkles, HiMapPin, HiCurrencyDollar, HiArrowRight, HiCheckCircle, HiClock, HiUsers,
  HiUserCircle, HiShieldCheck, HiGlobeAlt, HiChatBubbleLeftRight, HiQuestionMarkCircle, HiChevronDown,
  HiCalendarDays, HiPhone, HiEnvelope, HiCheckBadge,
} from 'react-icons/hi2'
import { useCountries, useCreateContactMessage } from '../../hooks/useApi'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const steps = [
  { icon: HiMapPin,         title: 'Choose Your Destination', desc: 'Select from our curated list of destinations across Africa and beyond.', img: '/images/Mapa%20con%20banderas.jpg' },
  { icon: HiClock,          title: 'Set Your Duration',        desc: 'Pick the perfect trip length — from a quick 3-day escape to a 21-day grand tour.', img: '/images/calendar.jpg' },
  { icon: HiSparkles,       title: 'Select Your Style',        desc: 'Adventure, cultural, luxury, or budget — we tailor to your travel personality.', img: '/images/Adventure%20Tours.jpg' },
  { icon: HiCurrencyDollar, title: 'Define Your Budget',       desc: 'We craft the best possible experience within your budget, no compromises.', img: '/images/Bisate-Lodge-1.jpeg' },
  { icon: HiUsers,          title: 'Choose Group Size',        desc: 'Solo, couple, family, or group — we design for every configuration.', img: '/images/Group%20Travel%20Specialization.jpg' },
  { icon: HiCheckCircle,    title: 'We Build Your Itinerary',  desc: 'Our experts craft a bespoke day-by-day itinerary just for you.', img: '/images/Imagem%20com%20tema%20de%20f%C3%A9rias%20com%20um%20mapa%20mundial%20de%20mala%20de%20avi%C3%A3o%20simbolizando%20o%20planejamento%20de%20viagen.jpg' },
]

const fallbackDestinations = [
  'Rwanda', 'Kenya', 'Ghana', 'Morocco', 'Tanzania', 'South Africa', 'Uganda', 'Nigeria', 'Egypt', 'Canada', 'United States',
]

const whyItems = [
  { icon: HiUserCircle,    title: 'Dedicated Specialist', desc: 'A personal travel expert manages every detail of your journey from start to finish.' },
  { icon: HiGlobeAlt,      title: 'Anywhere You Dream',   desc: 'No fixed routes — we build journeys to any country, region, or continent you choose.' },
  { icon: HiClock,         title: 'Travel On Your Dates', desc: 'You set the departure. No group schedules, no fixed seasons — just your calendar.' },
  { icon: HiCurrencyDollar, title: 'Budget-Matched',      desc: 'Transparent pricing crafted to your range — from smart escapes to once-in-a-lifetime luxury.' },
  { icon: HiShieldCheck,   title: 'Private & Secure',     desc: 'Private guides, vetted partners, and full support before, during, and after your trip.' },
  { icon: HiSparkles,      title: 'Authentic Experiences', desc: 'Local connections and hidden gems you will not find on any standard tour.' },
]

const sampleItineraries = [
  {
    title: 'Classic East Africa Safari',
    desc: 'Big-five game drives, golden savannahs, and a Zanzibar beach finale.',
    img: '/images/Tanzania.jpg',
    meta: 'Kenya & Tanzania · 10 Days / 9 Nights',
    highlights: ['Maasai Mara & Serengeti game drives', 'Ngorongoro Crater', 'Zanzibar beach escape'],
  },
  {
    title: 'West Africa Heritage Trail',
    desc: 'Follow the roots of the diaspora through castles, kingdoms, and vibrant cities.',
    img: '/images/Ghana.jpg',
    meta: 'Ghana & Nigeria · 12 Days / 11 Nights',
    highlights: ['Cape Coast castles', 'Ashanti Kingdom, Kumasi', 'Lagos culture & nightlife'],
  },
  {
    title: 'North Africa & Sahara Escape',
    desc: 'Imperial cities, desert dunes, and ancient wonders under endless skies.',
    img: '/images/Morroco.jpg',
    meta: 'Morocco & Egypt · 14 Days / 13 Nights',
    highlights: ['Marrakech souks & riads', 'Sahara camel trek', 'Cairo & the Pyramids of Giza'],
  },
]

const faqs = [
  { q: 'How does a custom tour work?', a: 'You tell us your preferences — destination, duration, style, budget, and group size — and one of our travel specialists designs a day-by-day itinerary around them. You review, refine, and approve before anything is booked.' },
  { q: 'How far in advance should I plan?', a: 'We recommend 4–8 weeks for most destinations, and 2–3 months for peak seasons, gorilla permits, or multi-country journeys. That said, we have arranged incredible trips in as little as 2 weeks.' },
  { q: 'Can I customize an existing tour?', a: 'Absolutely. Many travelers start from one of our featured tours and adjust the dates, hotels, activities, or add extra destinations. Send us the tour link with your changes and we will quote it.' },
  { q: 'What does a custom tour cost?', a: 'It depends entirely on your choices — destination, season, accommodation level, and group size. We work within your budget and always show transparent pricing before you commit to anything.' },
  { q: 'Can I travel solo, as a couple, or with a group?', a: 'All of them. We design for solo travelers, honeymooners, families, and groups of any size — including private charters for 20+ travelers.' },
  { q: 'What if I need to change my itinerary after booking?', a: 'We stay flexible. Most changes can be accommodated up to 30 days before departure, and our specialists will rework the itinerary at no design fee.' },
]

const selectStyle = {
  width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid rgba(255,255,255,0.2)',
  background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: '0.88rem', fontFamily: FONT, outline: 'none', cursor: 'pointer',
}

const inputStyle = {
  width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid rgba(255,255,255,0.2)',
  background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: '0.88rem', fontFamily: FONT, outline: 'none', boxSizing: 'border-box',
}

const fieldLabelStyle = {
  display: 'block', marginBottom: '6px', fontWeight: 700, fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)',
  textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: FONT,
}

const sectionHeader = (badge, badgeBg, badgeColor, title, subtitle) => (
  <div style={{ textAlign: 'center', marginBottom: '56px' }}>
    <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: badgeBg, color: badgeColor, fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>{badge}</span>
    <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>{title}</h2>
    <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65, fontFamily: FONT }}>{subtitle}</p>
  </div>
)

const CustomTours = () => {
  const countries = useCountries('active')
  const createContactMessage = useCreateContactMessage()

  const destinationList = useMemo(() => {
    if (Array.isArray(countries) && countries.length > 0) {
      const names = countries.map(c => c?.name).filter(Boolean)
      return names.length > 0 ? names : fallbackDestinations
    }
    return fallbackDestinations
  }, [countries])

  const [formData, setFormData] = useState({
    destination: '', duration: '', style: '', budget: '',
    groupSize: '', month: '', name: '', email: '', phone: '', notes: '',
  })
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [openFaq, setOpenFaq] = useState(null)

  const setField = (key) => (e) => setFormData(p => ({ ...p, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      await createContactMessage({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        subject: `Custom Tour Request — ${formData.destination || 'Open Destination'}`,
        message: [
          'Custom tour request from the Itinerary Builder:',
          `• Destination: ${formData.destination || 'Open — specialist to suggest'}`,
          `• Duration: ${formData.duration || 'Not specified'}`,
          `• Travel style: ${formData.style || 'Not specified'}`,
          `• Budget: ${formData.budget || 'Not specified'}`,
          `• Group size: ${formData.groupSize || 'Not specified'}`,
          `• Preferred travel month: ${formData.month || 'Flexible'}`,
          formData.notes ? `• Notes: ${formData.notes}` : '',
        ].filter(Boolean).join('\n'),
      })
      setSubmitted(true)
      setFormData({ destination: '', duration: '', style: '', budget: '', groupSize: '', month: '', name: '', email: '', phone: '', notes: '' })
    } catch (err) {
      console.error('Custom tour request failed:', err)
      setError('Something went wrong sending your request. Please try again or email us directly at info@iforeveryoungtours.com.')
    } finally {
      setSending(false)
    }
  }

  const summaryPills = [
    { label: 'Destination', value: formData.destination || 'Anywhere' },
    { label: 'Duration', value: formData.duration || 'Flexible' },
    { label: 'Style', value: formData.style || 'Open' },
    { label: 'Budget', value: formData.budget || 'Open' },
    { label: 'Group', value: formData.groupSize || 'Any' },
    { label: 'Month', value: formData.month || 'Flexible' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      {/* HERO */}
      <section style={{
        paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
        backgroundImage: 'url(/images/vernon-raineil-cenzon-pbNPrCKA8ls-unsplash.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
            Bespoke Travel
          </span>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Custom Tours</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>
            Design your perfect itinerary — we build a bespoke journey tailored entirely to you.
          </p>
          <a href="#builder" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Start Building <HiArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* STATS BAND */}
      <section style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', padding: '34px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '14px' }}>
          {[
            { n: '195+', l: 'Countries Covered' },
            { n: '7', l: 'Continents' },
            { n: `${destinationList.length}+`, l: 'Destinations' },
            { n: '100%', l: 'Tailor-Made' },
          ].map(s => (
            <div key={s.l} style={{ textAlign: 'center', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '16px', padding: '16px 10px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'white', lineHeight: 1.1 }}>{s.n}</div>
              <div style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.72)', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', marginTop: '4px' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CUSTOM */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {sectionHeader('Why Custom', '#dbeafe', '#1d4ed8', 'The Forever Young Difference', 'One-size tours fit some travelers. Yours should fit you — exactly.')}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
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

      {/* HOW IT WORKS */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {sectionHeader('The Process', '#fef3c7', '#d97706', 'How It Works', 'Six simple steps to your perfect custom journey.')}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '28px' }}>
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <div key={i} style={{ background: 'white', borderRadius: '24px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease', display: 'flex', flexDirection: 'column' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 18px 48px rgba(14,165,233,0.18)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}>
                  {/* Photo header */}
                  <div style={{ height: '170px', position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)' }}>
                    <img src={step.img} alt={step.title} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.06)' }} onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(2,32,54,0.55) 0%,rgba(2,32,54,0.05) 55%)' }} />
                    <div style={{ position: 'absolute', top: '14px', left: '16px', display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.92)', color: '#0369a1', borderRadius: '9999px', padding: '5px 12px', fontSize: '0.66rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      <Icon size={13} /> Step {i + 1}
                    </div>
                  </div>
                  {/* Body */}
                  <div style={{ padding: '22px 24px 24px' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0c1f32', marginBottom: '7px', fontFamily: FONT }}>{step.title}</h3>
                    <p style={{ fontSize: '0.83rem', color: '#587089', lineHeight: 1.62 }}>{step.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SCENIC BAND */}
      <section style={{ position: 'relative', padding: 'clamp(70px,9vw,120px) 24px', backgroundImage: 'url(/images/east%20africa.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom,rgba(12,74,110,0.62) 0%,rgba(12,74,110,0.82) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '720px', margin: '0 auto', textAlign: 'center', color: 'white' }}>
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.3)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '20px' }}>Dream It · We Build It</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4.5vw,3rem)', fontWeight: 900, lineHeight: 1.12, marginBottom: '18px' }}>
            Some Journeys Can't Be Found in a Brochure — They're Made for You
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.86)', lineHeight: 1.7, margin: '0 auto 34px', maxWidth: '560px' }}>
            Tell us where your imagination goes and we will take you there — one perfectly crafted day at a time.
          </p>
          <a href="#builder" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.3)' }}>
            Build Your Dream Trip <HiArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* BUILDER */}
      <section id="builder" style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {sectionHeader('Build Your Tour', '#dbeafe', '#1d4ed8', 'Itinerary Builder', 'Tell us your preferences and we\'ll craft the perfect journey.')}

          {submitted ? (
            <div style={{ background: 'white', borderRadius: '24px', padding: '48px 32px', textAlign: 'center', border: '2px solid rgba(34,197,94,0.25)', boxShadow: '0 10px 40px rgba(34,197,94,0.12)' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '9999px', background: 'linear-gradient(135deg,#bbf7d0,#86efac)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <HiCheckBadge size={32} style={{ color: '#15803d' }} />
              </div>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0c1f32', marginBottom: '10px' }}>Request Received!</h3>
              <p style={{ color: '#587089', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '460px', margin: '0 auto 28px' }}>
                Thank you — a Forever Young travel specialist will review your preferences and get back to you within one business day with a first draft itinerary.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button onClick={() => setSubmitted(false)} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontWeight: 800, fontSize: '0.92rem', border: 'none', cursor: 'pointer', fontFamily: FONT }}>
                  Build Another Tour
                </button>
                <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', borderRadius: '9999px', background: '#f8fafc', border: '1.5px solid #cbd5e1', color: '#0c1f32', fontWeight: 700, fontSize: '0.92rem', textDecoration: 'none' }}>
                  Browse Ready-Made Tours
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', borderRadius: '24px', padding: '40px', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={fieldLabelStyle}>Destination *</label>
                    <select value={formData.destination} onChange={setField('destination')} style={selectStyle} required>
                      <option value="" style={{ color: '#0c1f32', background: 'white' }}>Choose a country...</option>
                      {destinationList.map(c => <option key={c} value={c} style={{ color: '#0c1f32', background: 'white' }}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={fieldLabelStyle}>Trip Duration</label>
                    <select value={formData.duration} onChange={setField('duration')} style={selectStyle}>
                      <option value="" style={{ color: '#0c1f32', background: 'white' }}>Select duration...</option>
                      {['3–5 days', '6–10 days', '10–14 days', '14+ days'].map(o => <option key={o} value={o} style={{ color: '#0c1f32', background: 'white' }}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={fieldLabelStyle}>Travel Style</label>
                    <select value={formData.style} onChange={setField('style')} style={selectStyle}>
                      <option value="" style={{ color: '#0c1f32', background: 'white' }}>Select style...</option>
                      {['Adventure', 'Cultural', 'Luxury', 'Budget', 'Family', 'Honeymoon', 'Wildlife & Safari'].map(o => <option key={o} value={o} style={{ color: '#0c1f32', background: 'white' }}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={fieldLabelStyle}>Budget Range</label>
                    <select value={formData.budget} onChange={setField('budget')} style={selectStyle}>
                      <option value="" style={{ color: '#0c1f32', background: 'white' }}>Select budget...</option>
                      {['$1,000 – $2,500', '$2,500 – $5,000', '$5,000 – $10,000', '$10,000+'].map(o => <option key={o} value={o} style={{ color: '#0c1f32', background: 'white' }}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={fieldLabelStyle}>Group Size</label>
                    <select value={formData.groupSize} onChange={setField('groupSize')} style={selectStyle}>
                      <option value="" style={{ color: '#0c1f32', background: 'white' }}>Select group size...</option>
                      {['Solo traveler', 'Couple', 'Family (2–5)', 'Small group (6–12)', 'Group (13+)'].map(o => <option key={o} value={o} style={{ color: '#0c1f32', background: 'white' }}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={fieldLabelStyle}>Preferred Month</label>
                    <select value={formData.month} onChange={setField('month')} style={selectStyle}>
                      <option value="" style={{ color: '#0c1f32', background: 'white' }}>Flexible</option>
                      {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(o => <option key={o} value={o} style={{ color: '#0c1f32', background: 'white' }}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={fieldLabelStyle}>Full Name *</label>
                    <input type="text" value={formData.name} onChange={setField('name')} placeholder="Jane Doe" style={{ ...inputStyle, color: 'white' }} required />
                  </div>
                  <div>
                    <label style={fieldLabelStyle}>Email Address *</label>
                    <input type="email" value={formData.email} onChange={setField('email')} placeholder="you@example.com" style={{ ...inputStyle, color: 'white' }} required />
                  </div>
                  <div>
                    <label style={fieldLabelStyle}>Phone (optional)</label>
                    <input type="tel" value={formData.phone} onChange={setField('phone')} placeholder="+1 (555) 000-0000" style={{ ...inputStyle, color: 'white' }} />
                  </div>
                  <div>
                    <label style={fieldLabelStyle}>Notes (optional)</label>
                    <input type="text" value={formData.notes} onChange={setField('notes')} placeholder="Special requests, interests, must-sees..." style={{ ...inputStyle, color: 'white' }} />
                  </div>
                </div>
              </div>

              {/* LIVE SUMMARY */}
              <div style={{ background: 'white', borderRadius: '24px', padding: '24px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 10px 40px rgba(14,165,233,0.1)', marginTop: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                  <HiSparkles size={18} style={{ color: '#0ea5e9' }} />
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0c1f32', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Your Journey Preview</span>
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '22px' }}>
                  {summaryPills.map(p => (
                    <span key={p.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '9999px', padding: '6px 14px', fontSize: '0.78rem', color: '#0c1f32' }}>
                      <span style={{ fontWeight: 700, color: '#0369a1' }}>{p.label}:</span> {p.value}
                    </span>
                  ))}
                </div>
                {error && (
                  <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', borderRadius: '12px', padding: '12px 16px', fontSize: '0.85rem', marginBottom: '16px', lineHeight: 1.6 }}>{error}</div>
                )}
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <button type="submit" disabled={sending} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 30px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontWeight: 800, fontSize: '0.95rem', border: 'none', cursor: 'pointer', boxShadow: '0 8px 24px rgba(14,165,233,0.25)', fontFamily: FONT, transition: 'transform .2s ease, box-shadow .2s ease' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 14px 30px rgba(14,165,233,0.35)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(14,165,233,0.25)' }}>
                    {sending ? 'Sending...' : <>Build My Itinerary <HiArrowRight size={15} /></>}
                  </button>
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Free consultation · Response within 1 business day</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* SAMPLE ITINERARIES */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {sectionHeader('Inspiration', '#dbeafe', '#1d4ed8', 'Custom Journey Ideas', 'Not sure where to start? These are just three of thousands of possible combinations.')}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '28px' }}>
            {sampleItineraries.map((trip, i) => (
              <div key={i} style={{ background: 'white', borderRadius: '24px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease', display: 'flex', flexDirection: 'column' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 18px 48px rgba(14,165,233,0.18)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}>
                {/* Photo header */}
                <div style={{ height: '190px', position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)' }}>
                  <img src={trip.img} alt={trip.title} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.06)' }} onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(2,32,54,0.55) 0%,rgba(2,32,54,0.05) 55%)' }} />
                  <div style={{ position: 'absolute', bottom: '14px', left: '16px', right: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <HiMapPin size={14} style={{ color: '#7dd3fc', flexShrink: 0 }} />
                    <span style={{ color: 'white', fontSize: '0.78rem', fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>{trip.meta}</span>
                  </div>
                </div>
                {/* Body */}
                <div style={{ padding: '24px 24px 26px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>{trip.title}</h3>
                  <p style={{ color: '#587089', lineHeight: 1.65, marginBottom: '18px', fontSize: '0.9rem' }}>{trip.desc}</p>
                  <div style={{ marginBottom: '24px' }}>
                    {trip.highlights.map((h, j) => (
                      <div key={j} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                        <HiCheckCircle size={15} style={{ color: '#22c55e', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.85rem', color: '#374151' }}>{h}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 'auto' }}>
                    <a href="#builder" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 22px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontWeight: 800, fontSize: '0.86rem', textDecoration: 'none', boxShadow: '0 4px 16px rgba(14,165,233,0.3)' }}>
                      Start from this idea <HiArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {sectionHeader('Questions', '#fef3c7', '#d97706', 'Common Questions', 'Everything you need to know before building your journey.')}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, idx) => (
              <div key={idx} style={{ background: 'white', borderRadius: '24px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', overflow: 'hidden', transition: 'all 0.25s' }}>
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  style={{ width: '100%', padding: '20px 24px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT, fontWeight: 700, color: '#0c1f32', fontSize: '0.95rem', textAlign: 'left', gap: '12px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <HiQuestionMarkCircle size={20} style={{ color: '#0369a1', flexShrink: 0 }} />
                    {faq.q}
                  </span>
                  <HiChevronDown size={20} style={{ color: '#0ea5e9', transform: openFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s', flexShrink: 0 }} />
                </button>
                {openFaq === idx && (
                  <div style={{ padding: '0 24px 20px 56px', color: '#587089', lineHeight: 1.75, fontSize: '0.9rem' }}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — split banner with image (homepage style) */}
      <section style={{ padding: 'clamp(48px,7vw,88px) 24px', background: '#ffffff' }}>
        <style>{`
          .ct-banner { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; max-width: 1152px; margin: 0 auto; }
          .ct-img { width: 100%; display: block; border-radius: 24px; object-fit: cover; object-position: center center; box-shadow: 0 24px 60px rgba(14,165,233,0.22); }
          @media (max-width: 768px) {
            .ct-banner { grid-template-columns: 1fr !important; gap: 28px !important; }
            .ct-img { max-height: 240px; }
          }
        `}</style>
        <div className="ct-banner">
          <div>
            <p style={{ fontFamily: FONT, fontSize: '0.78rem', fontWeight: 700, color: '#0ea5e9', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>Start Your Journey</p>
            <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.9rem,3vw,2.8rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.08, letterSpacing: '-0.02em', margin: '0 0 16px' }}>
              Prefer to Talk to a Travel Expert?
            </h2>
            <p style={{ fontFamily: FONT, fontSize: '1rem', color: '#475569', lineHeight: 1.75, maxWidth: '520px', margin: '0 0 32px' }}>
              Our specialists will listen to your vision, shape it into a real itinerary, and handle every detail — visas, permits, guides, and hotels — so all you do is pack.
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 24px rgba(14,165,233,0.18)' }}>
                <HiChatBubbleLeftRight size={16} /> Speak to a Specialist
              </Link>
              <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '9999px', background: '#f8fafc', border: '1.5px solid #cbd5e1', color: '#0c1f32', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
                Become a Member
              </Link>
            </div>
          </div>
          <img
            src="/images/pietro-de-grandi-T7K4aEPoGGk-unsplash.jpg"
            alt="Travelers ready for a custom journey"
            className="ct-img"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
    </div>
  )
}

export default CustomTours
