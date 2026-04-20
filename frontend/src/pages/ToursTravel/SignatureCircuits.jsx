import React from 'react'
import { HiStar, HiMapPin, HiCalendar, HiArrowRight, HiCheckCircle } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const FALLBACK_CIRCUITS = [
  {
    title: 'Rwanda in 7 Days',
    desc: 'Experience the volcanoes, wildlife, and culture of Rwanda — a true bucket-list journey.',
    img: '/images/Rwanda.jpg',
    duration: '7 days',
    price: 'From $2,850',
    highlights: ['Volcanoes National Park', 'Nyungwe Chimpanzee Trek', 'Lake Kivu Experience', 'Kigali Memorial'],
    slug: null,
  },
  {
    title: 'East Africa Grand Tour',
    desc: 'Multi-country experience across Kenya and Tanzania — wildlife, culture, and coastline.',
    img: '/images/Kenya.jpg',
    duration: '14 days',
    price: 'From $4,200',
    highlights: ['Maasai Mara Safari', 'Mount Kilimanjaro Views', 'Zanzibar Beach Escape', 'Cultural Immersion'],
    slug: null,
  },
]

const SignatureCircuits = () => {
  const allTours = useScopedTours('active') ?? []

  const circuits = useMemo(() => {
    const featured = allTours.filter(t => t.isFeatured || t.tourType === 'signature' || t.difficultyLevel === 'luxury')
    if (featured.length > 0) return featured.slice(0, 6)
    return null
  }, [allTours])

  const showFallback = !circuits || circuits.length === 0

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: FONT }}>
      {/* HERO */}
      <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.2 }}>
          <img src="/images/Premium Travel Planning.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.15)', borderRadius: '9999px', padding: '6px 16px', marginBottom: '16px' }}>
            <Crown size={16} style={{ color: '#fbbf24' }} />
            <span style={{ color: 'white', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.05em' }}>PREMIUM EXPERIENCES</span>
          </div>
          <h1 style={{ fontSize: '3rem', fontWeight: 900, color: 'white', marginBottom: '16px', fontFamily: FONT }}>Signature Circuits</h1>
          <p style={{ fontSize: '1.2rem', color: '#bae6fd', fontWeight: 600, fontFamily: FONT }}>
            Premium flagship tours designed for the discerning traveller seeking authentic luxury experiences
          </p>
        </div>
      </section>

      {/* CIRCUITS */}
      <section style={{ padding: '72px 16px', maxWidth: '1200px', margin: '0 auto' }}>
        {showFallback ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '40px' }}>
            {FALLBACK_CIRCUITS.map((circuit, idx) => (
              <div key={idx} style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(14,165,233,0.12)', border: '1px solid #e0f2fe' }}>
                <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                  <img src={circuit.img} alt={circuit.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(12,74,110,0.7), transparent)' }} />
                  <div style={{ position: 'absolute', top: '14px', right: '14px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '4px 12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={12} style={{ color: '#fbbf24', fill: '#fbbf24' }} />
                    <span style={{ color: 'white', fontSize: '0.75rem', fontWeight: 700 }}>Signature</span>
                  </div>
                  <div style={{ position: 'absolute', bottom: '14px', left: '16px' }}>
                    <span style={{ color: 'white', fontSize: '0.85rem', fontWeight: 600 }}>{circuit.duration}</span>
                  </div>
                </div>
                <div style={{ padding: '28px' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>{circuit.title}</h3>
                  <p style={{ color: '#475569', marginBottom: '20px', lineHeight: 1.7 }}>{circuit.desc}</p>
                  <div style={{ marginBottom: '20px' }}>
                    {circuit.highlights.map((h, i) => (
                      <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
                        <CheckCircle size={16} style={{ color: '#22c55e', flexShrink: 0 }} />
                        <span style={{ color: '#374151', fontSize: '0.9rem' }}>{h}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
                    <span style={{ fontWeight: 800, color: '#0369a1', fontSize: '1.1rem' }}>{circuit.price}</span>
                    <Link to="/contact" style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 20px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', borderRadius: '8px', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>
                      Enquire Now <ArrowRight size={16} />
                    </Link>
      {/* CIRCUITS SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          {circuits.map((circuit, idx) => (
            <div key={idx} className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
              <HiStar size={36} style={{ color: '#000000', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '10px', color: '#0c1f32' }}>{circuit.title}</h3>
              <p style={{ color: '#666', marginBottom: '20px' }}>{circuit.desc}</p>
              <div style={{ marginBottom: '20px' }}>
                {circuit.highlights.map((highlight, i) => (
                  <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px', color: '#555' }}>
                    <HiCheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} />
                    <span>{highlight}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {circuits.map(t => (
              <div key={t._id} style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(14,165,233,0.12)', border: '1px solid #e0f2fe' }}>
                <div style={{ height: '200px', overflow: 'hidden', position: 'relative', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)' }}>
                  {t.imageUrl && <img src={t.imageUrl} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />}
                  <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={12} style={{ color: '#fbbf24', fill: '#fbbf24' }} />
                    <span style={{ color: 'white', fontSize: '0.75rem', fontWeight: 700 }}>Signature</span>
                  </div>
                </div>
                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>{t.name}</h3>
                  <p style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '16px', lineHeight: 1.6 }}>{t.description?.slice(0, 120)}...</p>
                  <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    {t.durationDays && <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} />{t.durationDays} days</span>}
                    {t.destination && <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12} />{t.destination}</span>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {t.basePrice && <span style={{ fontWeight: 800, color: '#0369a1' }}>From ${t.basePrice}</span>}
                    <Link to={`/tours/${t.slug || t._id}`} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 18px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none' }}>
                      View <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, rgba(14,165,233,0.08), rgba(3,105,161,0.06))', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>Ready for Your Signature Experience?</h2>
          <p style={{ color: '#475569', marginBottom: '28px' }}>Book your premium circuit today and immerse yourself in unforgettable travel.</p>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '16px 36px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontWeight: 800, fontSize: '1rem', textDecoration: 'none', boxShadow: '0 4px 20px rgba(14,165,233,0.3)', fontFamily: FONT }}>
            Get Expert Advice <ArrowRight size={20} />
          </Link>
              <button style={{
                padding: '12px 25px',
                background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'center'
              }}>
                Book Now <HiArrowRight size={18} style={{ color: '#ffffff' }} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Ready for Your Signature Experience?</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Book your premium circuit today and immerse yourself in unforgettable travel.</p>
          <a href="#contact" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            Get Expert Advice <HiArrowRight size={22} style={{ color: '#ffffff' }} />
          </a>
        </div>
      </section>
    </div>
  )
}

export default SignatureCircuits
