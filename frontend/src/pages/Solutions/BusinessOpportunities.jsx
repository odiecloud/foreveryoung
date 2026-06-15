import React from 'react'
import { HiUsers, HiChartBar, HiInformationCircle, HiCurrencyDollar, HiOfficeBuilding } from 'react-icons/hi'
import { HiRocketLaunch, HiUser} from 'react-icons/hi2'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const BusinessOpportunities = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: FONT }}>
      {/* HERO SECTION */}
      <section
        className="text-white text-center animate-fade-in"
        style={{
          paddingTop: 'calc(7rem + 48px)',
          paddingBottom: '80px',
          paddingLeft: '24px',
          paddingRight: '24px',
          backgroundImage: 'url(/images/Business%20Opportunities.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(12, 74, 110, 0.5)' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Business Opportunities</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Join as an AAL Channel Partner and build a thriving business with Forever Young Tours
          </p>
        </div>
      </section>

      {/* INFO CARDS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiInformationCircle size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>About AAL (An Affiliate Life)</h2>
            <p className="text-gray-600">An Affiliate Life is our comprehensive partner program designed to empower entrepreneurs and travel enthusiasts to build sustainable income.</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiCurrencyDollar size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Commission Model</h2>
            <p className="text-gray-600">Earn competitive commissions on bookings, referrals, and membership sales. Scale your income as your network grows.</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiRocketLaunch size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Growth Pathways</h2>
            <p className="text-gray-600">Multiple ways to grow your income and impact as you progress through the program.</p>
          </div>
        </div>
      </section>

      {/* INCOME PATHWAYS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-10" style={{ fontFamily: FONT }}>Income Pathways</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-6 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
              <HiChartBar size={32} style={{ color: '#000000', marginBottom: '8px' }} />
              <div className="font-bold text-lg mb-1">Advisor</div>
              <div className="text-gray-700 text-sm">Entry-level partner earning base commissions</div>
            </div>
            <div className="card p-6 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
              <HiUsers size={32} style={{ color: '#000000', marginBottom: '8px' }} />
              <div className="font-bold text-lg mb-1">Senior</div>
              <div className="text-gray-700 text-sm">Mid-tier with higher commissions and team bonuses</div>
            </div>
            <div className="card p-6 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
              <HiUser size={32} style={{ color: '#000000', marginBottom: '8px' }} />
              <div className="font-bold text-lg mb-1">Executive</div>
              <div className="text-gray-700 text-sm">Top-tier with premium benefits and strategic partnerships</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>
            Ready to Start?
          </h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>
            Become a Forever Young Tours Channel Partner and unlock new business opportunities today.
          </p>
          <a
            href="/register"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            Start Today
          </a>
        </div>
      </section>

      {/* CONTACT FORM */}
      <OpportunityForm type="Business Opportunities" title="Start Your Business Journey" />
    </div>
  )
}

export default BusinessOpportunities
