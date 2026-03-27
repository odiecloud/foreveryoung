import React, { useEffect, useState } from 'react'
import { getFeaturedTours, getFeaturedCountries } from '../utils/api'
import TourCard from '../components/TourCard'
import FeaturedDestination from '../components/FeaturedDestination'
import { CheckCircle, Zap, Globe, Star, ArrowRight, Briefcase, Lightbulb, Users, TrendingUp } from 'lucide-react'

const Home = () => {
  const [featuredTours, setFeaturedTours] = useState([])
  const [featuredCountries, setFeaturedCountries] = useState([])
  const [selectedRegion, setSelectedRegion] = useState('Africa')

  const regions = ['Africa', 'Caribbean', 'Europe', 'Asia', 'Middle East', 'Americas']

  const tourCategories = [
    { title: 'Adventure Tours', desc: 'Explore the world\'s most breathtaking landscapes through curated adventure experiences.', img: 'Adventure Tours.jpg' },
    { title: 'Agro Tours', desc: 'Discover agricultural innovation, agribusiness opportunities, and sustainable practices.', img: 'agro tours.jpg' },
    { title: 'City Breaks', desc: 'Experience the energy of global cities through curated short-stay experiences.', img: 'city break.jpg' },
    { title: 'Cultural Exchanges', desc: 'Engage deeply with local communities, traditions, and heritage.', img: 'Cultural Exchanges.jpg' },
    { title: 'Sports Tourism', desc: 'Travel around global sporting events, training camps, and competitions.', img: 'Sports Tourism.jpg' },
    { title: 'Conferences & Expos', desc: 'Participate in international trade shows, exhibitions, and business summits.', img: 'Conferences & Expos.jpg' },
    { title: 'Cruises', desc: 'Luxury and experiential journeys across oceans, rivers, and coastal regions.', img: 'Cruises.jpg' },
    { title: 'Motorcoach Tours', desc: 'Structured group travel across multiple destinations.', img: 'Motorcoach Tours.jpg' },
    { title: 'Rail Tours', desc: 'Scenic and immersive journeys by rail.', img: 'Rail Tours.jpg' }
  ]

  const whyChooseUs = [
    { title: 'Global Curated Experiences', desc: 'Handpicked destinations and journeys designed for maximum impact', img: 'Global Curated Experiences.jpg', icon: Globe },
    { title: 'Group Travel Specialization', desc: 'Expert coordination for corporate, educational, and social groups', img: 'Group Travel Specialization.jpg', icon: Users },
    { title: 'Integrated Travel + Business', desc: 'Tourism combined with real trade and investment opportunities', img: 'Integrated Travel + Business.jpg', icon: Briefcase },
    { title: 'Access to Trade Networks', desc: 'Connect with suppliers, distributors, and market leaders worldwide', img: 'Access to Trade Networks.jpg', icon: TrendingUp },
    { title: 'Premium Travel Planning', desc: 'Luxury accommodations, seamless logistics, VIP experiences', img: 'Premium Travel Planning.jpg', icon: Star },
    { title: 'Reliable Operations', desc: 'Decades of excellence in travel coordination and execution', img: 'Reliable Operations.jpg', icon: CheckCircle }
  ]

  const testimonials = [
    { name: 'Aline M.', trip: 'Rwanda Signature Circuit', quote: 'Perfectly organized and deeply meaningful. I felt supported the entire journey.', rating: 5 },
    { name: 'David K.', trip: 'Morocco Cultural Journey', quote: 'Culture, comfort, and a smooth itinerary. Exactly what I wanted.', rating: 5 },
    { name: 'Sophie T.', trip: 'Caribbean Cruise Escape', quote: 'Effortless luxury. Great planning and an amazing community vibe.', rating: 5 }
  ]

  const economicGatewayItems = [
    { title: 'Trade Opportunities', desc: 'Connect with global suppliers and markets', icon: Briefcase },
    { title: 'Investment Opportunities', desc: 'Access vetted investment projects', icon: TrendingUp },
    { title: 'Manufacturing Partnerships', desc: 'Identify production opportunities', icon: Lightbulb },
    { title: 'Business Expansion', desc: 'Enter new markets through our networks', icon: Users }
  ]

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [toursRes, countriesRes] = await Promise.all([
          getFeaturedTours(),
          getFeaturedCountries()
        ])
        setFeaturedTours(toursRes.data?.tours || toursRes.data || [])
        setFeaturedCountries(countriesRes.data?.countries || countriesRes.data || [])
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }
    fetchData()
  }, [])

  return (
    <div>
      <style>{`
        section-transition {
          animation: fadeIn 0.6s ease-in;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (max-width: 900px) {
          .home-hero-section {
            padding: 20px 20px !important;
          }
          .home-hero-content {
            padding: 30px 30px !important;
            flex-direction: column;
            gap: 40px !important;
          }
        }
        @media (max-width: 768px) {
          .home-hero-section {
            padding: 15px 16px !important;
          }
          .home-hero-content {
            padding: 20px 20px !important;
            flex-direction: column;
            gap: 30px !important;
          }
        }
        @media (max-width: 480px) {
          .home-hero-section {
            padding: 12px 12px !important;
          }
          .home-hero-content {
            padding: 15px 16px !important;
            flex-direction: column;
            gap: 20px !important;
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes spin {
          from { transform: rotate(34deg); }
          to { transform: rotate(394deg); }
        }
      `}</style>
      
      {/* HERO SECTION - CLOSER TO NAVBAR */}
      <section className="home-hero-section" style={{
        padding: '20px 20px 40px',
        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
        position: 'relative'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div
            className="border overflow-hidden"
            style={{
              background: 'linear-gradient(to bottom right, rgba(30, 58, 138, 0.85) 0%, rgba(30, 64, 175, 0.8) 50%, rgba(6, 182, 212, 0.75) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
              minHeight: '500px',
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '24px'
            }}
          >
            <div className="absolute inset-0 opacity-50">
              <img
                src="/images/Private Jet Charter Explained_.png"
                alt="Hero Background"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="home-hero-content relative z-10 w-full" style={{ padding: '40px 60px', display: 'flex', alignItems: 'center', gap: '60px' }}>
              <div style={{ flex: '1', minWidth: '300px', textAlign: 'left' }}>
                <h1
                  className="font-black text-white leading-tight mb-6"
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                    textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                    fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
                  }}
                >
                  Explore the World.<br />Unlock Opportunity.<br />Stay Forever Young.
                </h1>
                <p
                  className="text-white mb-10 leading-relaxed"
                  style={{
                    fontSize: '1rem',
                    color: 'rgba(255, 255, 255, 0.95)',
                    textShadow: '0 1px 4px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  Curated global travel experiences combined with access to business, trade, and investment opportunities across Africa, the Caribbean, and beyond.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
                  <a
                    href="/tours"
                    className="inline-flex items-center gap-2 py-3 px-6 rounded-full text-white font-bold transition-all hover:shadow-lg hover:-translate-y-0.5"
                    style={{
                      background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                      boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)',
                      fontSize: '0.95rem'
                    }}
                  >
                    Plan Your Next Journey
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="/membership"
                    className="inline-flex items-center gap-2 py-3 px-6 rounded-full font-bold transition-all hover:shadow-lg hover:-translate-y-0.5 border-2"
                    style={{
                      background: 'rgba(255, 255, 255, 0.15)',
                      borderColor: 'rgba(255, 255, 255, 0.4)',
                      color: 'white',
                      fontSize: '0.95rem'
                    }}
                  >
                    Join Our Community
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* CIRCLE ANIMATION ON RIGHT */}
              <div className="flex-1 hidden lg:flex justify-center items-center" style={{animation: 'float 3s ease-in-out infinite', minHeight: '350px', overflow: 'hidden'}}>
                <div className="w-full max-w-[240px] aspect-square rounded-full" style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 100%)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255, 255, 255, 0.26)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div className="absolute inset-0 rounded-full border-2" style={{
                    borderColor: 'rgba(255, 255, 255, 0.28)',
                    borderTop: '2px solid rgba(255, 255, 255, 0.85)',
                    borderRight: '2px solid rgba(255, 255, 255, 0.55)',
                    animation: 'spin 8s linear infinite',
                    transform: 'rotate(34deg)'
                  }}>
                    <div className="absolute w-12 h-12 rounded-full" style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.24) 100%)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                      right: '-24px',
                      top: '33%'
                    }}></div>
                    <div className="absolute w-8 h-8 rounded-full" style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.24) 100%)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                      left: '8px',
                      top: '-16px'
                    }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>What We Do</h2>
          <p className="text-xl text-center max-w-3xl mx-auto mb-4 text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
            Forever Young Tours delivers <strong>curated travel experiences</strong> across every continent, designed for individuals, groups, organizations, and investors seeking more than tourism.
          </p>
          <p className="text-xl text-center max-w-3xl mx-auto mb-16 font-semibold text-sky-600" style={{ fontFamily: 'Inter, sans-serif' }}>
            We connect travel with business opportunities, investment access, cultural exchange, global networking, and economic participation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Curated Travel Experiences', icon: Globe, color: 'from-sky-400 to-sky-600' },
              { title: 'Business Opportunities', icon: Briefcase, color: 'from-cyan-400 to-cyan-600' },
              { title: 'Investment Access', icon: TrendingUp, color: 'from-blue-400 to-blue-600' },
              { title: 'Cultural Exchange', icon: Users, color: 'from-sky-400 to-blue-600' },
              { title: 'Global Networking', icon: Zap, color: 'from-cyan-400 to-sky-600' },
              { title: 'Economic Participation', icon: Star, color: 'from-blue-400 to-sky-600' }
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-3xl p-8 text-center transition-all hover:shadow-2xl hover:-translate-y-3 group"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(224, 242, 254, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.2)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.1)'
                }}
              >
                <div className="flex justify-center mb-4">
                  <div className={`bg-gradient-to-br ${item.color} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <p className="font-black text-gray-900 text-xl" style={{ fontFamily: 'Inter, sans-serif' }}>{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOUR CATEGORIES SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>Tour Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tourCategories.map((category, i) => (
              <div
                key={i}
                className="rounded-3xl border overflow-hidden group transition-all hover:shadow-2xl hover:-translate-y-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className="h-48 overflow-hidden bg-gray-200 relative">
                  <img
                    src={`/images/${category.img}`}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-sky-600 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>{category.title}</h3>
                  <p className="text-gray-700 leading-relaxed font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>{category.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>Featured Destinations</h2>
          <p className="text-center text-gray-600 mb-12 text-lg font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>Explore by Region:</p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {regions.map(region => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-6 py-3 rounded-full font-bold transition-all text-base`}
                style={{
                  background: selectedRegion === region ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : '#f0f9ff',
                  color: selectedRegion === region ? 'white' : '#0c4a6e',
                  border: selectedRegion === region ? 'none' : '2px solid #e0f2fe',
                  boxShadow: selectedRegion === region ? '0 4px 15px rgba(14, 165, 233, 0.3)' : 'none'
                }}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredCountries.slice(0, 8).map(country => (
              <FeaturedDestination key={country.id} country={country} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY FOREVER YOUNG TOURS SECTION - ENHANCED WITH CARDS */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Why Forever Young Tours</h2>
          <p className="text-center text-gray-600 mb-16 text-lg font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
            Discover what makes our platform extraordinary
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((reason, i) => (
              <div
                key={i}
                className="rounded-3xl border overflow-hidden group transition-all hover:shadow-2xl hover:-translate-y-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className="h-40 overflow-hidden bg-gray-200 relative">
                  <img
                    src={`/images/${reason.img}`}
                    alt={reason.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-sky-100 p-2 rounded-lg">
                      <reason.icon className="w-6 h-6 text-sky-600" />
                    </div>
                    <h3 className="text-lg font-black text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>{reason.title}</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ECONOMIC GATEWAY SECTION - CRITICAL */}
      <section className="py-20 px-6" style={{
        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(14, 165, 233, 0.08) 50%, rgba(30, 64, 175, 0.08) 100%)'
      }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Travel That Opens Doors</h2>
          <p className="text-center text-xl text-gray-700 mb-16 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Every journey with Forever Young Tours connects you to transformative opportunities through the <span className="text-sky-600">ODIECLOUD²π Ecosystem</span>:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {economicGatewayItems.map((item, i) => (
              <div
                key={i}
                className="rounded-3xl p-8 text-center transition-all hover:shadow-xl hover:-translate-y-2 group"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  boxShadow: '0 10px 30px rgba(14, 165, 233, 0.2)'
                }}
              >
                <div className="flex justify-center mb-4">
                  <item.icon className="w-10 h-10 text-white group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-white text-lg font-black mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>{item.title}</h3>
                <p className="text-white text-sm opacity-90" style={{ fontFamily: 'Inter, sans-serif' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TOURS SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>Featured Tours</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {featuredTours.slice(0, 6).map(tour => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
          <div className="text-center">
            <a
              href="/tours"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
              }}
            >
              Explore All Tours
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>Global Travelers & Business Leaders</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="rounded-3xl border p-8 transition-all hover:shadow-xl hover:-translate-y-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6 text-lg font-semibold leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>"{testimonial.quote}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-black text-gray-900 text-base" style={{ fontFamily: 'Inter, sans-serif' }}>{testimonial.name}</p>
                  <p className="text-sm text-sky-600 font-semibold">{testimonial.trip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-24 px-6" style={{
        background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)'
      }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Ready to Explore?</h2>
          <p className="text-xl text-white mb-12 opacity-95 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Join thousands of travelers discovering the world while unlocking business opportunities.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <a
              href="/membership"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
              style={{
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}
            >
              Become a Member
            </a>
            <a
              href="/tours"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10"
            >
              Explore Tours
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10"
            >
              Request Custom Planning
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
