import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Users, ArrowRight, CheckCircle } from 'lucide-react'

const CalendarPage = () => {
  const upcomingEvents = [
    { category: 'Tour', title: 'Rwanda Signature Circuit', destination: 'Rwanda, East Africa', date: 'Apr 15-22, 2026', spots: 12, color: 'from-sky-400 to-sky-600' },
    { category: 'Conference', title: 'African Trade Forum 2026', destination: 'Nairobi, Kenya', date: 'May 10-12, 2026', spots: 25, color: 'from-cyan-400 to-cyan-600' },
    { category: 'Tour', title: 'Caribbean Cruise Experience', destination: 'Caribbean Region', date: 'May 20-27, 2026', spots: 30, color: 'from-blue-400 to-blue-600' },
    { category: 'Delegation', title: 'Trade Mission to West Africa', destination: 'Ghana & Côte d\'Ivoire', date: 'Jun 5-15, 2026', spots: 15, color: 'from-sky-400 to-blue-600' },
    { category: 'Tour', title: 'European Cultural Journey', destination: 'Italy & France', date: 'Jun 18-28, 2026', spots: 20, color: 'from-cyan-400 to-sky-600' },
    { category: 'Expo', title: 'International Business Expo', destination: 'Dubai, UAE', date: 'Jul 8-10, 2026', spots: 40, color: 'from-blue-400 to-sky-600' }
  ]

  return (
    <div>
      {/* HERO SECTION */}
      <section style={{
        padding: '60px 20px',
        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(14, 165, 233, 0.08) 100%)'
      }}>
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            What's Coming <span className="text-sky-600">Up</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Tours, departures, conferences, expos, sports events, and community gatherings—all organized in one place.
          </p>
          <Link
            to="/membership"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            Subscribe for Updates
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Upcoming Events & Departures
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, idx) => (
              <div
                key={idx}
                className="rounded-3xl border overflow-hidden group transition-all hover:shadow-2xl hover:-translate-y-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className={`bg-gradient-to-r ${event.color} p-4 text-white`}>
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-black">{event.category}</span>
                    <span className="text-xs bg-white bg-opacity-20 px-3 py-1 rounded-full">{event.spots} spots</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {event.title}
                  </h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-gray-700 font-medium">
                      <MapPin className="w-5 h-5 text-sky-600 flex-shrink-0" />
                      <span>{event.destination}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700 font-medium">
                      <Calendar className="w-5 h-5 text-sky-600 flex-shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700 font-medium">
                      <Users className="w-5 h-5 text-sky-600 flex-shrink-0" />
                      <span>{event.spots} spots available</span>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 py-3 px-6 rounded-full text-white font-bold text-sm transition-all hover:shadow-lg hover:-translate-y-0.5"
                    style={{
                      background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                      boxShadow: '0 4px 15px rgba(14, 165, 233, 0.25)'
                    }}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENT CATEGORIES */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Types of Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Tours & Departures', desc: 'Scheduled travel experiences with confirmed dates and availability', icon: MapPin },
              { title: 'Conferences & Expos', desc: 'Attend or exhibit with coordinated logistics and support', icon: Users },
              { title: 'Delegations & Programs', desc: 'Trade missions and discovery programs (verification required)', icon: Calendar }
            ].map((cat, idx) => (
              <div
                key={idx}
                className="rounded-3xl border p-8 transition-all hover:shadow-xl hover:-translate-y-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <cat.icon className="w-10 h-10 text-sky-600 mb-4" />
                <h3 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {cat.title}
                </h3>
                <p className="text-gray-700 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {cat.desc}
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
            Don't Miss Out
          </h2>
          <p className="text-xl text-white mb-12 opacity-95 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Subscribe to stay updated on new departures, opportunities, and exclusive events.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <Link
              to="/membership"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
              style={{
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}
            >
              Become a Member
            </Link>
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10"
            >
              Browse Tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CalendarPage

