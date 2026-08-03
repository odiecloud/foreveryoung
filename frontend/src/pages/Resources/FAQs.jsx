import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiQuestionMarkCircle, HiChevronDown, HiChatBubbleLeftRight, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const faqs = [
  { q: 'How do I book a tour?', a: 'Simply browse our tour catalog, select your preferred tour, and follow the booking process. You can also contact our team for personalized recommendations.' },
  { q: 'What is your cancellation policy?', a: 'Most tours offer free cancellation up to 30 days before departure. Specific policies vary by tour. Check your tour details or contact us.' },
  { q: 'Are tours all-inclusive?', a: 'Tour inclusions vary. Most include accommodations, meals (B, L, D), and activities. Some drinks and personal expenses are typically not included. Check each tour for details.' },
  { q: 'Do you offer travel insurance?', a: 'Yes! We offer comprehensive travel insurance packages covering medical issues, trip cancellation, lost luggage, and more.' },
  { q: 'What is your group size?', a: 'Group sizes typically range from 8–20 people. We also offer private tours and custom group options.' },
  { q: 'Can I extend my tour?', a: 'Absolutely! We can arrange pre or post-tour extensions to your destinations. Contact us for custom options.' },
  { q: 'Do you cater to specific diets?', a: 'Yes, we can accommodate vegetarian, vegan, gluten-free, and other dietary requirements. Notify us during booking.' },
  { q: 'Is travel to Africa safe?', a: 'Yes, with proper precautions. We follow strict safety protocols and have experienced guides. See our Health & Safety guide for more information.' },
]

const FAQs = () => {
  const [openFAQ, setOpenFAQ] = useState(null)

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      {/* HERO */}
      <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundImage: 'url(/images/Frequently%20Asked%20Questions.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>Resources</span>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Frequently Asked Questions</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>Find answers to common questions about our tours and services.</p>
          <a href="#faqs" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Browse FAQs <HiArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section id="faqs" style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Questions</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Common Questions</h2>
            <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Everything you need to know before booking your journey.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, idx) => (
              <div key={idx} style={{ background: 'white', borderRadius: '24px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', overflow: 'hidden', transition: 'all 0.25s' }}>
                <button
                  onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                  style={{ width: '100%', padding: '20px 24px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT, fontWeight: 700, color: '#0c1f32', fontSize: '0.95rem', textAlign: 'left', gap: '12px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <HiQuestionMarkCircle size={20} style={{ color: '#0369a1', flexShrink: 0 }} />
                    {faq.q}
                  </span>
                  <HiChevronDown size={20} style={{ color: '#0ea5e9', transform: openFAQ === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s', flexShrink: 0 }} />
                </button>
                {openFAQ === idx && (
                  <div style={{ padding: '0 24px 20px 56px', color: '#587089', lineHeight: 1.75, fontSize: '0.9rem' }}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Still Have Questions?</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Contact our support team for personalized assistance with your tour planning.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
              <HiChatBubbleLeftRight size={16} /> Contact Support
            </Link>
            <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
              Browse Tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FAQs
