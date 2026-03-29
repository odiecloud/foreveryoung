import React from 'react'

const Resources = () => {
  return (
    <div>
      <div style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '60px', paddingLeft: '24px', paddingRight: '24px', background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 className="text-5xl font-black text-white mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Travel Resources</h1>
          <p className="text-sky-100 text-lg font-medium max-w-2xl">Practical guides, packing lists, cultural etiquette, and destination tips to help you travel with confidence.</p>
        </div>
      </div>
      <div className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Packing Guides', desc: 'Expert packing lists for different destinations and seasons' },
              { title: 'Visa Information', desc: 'Entry requirements and visa guidance for popular destinations' },
              { title: 'Cultural Etiquette', desc: 'Local customs and respectful travel practices' },
              { title: 'Destination Guides', desc: 'Detailed guides to help you explore key destinations' }
            ].map((resource, i) => (
              <div key={i} className="rounded-3xl p-8 transition-all hover:shadow-xl hover:-translate-y-1" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
                <h3 className="text-2xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>{resource.title}</h3>
                <p className="text-gray-600 mb-6 font-medium">{resource.desc}</p>
                <a href="#" className="inline-flex items-center gap-2 py-2.5 px-5 rounded-full text-white font-bold text-sm" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>Learn More</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Resources
