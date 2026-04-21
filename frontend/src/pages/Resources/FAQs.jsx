import React, { useState } from 'react'
import { HiQuestionMarkCircle, HiChevronDown, HiChatBubbleLeftRight, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const FAQs = () => {
  const [openFAQ, setOpenFAQ] = useState(null)

  const faqs = [
    { q: 'How do I book a tour?', a: 'Simply browse our tour catalog, select your preferred tour, and follow the booking process. You can also contact our team for personalized recommendations.' },
    { q: 'What is your cancellation policy?', a: 'Most tours offer free cancellation up to 30 days before departure. Specific policies vary by tour. Check your tour details or contact us.' },
    { q: 'Are tours all-inclusive?', a: 'Tour inclusions vary. Most include accommodations, meals (B, L, D), and activities. Some drinks and personal expenses are typically not included. Check each tour for details.' },
    { q: 'Do you offer travel insurance?', a: 'Yes! We offer comprehensive travel insurance packages covering medical issues, trip cancellation, lost luggage, and more.' },
    { q: 'What is your group size?', a: 'Group sizes typically range from 8-20 people. We also offer private tours and custom group options.' },
    { q: 'Can I extend my tour?', a: 'Absolutely! We can arrange pre or post-tour extensions to your destinations. Contact us for custom options.' },
    { q: 'Do you cater to specific diets?', a: 'Yes, we can accommodate vegetarian, vegan, gluten-free, and other dietary requirements. Notify us during booking.' },
    { q: 'Is travel to Africa safe?', a: 'Yes, with proper precautions. We follow strict safety protocols and have experienced guides. See our Health & Safety guide for more information.' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: FONT }}>
      {/* HERO SECTION */}
      <section
        className="text-white text-center animate-fade-in"
        style={{
          paddingTop: 'calc(7rem + 48px)',
          paddingBottom: '80px',
          paddingLeft: '24px',
          paddingRight: '24px',
          background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <img src="/images/World Landmarks & Travel Inspiration.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Frequently Asked Questions</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Find answers to common questions about our tours and services
          </p>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, idx) => (
            <div key={idx} style={{ marginBottom: '12px' }}>
              <button
                onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                style={{
                  width: '100%',
                  padding: '18px 20px',
                  background: '#fff',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: FONT,
                  fontWeight: 600,
                  color: '#0c1f32',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(14, 165, 233, 0.05), rgba(3, 105, 161, 0.05))'
                  e.currentTarget.style.borderColor = '#0ea5e9'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = '#fff'
                  e.currentTarget.style.borderColor = '#e5e7eb'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <HiQuestionMarkCircle size={20} style={{ color: '#000000', flexShrink: 0 }} />
                  {faq.q}
                </span>
                <HiChevronDown size={20} style={{ color: '#0ea5e9', transform: openFAQ === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} />
              </button>
              {openFAQ === idx && (
                <div style={{ padding: '18px 20px', background: '#f0f9ff', borderBottomLeftRadius: '10px', borderBottomRightRadius: '10px', color: '#555', lineHeight: '1.8' }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Still Have Questions?</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Contact our support team for personalized assistance with your tour planning.</p>
          <a href="#contact-support" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiChatBubbleLeftRight size={22} style={{ color: '#ffffff' }} /> Contact Support
          </a>
        </div>
      </section>
    </div>
  )
}

export default FAQs
