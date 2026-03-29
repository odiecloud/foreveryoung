import React from 'react'
import { Link } from 'react-router-dom'
import { Globe, Target, Award, Users, Heart, Zap } from 'lucide-react'

const About = () => {
  return (
    <div>
      {/* HERO SECTION */}
      <section
        className="text-white text-center"
        style={{
          paddingTop: 'calc(7rem + 48px)',
          paddingBottom: '80px',
          paddingLeft: '24px',
          paddingRight: '24px',
          background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <img src="/images/World Landmarks & Travel Inspiration.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6 relative z-10" style={{ fontFamily: 'Inter, sans-serif' }}>
            About Forever Young Tours
          </h1>
          <p className="text-xl max-w-3xl mx-auto font-semibold text-sky-100 relative z-10" style={{ fontFamily: 'Inter, sans-serif' }}>
            We're a global community dedicated to creating unforgettable travel experiences that connect people, cultures, and opportunities across continents.
          </p>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                Our Mission
              </h2>
              <p className="text-xl text-gray-700 mb-6 leading-relaxed font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                Forever Young Tours is dedicated to creating premium travel experiences that transform how people explore the world.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                We believe travel is more than just visiting destinations—it's about meaningful connections, cultural exchange, and opening doors to new opportunities. With a focus on curated destinations, expert planning, and comprehensive support, we transform travel from a simple vacation into a transformative journey of discovery.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Zap className="w-6 h-6 text-sky-600 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>Curated global experiences</p>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="w-6 h-6 text-sky-600 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>Passionate about cultural exchange</p>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="w-6 h-6 text-sky-600 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>Global reach, local expertise</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden h-96 bg-gradient-to-br from-sky-400 to-blue-500">
              <img
                src="/images/Hero.png"
                alt="Our Mission"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Globe,
                title: 'Global Perspective',
                desc: 'We embrace diversity and celebrate the richness of cultures worldwide, creating bridges between travelers and destinations.'
              },
              {
                icon: Target,
                title: 'Excellence',
                desc: 'Every detail matters. We maintain the highest standards in planning, service delivery, and traveler satisfaction.'
              },
              {
                icon: Award,
                title: 'Integrity',
                desc: 'Transparency and honesty guide our relationships with travelers, partners, and communities we serve.'
              },
              {
                icon: Users,
                title: 'Community',
                desc: 'We foster meaningful connections among our travelers, creating a global community of bold explorers.'
              },
              {
                icon: Heart,
                title: 'Responsibility',
                desc: 'We operate sustainably and support local communities, ensuring positive impact on destinations we visit.'
              },
              {
                icon: Zap,
                title: 'Innovation',
                desc: 'We continuously evolve our offerings, leveraging technology and partnerships to enhance the travel experience.'
              }
            ].map((value, i) => (
              <div key={i} className="card text-center hover:shadow-2xl transition-all duration-300">
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-sky-100 to-blue-100">
                    <value.icon className="w-8 h-8 text-sky-600" />
                  </div>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Ready to Join Us?
          </h2>
          <p className="text-xl text-gray-700 mb-12 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Start your journey with Forever Young Tours today. Explore our opportunities and become part of a global community of explorers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/tours"
              className="inline-flex items-center justify-center py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
              }}
            >
              Explore Tours
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center py-4 px-8 rounded-full text-gray-900 font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 bg-white"
              style={{
                borderColor: 'rgba(14, 165, 233, 0.5)'
              }}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
