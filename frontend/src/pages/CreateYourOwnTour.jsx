import React from 'react'
import { Link } from 'react-router-dom'

const CreateYourOwnTour = () => {
  return (
    <div>
      <div style={{
        paddingTop: 'calc(7rem + 48px)',
        paddingBottom: '60px',
        paddingLeft: '24px',
        paddingRight: '24px',
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="absolute inset-0 opacity-20">
          <img src="/images/World Landmarks & Travel Inspiration.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <h1 className="text-5xl font-black text-white mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Create Your Own Tour</h1>
          <p className="text-sky-100 font-medium">Design a custom travel experience tailored to your vision, schedule, and preferences.</p>
        </div>
      </div>
      <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="rounded-3xl p-10" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
            <h2 className="text-3xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Let's Build Your Perfect Journey</h2>
            <p className="text-gray-600 font-medium mb-8 leading-relaxed">Tell us your destination, dates, group size, and travel style—our team will propose a structured plan that matches your vision.</p>
            <div className="rounded-2xl p-8 mb-8 space-y-4" style={{ background: '#f0f9ff', border: '1px solid rgba(14,165,233,0.15)' }}>
              <h3 className="text-xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>What We Need From You</h3>
              {[
                { n: 1, label: 'Destination', q: 'Where would you like to go?' },
                { n: 2, label: 'Dates', q: 'When are you looking to travel?' },
                { n: 3, label: 'Group Size', q: 'How many travelers?' },
                { n: 4, label: 'Travel Style', q: 'Adventure, culture, luxury, or mixed?' },
                { n: 5, label: 'Budget', q: "What's your approximate budget range?" }
              ].map(item => (
                <div key={item.n} className="flex gap-3">
                  <span className="text-sky-500 font-black">{item.n}.</span>
                  <span className="text-gray-700 font-medium"><strong>{item.label}:</strong> {item.q}</span>
                </div>
              ))}
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>Start Planning</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateYourOwnTour
