import React, { useEffect, useState } from 'react'
import { getTours } from '../utils/api'
import TourCard from '../components/TourCard'
import { Search, Mountain, Users, Ship, Building2 } from 'lucide-react'

const Tours = () => {
  const [tours, setTours] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchTours = async () => {
      try {
        setLoading(true)
        const response = await getTours({ limit: 50 })
        setTours(response.data.data || [])
      } catch (error) {
        console.error('Error fetching tours:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchTours()
  }, [])

  const filteredTours = tours.filter(tour =>
    (tour.name || tour.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (tour.description || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      {/* HERO SECTION */}
      <section
        style={{
          height: '100vh',
          minHeight: '600px',
          background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div className="absolute inset-0">
          <img src="/images/aj-robsin-BuQ1RZckYW4-unsplash.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.85 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.25) 0%, rgba(3,105,161,0.2) 60%, rgba(14,165,233,0.15) 100%)' }} />
        </div>
        <div className="max-w-6xl mx-auto w-full text-center relative z-10" style={{ paddingTop: 'calc(7rem + 20px)', paddingLeft: '20px', paddingRight: '20px' }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-5" style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}>
            Explore the World
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Discover Our <span style={{ color: '#7dd3fc' }}>Global Tours</span>
          </h1>
          <p className="text-xl text-white/80 mb-10 max-w-3xl mx-auto font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
            Curated travel experiences across continents — adventure tours, cultural exchanges, cruises, city breaks, and premium group journeys tailored to explorers.
          </p>
          {/* SEARCH BAR */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search tours by name, destination, or type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-300 font-semibold"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.15)', fontFamily: 'Inter, sans-serif' }}
              />
              <Search className="absolute right-6 top-4 text-gray-400 w-6 h-6" />
            </div>
          </div>
        </div>
      </section>

      {/* TOURS GRID */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block">
                <div className="w-12 h-12 border-4 border-sky-200 border-t-sky-600 rounded-full animate-spin" />
              </div>
              <p className="text-gray-600 text-lg mt-4 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>Loading amazing tours...</p>
            </div>
          ) : filteredTours.length === 0 ? (
            <div className="text-center py-16">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                No tours found matching "{searchTerm}"
              </p>
              <p className="text-gray-500 text-sm mt-2">Try a different search term</p>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {filteredTours.map(tour => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* TOUR TYPES SECTION */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: '64px' }}>
            Types of Tours
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Mountain, title: "Adventure Tours", desc: "Thrilling experiences in nature's most magnificent settings" },
              { icon: Users, title: "Cultural Tours", desc: "Immerse yourself in traditions, heritage, and local communities" },
              { icon: Ship, title: "Cruises", desc: "Luxury ocean voyages with unparalleled comfort and elegance" },
              { icon: Building2, title: "City Breaks", desc: "Urban exploration with sophisticated experiences" }
            ].map((type, i) => (
              <div
                key={i}
                className="card text-center hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="flex justify-center mb-6">
                  <div className="p-4 rounded-full bg-gradient-to-br from-sky-100 to-blue-100 group-hover:from-sky-200 group-hover:to-blue-200 transition-all">
                    <type.icon className="w-8 h-8 text-sky-600" />
                  </div>
                </div>
                <h4 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#10243d', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
                  {type.title}
                </h4>
                <p style={{ fontSize: '0.98rem', color: '#587089', fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>
                  {type.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Tours
