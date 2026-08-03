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
          backgroundImage: 'url(/images/andrew-neel-cckf4TsHAuw-unsplash.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12, 74, 110, 0.4), rgba(12, 74, 110, 0.7))' }}></div>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="font-black mb-6 relative z-10" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(2.2rem, 6vw, 4.5rem)', lineHeight: 1.05 }}>
            About Forever Young Tours
          </h1>
          <p className="max-w-3xl mx-auto font-semibold text-sky-100 relative z-10" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1rem, 2.4vw, 1.35rem)', lineHeight: 1.7 }}>
            We're a global community dedicated to creating unforgettable travel experiences that connect people, cultures, and opportunities across continents.
          </p>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
                Our Mission
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed font-semibold" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1rem, 2.4vw, 1.25rem)' }}>
                Forever Young Tours is dedicated to creating premium travel experiences that transform how people explore the world.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed font-medium" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.95rem, 2.2vw, 1.1rem)' }}>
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

      {/* CORE VALUES & MISSION COMBINED SECTION */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Combined Text Content */}
            <div>
              <h2 className="font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
                Our Core Values & Vision
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed font-semibold" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.95rem, 2.2vw, 1.1rem)' }}>
                Forever Young Tours operates on six foundational values that guide every decision we make.
              </p>
              
              <div className="space-y-5">
                <div>
                  <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Global Perspective & Excellence</h3>
                  <p className="text-gray-600 leading-relaxed font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                    We embrace diversity and celebrate the richness of cultures worldwide. Every detail matters, and we maintain the highest standards in planning, service delivery, and traveler satisfaction across all destinations.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Integrity & Community</h3>
                  <p className="text-gray-600 leading-relaxed font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Transparency and honesty guide our relationships with travelers, partners, and communities. We foster meaningful connections among our travelers, creating a global community of bold explorers united by shared experiences.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Responsibility & Innovation</h3>
                  <p className="text-gray-600 leading-relaxed font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                    We operate sustainably and support local communities, ensuring positive impact on destinations. Through continuous innovation and leveraging technology, we enhance every aspect of your travel experience.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Image Card */}
            <div>
              <div className="rounded-3xl overflow-hidden h-fit bg-gradient-to-br from-sky-400 to-blue-500 hover:shadow-2xl transition-all duration-300">
                <img
                  src="/images/Global Curated Experiences.jpg"
                  alt="Our Core Values"
                  className="w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
            Ready to Join Us?
          </h2>
          <p className="text-gray-700 mb-12 font-semibold" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1rem, 2.4vw, 1.25rem)', lineHeight: 1.7 }}>
            Start your journey with Forever Young Tours today. Explore our opportunities and become part of a global community of explorers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/tours/all"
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
