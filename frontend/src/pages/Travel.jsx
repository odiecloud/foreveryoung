import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plane, MapPin, Shield, Users, Globe, Heart, ArrowRight, CheckCircle } from 'lucide-react'
import { useRegions } from '../hooks/useConvex'

const Travel = () => {
  const regions = useRegions('active') ?? []
  const [selectedRegion, setSelectedRegion] = useState(null)

  const services = [
    {
      icon: Plane,
      title: 'Flight Coordination',
      desc: 'Seamless flight booking and management',
      features: ['Competitive pricing', 'Flexible bookings', 'Group discounts', 'Premium seat selection']
    },
    {
      icon: Shield,
      title: 'Visa Assistance',
      desc: 'Professional visa application support',
      features: ['Documentation guidance', 'Application coordination', 'Embassy liaison', 'Tracking & status updates']
    },
    {
      icon: Heart,
      title: 'Travel Insurance',
      desc: 'Comprehensive travel coverage',
      features: ['Medical coverage', 'Trip cancellation', 'Luggage protection', 'Emergency assistance']
    },
    {
      icon: MapPin,
      title: 'Logistics Planning',
      desc: 'Complete trip coordination',
      features: ['Itinerary management', 'Ground transportation', 'Accommodation booking', 'Activity scheduling']
    },
    {
      icon: Users,
      title: 'Concierge Services',
      desc: 'Premium travel support 24/7',
      features: ['Emergency support', 'Restaurant reservations', 'Local recommendations', 'Special requests']
    },
    {
      icon: Globe,
      title: 'Luxury Accommodations',
      desc: 'Premium hotel & resort access',
      features: ['5-star properties', 'Boutique hotels', 'Themed resorts', 'Exclusive rates']
    }
  ]

  return (
    <div>
      {/* HERO SECTION */}
      <section style={{
        height: '100vh',
        minHeight: '700px',
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        marginTop: '-64px',
        paddingTop: '64px'
      }}>
        <div className="absolute inset-0">
          <img src="/images/airplane.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.85 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.25) 0%, rgba(3,105,161,0.2) 60%, rgba(14,165,233,0.15) 100%)' }} />
        </div>
        <div className="max-w-6xl mx-auto w-full text-center relative z-10" style={{ paddingTop: 'clamp(5rem, 12vw, 9rem)', paddingLeft: '20px', paddingRight: '20px', paddingBottom: '3rem' }}>
          <h1 className="font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
            Travel Support <span style={{ color: '#7dd3fc' }}>Beyond the Tour</span>
          </h1>
          <p className="text-white/85 mb-8 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.95rem, 2vw, 1.2rem)' }}>
            Planning assistance, concierge services, and comprehensive resources to help you travel smoothly—before, during, and after your journey.
          </p>
        </div>
      </section>

      {/* TRAVEL SERVICES */}
      <section className="py-20 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: '64px' }}>
            Comprehensive Travel Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="rounded-3xl border p-8 transition-all hover:shadow-xl hover:-translate-y-3 group"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className="bg-sky-100 p-4 rounded-xl w-fit mb-6 group-hover:bg-sky-200 transition-colors">
                  <service.icon className="w-8 h-8 text-sky-600" />
                </div>
                <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '8px' }}>
                  {service.title}
                </h3>
                <p style={{ fontSize: '0.98rem', color: '#587089', fontFamily: 'Inter, sans-serif', marginBottom: '12px', fontWeight: 500 }}>
                  {service.desc}
                </p>
                <div className="space-y-2">
                  {service.features.map((feature, fidx) => (
                    <div key={fidx} className="flex items-center gap-2 text-gray-700 font-medium">
                      <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" />
                      <span style={{ fontSize: '0.98rem', color: '#587089' }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: '16px' }}>
            We Plan Travel Globally
          </h2>
          <p style={{ textAlign: 'center', color: '#587089', fontFamily: 'Inter, sans-serif', marginBottom: '48px', fontSize: '1rem' }}>
            Click a continent to explore destinations and tours.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Africa', slug: 'africa', img: '/images/thomas-bennie-1jlJrr4XGkU-unsplash.jpg', desc: 'Gorillas, safaris, ancient kingdoms, and vibrant cultures across 54 nations.' },
              { name: 'Caribbean', slug: null, img: '/images/caribbean.jpg', desc: 'Island paradise — turquoise waters, vibrant culture, and luxury escapes.' },
              { name: 'Europe', slug: null, img: '/images/europe.jpg', desc: 'Historic cities, timeless beauty, and world-class cuisine.' },
              { name: 'Asia', slug: null, img: '/images/asia.jpg', desc: 'Ancient traditions meet modern innovation across the world\'s largest continent.' },
              { name: 'Americas', slug: null, img: '/images/americas 1.jpg', desc: 'Diverse landscapes and rich heritage from the Arctic to Patagonia.' },
              { name: 'Middle East', slug: null, img: '/images/middleEast.jpg', desc: 'Extraordinary experiences, luxury, and millennia of history.' },
            ].map((continent, idx) => (
              continent.slug ? (
                <Link
                  key={idx}
                  to={`/subdomains/${continent.slug}`}
                  className="rounded-3xl border overflow-hidden group transition-all hover:shadow-2xl hover:-translate-y-3"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                    border: '2px solid rgba(14, 165, 233, 0.15)',
                    boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)',
                    textDecoration: 'none',
                    display: 'block'
                  }}
                >
                  <div className="h-40 overflow-hidden bg-gray-200 relative">
                    <img src={continent.img} alt={continent.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-3 right-3 bg-sky-500 text-white text-xs font-bold px-2 py-1 rounded-full">Explore →</div>
                  </div>
                  <div className="p-6">
                    <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '8px' }}>{continent.name}</h3>
                    <p style={{ fontSize: '0.95rem', color: '#587089', fontFamily: 'Inter, sans-serif' }}>{continent.desc}</p>
                  </div>
                </Link>
              ) : (
                <div
                  key={idx}
                  className="rounded-3xl border overflow-hidden group transition-all hover:shadow-2xl hover:-translate-y-3"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                    border: '2px solid rgba(14, 165, 233, 0.15)',
                    boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                  }}
                >
                  <div className="h-40 overflow-hidden bg-gray-200 relative">
                    <img src={continent.img} alt={continent.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-3 right-3 bg-gray-400 text-white text-xs font-bold px-2 py-1 rounded-full">Coming Soon</div>
                  </div>
                  <div className="p-6">
                    <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '8px' }}>{continent.name}</h3>
                    <p style={{ fontSize: '0.95rem', color: '#587089', fontFamily: 'Inter, sans-serif' }}>{continent.desc}</p>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </section>

      {/* GROUP TRAVEL PLANNING */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Group Travel Planning
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Corporate Groups', desc: 'Team building, executive retreats, business conferences' },
              { title: 'Associations', desc: 'Member travel programs, annual conventions, networking events' },
              { title: 'Investors', desc: 'Tour consortiums, investment exploration, market research' },
              { title: 'Educational Groups', desc: 'School programs, university partnerships, learning experiences' }
            ].map((group, idx) => (
              <div
                key={idx}
                className="rounded-3xl border p-8 transition-all hover:shadow-xl hover:-translate-y-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <Users className="w-10 h-10 text-sky-600 mb-4" />
                <h3 className="text-2xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {group.title}
                </h3>
                <p className="text-gray-700 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {group.desc}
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
            Ready to Plan Your Journey?
          </h2>
          <p className="text-xl text-white mb-12 opacity-95 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Let our travel experts handle every detail while you focus on the experience.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
            style={{
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
            }}
          >
            Plan Your Trip
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Travel