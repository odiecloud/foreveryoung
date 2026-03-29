import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, Users, TrendingUp, Award, ArrowRight } from 'lucide-react'

const BecomeAnAdvisor = () => {
  const advisorBenefits = [
    'Advisor portal access with marketing assets',
    'Commission earnings on referred bookings',
    'Access to global travel products',
    'Scalable business model',
    'Full ecosystem participation',
    'Training and ongoing support'
  ]

  const requirements = [
    { title: 'Identity Verification', desc: 'Complete background check and verification' },
    { title: 'Compliance Standards', desc: 'Accept messaging and conduct standards' },
    { title: 'Onboarding Training', desc: 'Complete training modules and certification' },
    { title: 'Active Participation', desc: 'Maintain engagement and follow guidelines' }
  ]

  return (
    <div>
      {/* HERO SECTION */}
      <section style={{
        paddingTop: 'calc(7rem + 48px)',
        paddingBottom: '80px',
        paddingLeft: '20px',
        paddingRight: '20px',
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="absolute inset-0 opacity-20">
          <img src="/images/World Landmarks & Travel Inspiration.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Become a <span style={{ color: '#7dd3fc' }}>Travel Advisor</span>
          </h1>
          <p className="text-xl text-white/85 mb-8 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Share unforgettable experiences. Build a travel business with training, structured support, and marketing assets under a clear code of conduct.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            Apply Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* WHAT ADVISORS DO */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            What Travel Advisors Do
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Your Role
                </h3>
                <p className="text-gray-700 font-medium mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Advisors introduce travelers to curated FYT experiences, support prospects with clarity, and operate under brand and compliance standards.
                </p>
                <ul className="space-y-4">
                  {['Share approved tour offers', 'Register leads and coordinate handoff', 'Follow messaging and conduct standards', 'Participate in training and updates'].map((item, idx) => (
                    <li key={idx} className="flex gap-3 items-start">
                      <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className="rounded-3xl border p-8"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                border: '2px solid rgba(14, 165, 233, 0.15)',
                boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
              }}
            >
              <h3 className="text-3xl font-black text-gray-900 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
                What You'll Receive
              </h3>
              <ul className="space-y-4">
                {advisorBenefits.map((benefit, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <Award className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* REQUIREMENTS SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Approval Requirements
          </h2>
          <p className="text-center text-gray-700 mb-16 max-w-3xl mx-auto text-lg font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Advisors are approved to protect brand quality and traveler trust. Verification is required before activation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {requirements.map((req, idx) => (
              <div
                key={idx}
                className="rounded-3xl border p-8 text-center transition-all hover:shadow-xl hover:-translate-y-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                }}
              >
                <div className="text-5xl font-black text-sky-600 mb-4">{idx + 1}</div>
                <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {req.title}
                </h3>
                <p className="text-gray-700 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {req.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: 1, title: 'Apply', desc: 'Submit your application and business information' },
              { step: 2, title: 'Verify', desc: 'Complete background check and onboarding training' },
              { step: 3, title: 'Earn', desc: 'Get portal access and start earning commissions' }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-black text-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)'
                  }}
                >
                  {item.step}
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {item.title}
                </h3>
                <p className="text-gray-700 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {item.desc}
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
            Ready to Build Your Travel Business?
          </h2>
          <p className="text-xl text-white mb-12 opacity-95 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Join our network of travel advisors earning commissions while sharing amazing experiences.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
              style={{
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}
            >
              Apply to Become an Advisor
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10"
            >
              Advisor Login
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BecomeAnAdvisor

