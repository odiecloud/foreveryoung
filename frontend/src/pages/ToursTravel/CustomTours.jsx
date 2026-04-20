import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Wand2, MapPin, Users, DollarSign, ArrowRight, CheckCircle, Send, Compass, Mountain, Palmtree, Crown } from 'lucide-react'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const TYPES = [
  { id: 'adventure', icon: Mountain, label: 'Adventure',    color: '#10b981', bg: '#dcfce7' },
  { id: 'cultural',  icon: Compass,  label: 'Cultural',     color: '#8b5cf6', bg: '#ede9fe' },
  { id: 'luxury',    icon: Crown,    label: 'Luxury',       color: '#d97706', bg: '#fef3c7' },
  { id: 'beach',     icon: Palmtree, label: 'Beach & Relax', color: '#0ea5e9', bg: '#e0f2fe' },
]

const inp = { width: '100%', padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontSize: '0.875rem', fontFamily: FONT, outline: 'none', boxSizing: 'border-box', background: 'white', color: '#0f172a' }
const lbl = { display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }

const CustomTours = () => {
  const [form, setForm] = useState({ destination: '', duration: '', groupSize: '', budget: '', travelType: '', startDate: '', notes: '' })
  const [submitted, setSubmitted] = useState(false)
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

      {/* HERO */}
      <section style={{ paddingTop: 'calc(64px + 56px)', paddingBottom: '72px', background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 55%,#0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '360px', height: '360px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '680px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '6px 18px', marginBottom: '20px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.9)', fontWeight: 700, letterSpacing: '0.1em' }}>
            <Wand2 size={12} /> CUSTOM TOUR BUILDER
          </div>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            Design Your Own<br /><span style={{ color: '#7dd3fc' }}>African Adventure</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.7 }}>
            Pick your destination, travel style, and dates. We'll build you a full custom itinerary in 48 hours — at no extra charge.
          </p>
        </div>
      </section>

      {/* BUILDER */}
      <section style={{ padding: '72px 24px', background: 'white' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '10px', textTransform: 'uppercase' }}>ITINERARY BUILDER</div>
            <h2 style={{ fontSize: 'clamp(1.4rem,3vw,1.9rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: '8px' }}>Build Your Perfect Trip</h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Fill in the details below and our specialists will craft your custom itinerary.</p>
          </div>

          {submitted ? (
            <div style={{ background: '#f8fafc', borderRadius: '20px', padding: '48px', textAlign: 'center', border: '1.5px solid #e2e8f0' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <CheckCircle size={32} style={{ color: '#16a34a' }} />
              </div>
              <h3 style={{ fontWeight: 900, fontSize: '1.3rem', color: '#0f172a', marginBottom: '10px' }}>Your Request Is In!</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '24px' }}>Expect your personalised itinerary within 48 hours. We'll reach out via email to confirm your details.</p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '11px 22px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', borderRadius: '12px', fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none' }}>
                  Browse Tours <ArrowRight size={14} />
                </Link>
                <button onClick={() => setSubmitted(false)} style={{ padding: '11px 22px', background: 'white', color: '#0369a1', borderRadius: '12px', fontWeight: 700, fontSize: '0.875rem', border: '1.5px solid #e2e8f0', cursor: 'pointer', fontFamily: FONT }}>
                  Submit Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }} style={{ background: '#f8fafc', borderRadius: '20px', padding: '36px', border: '1.5px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '20px' }}>

              {/* Travel Type */}
              <div>
                <div style={lbl}>Travel Style</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '10px' }}>
                  {TYPES.map(t => {
                    const Icon = t.icon
                    const sel = form.travelType === t.id
                    return (
                      <button type="button" key={t.id} onClick={() => set('travelType', t.id)}
                        style={{ padding: '14px 10px', borderRadius: '12px', border: `1.5px solid ${sel ? t.color : '#e2e8f0'}`, background: sel ? t.bg : 'white', cursor: 'pointer', fontFamily: FONT, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', transition: 'all 0.15s' }}>
                        <Icon size={20} style={{ color: sel ? t.color : '#94a3b8' }} />
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: sel ? t.color : '#64748b' }}>{t.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Destination + Duration */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={lbl}>Destination *</label>
                  <select required value={form.destination} onChange={e => set('destination', e.target.value)} style={inp}>
                    <option value="">Choose a country…</option>
                    {['Rwanda', 'Kenya', 'Ghana', 'Morocco', 'Tanzania', 'Ethiopia', 'South Africa', 'Uganda', 'Senegal', 'Multiple Countries'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={lbl}>Duration</label>
                  <select value={form.duration} onChange={e => set('duration', e.target.value)} style={inp}>
                    <option value="">Select…</option>
                    {['3–5 days', '6–10 days', '10–14 days', '14–21 days', '21+ days'].map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>

              {/* Group Size + Start Date */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={lbl}>Group Size</label>
                  <select value={form.groupSize} onChange={e => set('groupSize', e.target.value)} style={inp}>
                    <option value="">Select…</option>
                    {['Solo (1)', 'Couple (2)', 'Small (3–5)', 'Medium (6–15)', 'Large (16+)'].map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label style={lbl}>Preferred Start Date</label>
                  <input type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} style={inp} />
                </div>
              </div>

              {/* Budget */}
              <div>
                <label style={lbl}>Budget Range (per person)</label>
                <select value={form.budget} onChange={e => set('budget', e.target.value)} style={inp}>
                  <option value="">Select…</option>
                  {['Under $1,000', '$1,000–$2,500', '$2,500–$5,000', '$5,000–$10,000', '$10,000+', 'Flexible'].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>

              {/* Notes */}
              <div>
                <label style={lbl}>Special Interests or Requirements</label>
                <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={3} placeholder="Gorilla trekking, halal food, wheelchair access, honeymoon preferences…" style={{ ...inp, resize: 'vertical' }} />
              </div>

              <button type="submit" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 800, fontSize: '1rem', cursor: 'pointer', fontFamily: FONT }}>
                <Send size={16} /> Build My Custom Tour
              </button>
            </form>
          )}
        </div>
      </section>

      {/* WHY CUSTOM */}
      <section style={{ padding: '64px 24px', background: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.4rem,3vw,1.9rem)', fontWeight: 900, color: '#0f172a', marginBottom: '32px' }}>Why Go Custom?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '16px' }}>
            {[
              { icon: '🗺️', t: 'Your Dates',    d: 'Travel when it suits you, not when the group is available.' },
              { icon: '🎯', t: 'Your Pace',     d: 'Slow mornings or packed days — you decide the rhythm.' },
              { icon: '💰', t: 'Your Budget',   d: 'We optimise your itinerary to get the most from your spend.' },
              { icon: '🌍', t: 'Your Route',    d: 'Mix countries, combine experiences, go off the beaten path.' },
            ].map(w => (
              <div key={w.t} style={{ background: 'white', borderRadius: '16px', padding: '24px 20px', border: '1.5px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '10px' }}>{w.icon}</div>
                <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', marginBottom: '6px' }}>{w.t}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.6 }}>{w.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default CustomTours
