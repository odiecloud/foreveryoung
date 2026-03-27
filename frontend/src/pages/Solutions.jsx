import React from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, Users, TrendingUp, Target, Globe, Lightbulb, ArrowRight, CheckCircle } from 'lucide-react'

const Solutions = () => {


const Solutions = () => {
  const solutions = [
    {
      id: 1,
      title: 'Group Travel & Tours',
      desc: 'Structured, curated travel experiences for individuals and groups',
      icon: Users,
      details: 'From corporate team-building to educational expeditions, we design and execute seamless group travel experiences with professional coordination.',
      features: ['Custom itineraries', 'Group discounts', 'Professional guides', 'Logistics management'],
      color: 'from-sky-400 to-sky-600',
      img: 'adventure tours 1.jpg'
    },
    {
      id: 2,
      title: 'Corporate Travel',
      desc: 'Business travel, retreats, executive programs, and delegation coordination',
      icon: Briefcase,
      details: 'Streamline your business travel with our corporate solutions including executive retreats, delegation coordination, and business conferences.',
      features: ['Executive retreats', 'Business conferences', 'Team building', 'VIP logistics'],
      color: 'from-cyan-400 to-cyan-600',
      img: 'Conferences & Expos.jpg'
    },
    {
      id: 3,
      title: 'Investment & Exploration Travel',
      desc: 'Travel designed to explore investment opportunities',
      icon: TrendingUp,
      details: 'Discover emerging markets and investment opportunities through curated exploration journeys that combine travel with business insights.',
      features: ['Market research tours', 'Investment site visits', 'Business networking', 'Opportunity analysis'],
      color: 'from-blue-400 to-blue-600',
      img: 'city break.jpg'
    },
    {
      id: 4,
      title: 'Trade Missions',
      desc: 'Organized travel for trade, partnerships, and cross-border collaboration',
      icon: Globe,
      details: 'Connect with international partners through organized trade missions that foster partnerships and business collaboration.',
      features: ['Trade shows', 'Partner meetings', 'Market access', 'B2B networking'],
      color: 'from-sky-400 to-blue-600',
      img: 'adventure tours.jpg'
    },
    {
      id: 5,
      title: 'Cultural & Educational Programs',
      desc: 'Learning-based travel experiences and exchange programs',
      icon: Lightbulb,
      details: 'Enrich knowledge and cultural understanding through educational travel programs and cultural exchange experiences.',
      features: ['Educational tours', 'Cultural exchanges', 'School programs', 'University partnerships'],
      color: 'from-cyan-400 to-sky-600',
      img: 'Cultural Exchanges.jpg'
    },
    {
      id: 6,
      title: 'Custom Curated Tours',
      desc: 'Fully personalized travel design for individuals and organizations',
      icon: Target,
      details: 'Every journey is unique. We create bespoke travel experiences tailored to your specific goals and preferences.',
      features: ['Custom planning', 'Exclusive access', 'VIP treatment', 'Personalized guides'],
      color: 'from-blue-400 to-sky-600',
      img: 'Cruises.jpg'
    }
  ]

  const benefits = [
    { title: 'Expert Coordination', desc: 'Decades of experience managing complex travel logistics' },
    { title: 'Global Network', desc: 'Access to trusted partners worldwide' },
    { title: 'Seamless Experiences', desc: 'End-to-end management of all travel details' },
    { title: 'Business Integration', desc: 'Travel combined with real opportunities' }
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
            Travel Solutions That <span className="text-sky-600">Drive Results</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            From corporate retreats to investment opportunities, we deliver comprehensive travel solutions that go beyond tourism.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            Explore Solutions
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* SOLUTIONS GRID */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Our Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution) => (
              <div
                key={solution.id}
                className="rounded-3xl border overflow-hidden group transition-all hover:shadow-2xl hover:-translate-y-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className="h-40 overflow-hidden bg-gray-200 relative">
                  <img
                    src={`/images/${solution.img}`}
                    alt={solution.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`bg-gradient-to-br ${solution.color} p-3 rounded-xl`}>
                      <solution.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-black text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {solution.title}
                    </h3>
                  </div>
                  <p className="text-gray-700 font-medium mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {solution.details}
                  </p>
                  <div className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700 font-medium">
                        <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Why Choose Our Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="rounded-3xl p-8 text-center transition-all hover:shadow-xl hover:-translate-y-2 group"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <CheckCircle className="w-12 h-12 text-sky-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {benefit.title}
                </h3>
                <p className="text-gray-700 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {benefit.desc}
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
            Ready to Transform Your Travel?
          </h2>
          <p className="text-xl text-white mb-12 opacity-95 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Let us design a custom solution that meets your unique needs and objectives.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
              style={{
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}
            >
              Get in Touch
            </Link>
            <Link
              to="/become-a-partner"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
}


export default Solutions
