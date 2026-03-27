import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, Gift, Users, Crown, Zap, ArrowRight } from 'lucide-react'

const Membership = () => {
  const tiers = [
    {
      name: "Explorer",
      subtitle: "(Free)",
      price: "Free",
      description: "Perfect for staying informed",
      best: "staying informed and getting started",
      features: [
        "Community preview access",
        "Curated newsletter + tour updates",
        "Early announcements (limited)",
        "Access to public tours"
      ],
      button: "Join Free",
      link: "/register",
      icon: Zap,
      highlight: false
    },
    {
      name: "Traveler",
      price: "$299",
      period: "/year",
      description: "For frequent explorers",
      best: "frequent travelers",
      features: [
        "15% member pricing on all tours",
        "Early access to new departures",
        "Private travel group invitations",
        "Referral rewards program",
        "Member portal dashboard"
      ],
      button: "Become a Traveler",
      link: "/contact",
      icon: Users,
      highlight: true
    },
    {
      name: "Ambassador",
      price: "$799",
      period: "/year",
      description: "Premium travel lifestyle",
      best: "premium travel lifestyle",
      features: [
        "25% member pricing on all tours",
        "24/7 priority support",
        "Exclusive trip invitations",
        "Member-only briefings & events",
        "Enhanced referral rewards",
        "Concierge assistance"
      ],
      button: "Become an Ambassador",
      link: "/contact",
      icon: Gift,
      highlight: false
    },
    {
      name: "Global Ambassador",
      subtitle: "(By Invitation)",
      price: "Custom",
      description: "VIP travel circle",
      best: "VIP and private travel circles",
      features: [
        "VIP concierge 24/7 handling",
        "Priority access to private delegations",
        "Curated introductions via verified channels",
        "Invitation-only experiences worldwide",
        "Bespoke itinerary planning",
        "ODIECLOUD²π ecosystem access"
      ],
      button: "Request Invitation",
      link: "/contact",
      icon: Crown,
      highlight: false
    }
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
            Join the Forever Young <span className="text-sky-600">Community</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Membership unlocks exclusive access, better pricing, private events, and a global community of bold explorers.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            Start Free Membership
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* WHY MEMBERSHIP SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Why Become a Member?
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div
              className="rounded-3xl border p-8"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                border: '2px solid rgba(14, 165, 233, 0.15)',
                boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
              }}
            >
              <h3 className="text-3xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                Member Benefits
              </h3>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                Membership brings structure, community, and opportunity to your travel lifestyle.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <strong>Member Pricing:</strong> Save on tours and exclusive packages
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <strong>Early Access:</strong> Get first dibs on new departures
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <strong>Community Events:</strong> Connect with fellow travelers
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <strong>Referral Rewards:</strong> Earn credits for inviting friends
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <strong>Priority Support:</strong> Dedicated help (higher tiers)
                  </span>
                </li>
              </ul>
            </div>

            <div
              className="rounded-3xl border p-8"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                border: '2px solid rgba(14, 165, 233, 0.15)',
                boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
              }}
            >
              <h3 className="text-3xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                Member Portal
              </h3>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                Access your personal dashboard to manage:
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">Saved tours and wishlists</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">Referral links & QR codes</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">Event invitations & RSVPs</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">Member-only special offers</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">Testimonial submissions</span>
                </li>
              </ul>
              <Link
                to="/login"
                className="py-3 px-6 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 w-full text-center block"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
                }}
              >
                Access Your Portal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING TIERS SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Membership Tiers
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
              Choose the tier that matches your travel frequency and lifestyle. Upgrade anytime as your travel plans evolve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((tier, i) => {
              const IconComponent = tier.icon
              return (
                <div
                  key={i}
                  className={`rounded-3xl border overflow-hidden transition-all duration-300 flex flex-col h-full ${
                    tier.highlight ? 'ring-2 ring-sky-500 transform scale-105' : ''
                  }`}
                  style={{
                    background: tier.highlight 
                      ? 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.95) 100%)'
                      : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                    border: tier.highlight
                      ? '2px solid #0ea5e9'
                      : '2px solid rgba(14, 165, 233, 0.15)',
                    boxShadow: tier.highlight
                      ? '0 20px 60px rgba(14, 165, 233, 0.15)'
                      : '0 10px 40px rgba(14, 165, 233, 0.08)'
                  }}
                >
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="mb-4 flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-sky-100 to-blue-100">
                        <IconComponent className="w-6 h-6 text-sky-600" />
                      </div>
                      {tier.highlight && (
                        <span className="ml-auto text-xs font-black text-sky-600 bg-sky-100 px-3 py-1 rounded-full">
                          POPULAR
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {tier.name}
                      {tier.subtitle && <span className="text-xs text-gray-500 font-semibold block mt-1">{tier.subtitle}</span>}
                    </h3>

                    <p className="text-gray-600 text-sm mb-4 font-medium">{tier.description}</p>

                    <div className="mb-6">
                      <p className="text-4xl font-black text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {tier.price}
                        {tier.period && <span className="text-lg text-gray-500 font-semibold">{tier.period}</span>}
                      </p>
                    </div>

                    <div className="mb-8 border-t border-gray-200 pt-6 flex-1">
                      <p className="text-xs font-bold text-gray-600 mb-4 uppercase">Features:</p>
                      <ul className="space-y-3">
                        {tier.features.map((feature, j) => (
                          <li key={j} className="flex gap-2 text-sm text-gray-700">
                            <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                            <span className="font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={tier.link}
                      className={`py-3 px-6 rounded-full font-black text-center transition-all hover:shadow-lg hover:-translate-y-0.5 w-full inline-flex items-center justify-center gap-2 ${
                        tier.highlight ? 'text-white' : 'text-gray-900 border-2'
                      }`}
                      style={
                        tier.highlight
                          ? {
                              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                              boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)'
                            }
                          : {
                              borderColor: 'rgba(14, 165, 233, 0.3)',
                              backgroundColor: 'transparent'
                            }
                      }
                    >
                      {tier.button}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* COMPARISON SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Feature Comparison
          </h2>
          <div
            className="rounded-3xl border p-8 overflow-x-auto"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
              border: '2px solid rgba(14, 165, 233, 0.15)',
              boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
            }}
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4 font-black text-gray-900">Feature</th>
                  <th className="text-center py-4 px-4 font-black text-sky-600">Explorer</th>
                  <th className="text-center py-4 px-4 font-black text-sky-600">Traveler</th>
                  <th className="text-center py-4 px-4 font-black text-sky-600">Ambassador</th>
                  <th className="text-center py-4 px-4 font-black text-sky-600">Global</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-semibold text-gray-700">Member Pricing</td>
                  <td className="text-center py-3 px-4">—</td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-semibold text-gray-700">Priority Support</td>
                  <td className="text-center py-3 px-4">—</td>
                  <td className="text-center py-3 px-4">—</td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-semibold text-gray-700">Referral Rewards</td>
                  <td className="text-center py-3 px-4">—</td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-semibold text-gray-700">Private Events</td>
                  <td className="text-center py-3 px-4">—</td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-700">Concierge Service</td>
                  <td className="text-center py-3 px-4">—</td>
                  <td className="text-center py-3 px-4">—</td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                  <td className="text-center py-3 px-4"><CheckCircle className="w-5 h-5 text-sky-600 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6" style={{
        background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)'
      }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Ready to Travel with Us?
          </h2>
          <p className="text-xl text-white mb-12 opacity-95 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Join thousands of explorers in the Forever Young community. Start with a free membership and upgrade when you're ready.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
              style={{
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}
            >
              Start Free Membership
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10"
            >
              Browse All Tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Membership