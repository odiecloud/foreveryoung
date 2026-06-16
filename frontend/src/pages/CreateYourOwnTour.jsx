import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Calendar, Users, DollarSign, Compass, CheckCircle, ArrowRight, Send, Wand2, Clock, Star, AlertCircle } from 'lucide-react'
import { useCreateContactMessage } from '../hooks/useConvex'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const STEPS = [
  { n: '01', icon: Send,      title: 'Submit Your Brief',    desc: 'Fill in your preferences — destination, dates, group size, travel style, and budget.' },
  { n: '02', icon: Wand2,     title: 'We Design Your Tour',  desc: 'Our travel specialists craft a personalised itinerary within 48 hours.' },
  { n: '03', icon: CheckCircle, title: 'Review & Refine',    desc: "We walk you through the proposal and adjust anything you'd like to change." },
  { n: '04', icon: Compass,   title: 'Confirm & Travel',     desc: 'Lock in your dates, complete payment, and get ready for the experience of a lifetime.' },
]

const STYLES = ['Adventure & Trekking', 'Cultural Immersion', 'Luxury & Comfort', 'Wildlife Safari', 'Beach & Relaxation', 'Family-Friendly', 'Honeymoon', 'Group Travel']

const CreateYourOwnTour = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', destination: '', dates: '', groupSize: '', style: '', budget: '', notes: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const createContactMessage = useCreateContactMessage()

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    try {
      const message = `
Tour Request Details:
- Destination: ${form.destination}
- Dates: ${form.dates || 'Not specified'}
- Group Size: ${form.groupSize || 'Not specified'}
- Travel Style: ${form.style || 'Not specified'}
- Budget: ${form.budget || 'Not specified'}
- Phone: ${form.phone || 'Not provided'}

Additional Notes:
${form.notes || 'None'}
`
      
      await createContactMessage({
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: 'Custom Tour Request',
        message: message
      })
      
      setSubmitted(true)
      setForm({ name: '', email: '', phone: '', destination: '', dates: '', groupSize: '', style: '', budget: '', notes: '' })
    } catch (err) {
      setError('Failed to submit your tour request. Please try again.')
      console.error('Error submitting tour request:', err)
    } finally {
      setLoading(false)
    }
  }

  const inp = { width: '100%', padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontSize: '0.875rem', fontFamily: FONT, outline: 'none', boxSizing: 'border-box', background: 'white', color: '#0f172a' }
  const label = { display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

      {/* HERO */}
      <section style={{ paddingTop: 'calc(64px + 56px)', paddingBottom: '72px', background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 55%,#0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'url(/images/Global Curated Experiences.jpg) center/cover', opacity: 0.12 }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '6px 18px', marginBottom: '20px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.9)', fontWeight: 700, letterSpacing: '0.1em' }}>
            <Wand2 size={12} /> CUSTOM TOUR PLANNING
          </div>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            Create Your Own<br /><span style={{ color: '#7dd3fc' }}>Perfect Journey</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.7 }}>
            Tell us your dream — we'll build the itinerary. 100% tailored to your dates, style, and budget.
          </p>
        </div>
      </section>

      {/* STATS */}
      <div style={{ background: '#0f172a', padding: '24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: '20px', textAlign: 'center' }}>
          {[{ v: '48hrs', l: 'Itinerary Delivered' }, { v: '100%', l: 'Tailored to You' }, { v: '15+', l: 'Destinations' }, { v: 'Free', l: 'Consultation' }].map(s => (
            <div key={s.l}><div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#38bdf8' }}>{s.v}</div><div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px', fontWeight: 600 }}>{s.l}</div></div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section style={{ padding: '72px 24px', background: 'white' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '10px', textTransform: 'uppercase' }}>THE PROCESS</div>
            <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>How It Works</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '20px' }}>
            {STEPS.map(s => {
              const Icon = s.icon
              return (
                <div key={s.n} style={{ background: '#f8fafc', borderRadius: '16px', padding: '24px', border: '1.5px solid #e2e8f0', textAlign: 'center' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                    <Icon size={20} style={{ color: 'white' }} />
                  </div>
                  <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.1em', marginBottom: '6px' }}>STEP {s.n}</div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', marginBottom: '6px' }}>{s.title}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.6 }}>{s.desc}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section style={{ padding: '72px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '10px', textTransform: 'uppercase' }}>START PLANNING</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: '10px' }}>Tell Us About Your Dream Trip</h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Our team will get back to you within 48 hours with a full custom itinerary.</p>
          </div>

          {submitted ? (
            <div style={{ background: 'white', borderRadius: '20px', padding: '48px', textAlign: 'center', border: '1.5px solid #e2e8f0' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <CheckCircle size={32} style={{ color: '#16a34a' }} />
              </div>
              <h3 style={{ fontWeight: 900, fontSize: '1.3rem', color: '#0f172a', marginBottom: '10px' }}>Request Received!</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '24px' }}>We'll have your custom itinerary ready within 48 hours. Check your email for a confirmation.</p>
              <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '11px 24px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', borderRadius: '12px', fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none' }}>
                Browse Our Tours <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: 'white', borderRadius: '20px', padding: '36px', border: '1.5px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {error && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#fef2f2', border: '1.5px solid #fecaca', borderRadius: '12px' }}>
                  <AlertCircle size={20} style={{ color: '#dc2626', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontWeight: 700, color: '#991b1b', margin: 0 }}>Error</p>
                    <p style={{ fontSize: '0.9rem', color: '#7f1d1d', margin: 0 }}>{error}</p>
                  </div>
                </div>
              )}
              {/* Contact info row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={label}>Full Name *</label>
                  <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Jane Smith" style={inp} />
                </div>
                <div>
                  <label style={label}>Email Address *</label>
                  <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="jane@email.com" style={inp} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={label}>Phone / WhatsApp</label>
                  <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+1 234 567 890" style={inp} />
                </div>
                <div>
                  <label style={label}>Preferred Destination *</label>
                  <input required value={form.destination} onChange={e => set('destination', e.target.value)} placeholder="Rwanda, Kenya, Multi-country…" style={inp} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={label}>Travel Dates</label>
                  <input type="date" value={form.dates} onChange={e => set('dates', e.target.value)} style={inp} />
                </div>
                <div>
                  <label style={label}>Group Size</label>
                  <select value={form.groupSize} onChange={e => set('groupSize', e.target.value)} style={inp}>
                    <option value="">Select…</option>
                    {['Solo (1)', 'Couple (2)', 'Small (3–5)', 'Medium (6–10)', 'Large (11–20)', 'Corporate (20+)'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label style={label}>Budget Range</label>
                  <select value={form.budget} onChange={e => set('budget', e.target.value)} style={inp}>
                    <option value="">Select…</option>
                    {['Under $1,000', '$1,000–$2,500', '$2,500–$5,000', '$5,000–$10,000', '$10,000+'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label style={label}>Travel Style</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {STYLES.map(s => (
                    <button type="button" key={s} onClick={() => set('style', s)}
                      style={{ padding: '6px 14px', borderRadius: '20px', border: `1.5px solid ${form.style === s ? '#0369a1' : '#e2e8f0'}`, background: form.style === s ? '#e0f2fe' : 'white', color: form.style === s ? '#0369a1' : '#64748b', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', fontFamily: FONT, transition: 'all 0.15s' }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={label}>Additional Notes</label>
                <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={3} placeholder="Any special requirements, accessibility needs, dietary restrictions, interests…" style={{ ...inp, resize: 'vertical' }} />
              </div>
              <button type="submit" disabled={loading} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 800, fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: FONT, opacity: loading ? 0.7 : 1 }}>
                <Send size={16} /> {loading ? 'Submitting...' : 'Submit My Tour Request'}
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  )
}

export default CreateYourOwnTour
