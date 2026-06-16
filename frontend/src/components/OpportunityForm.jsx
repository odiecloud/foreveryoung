import React, { useState } from 'react'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { useCreateContactMessage } from '../hooks/useConvex'

const FONT = "'Inter', system-ui, sans-serif"

const OpportunityForm = ({ type, title }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)
  const createContactMessage = useCreateContactMessage()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError(null)
    
    try {
      const fullMessage = `Company/Organization: ${formData.company || 'N/A'}\n\n${formData.message}`
      
      await createContactMessage({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `${type} Inquiry from ${formData.name}`,
        message: fullMessage
      })
      
      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', company: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      setError('Failed to submit your interest. Please try again.')
      console.error('Error submitting opportunity form:', err)
    } finally {
      setSending(false)
    }
  }

  return (
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>
            {title || `Express Your Interest in ${type}`}
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#587089', lineHeight: 1.7, fontFamily: FONT }}>
            Fill out the form below and our team will get back to you within 24-48 hours.
          </p>
        </div>

        {submitted && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px', background: '#f0fdf4', border: '2px solid #86efac', borderRadius: '12px', marginBottom: '24px' }}>
            <CheckCircle size={22} style={{ color: '#16a34a', flexShrink: 0 }} />
            <div>
              <p style={{ fontWeight: 700, color: '#15803d', fontFamily: FONT, margin: 0 }}>Message sent successfully!</p>
              <p style={{ fontSize: '0.88rem', color: '#166534', fontFamily: FONT, margin: 0 }}>We'll get back to you within 24-48 hours.</p>
            </div>
          </div>
        )}

        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px', background: '#fef2f2', border: '2px solid #fecaca', borderRadius: '12px', marginBottom: '24px' }}>
            <AlertCircle size={22} style={{ color: '#dc2626', flexShrink: 0 }} />
            <div>
              <p style={{ fontWeight: 700, color: '#991b1b', fontFamily: FONT, margin: 0 }}>Error</p>
              <p style={{ fontSize: '0.88rem', color: '#7f1d1d', fontFamily: FONT, margin: 0 }}>{error}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{
          background: 'white',
          borderRadius: '20px',
          padding: 'clamp(32px, 5vw, 48px)',
          boxShadow: '0 10px 40px rgba(14, 165, 233, 0.12)',
          border: '2px solid rgba(14, 165, 233, 0.1)'
        }}>
          <div style={{ display: 'grid', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  fontFamily: FONT,
                  transition: 'border-color 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    fontFamily: FONT,
                    transition: 'border-color 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                  Phone
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    fontFamily: FONT,
                    transition: 'border-color 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                Company/Organization
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  fontFamily: FONT,
                  transition: 'border-color 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                Tell Us About Your Interest *
              </label>
              <textarea
                required
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={`Share details about your ${type.toLowerCase()} interest...`}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  fontFamily: FONT,
                  transition: 'border-color 0.2s',
                  outline: 'none',
                  resize: 'vertical'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              style={{
                width: '100%',
                padding: '16px',
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '1.05rem',
                fontWeight: 700,
                fontFamily: FONT,
                cursor: sending ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                opacity: sending ? 0.7 : 1
              }}
              onMouseEnter={(e) => {
                if (!sending) {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 6px 28px rgba(14, 165, 233, 0.4)'
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(14, 165, 233, 0.3)'
              }}
            >
              <span>{sending ? 'Submitting...' : 'Submit Interest'}</span>
              <Send size={18} />
            </button>
          </div>

          <p style={{ marginTop: '20px', fontSize: '0.85rem', color: '#6b7280', textAlign: 'center', fontFamily: FONT }}>
            By submitting this form, you agree to our Privacy Policy and Terms of Service.
          </p>
        </form>
      </div>
    </section>
  )
}

export default OpportunityForm
