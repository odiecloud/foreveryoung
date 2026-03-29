import React from 'react'

const Blog = () => {
  return (
    <div>
      <div style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '20px', paddingLeft: '24px', paddingRight: '24px', background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '60px' }}>
          <h1 className="text-5xl font-black text-white mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Blog</h1>
          <p className="text-sky-100 text-lg font-medium">Travel stories, tips, and insights from Forever Young Tours.</p>
        </div>
      </div>
      <div className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="rounded-3xl p-12 text-center" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
            <p className="text-gray-600 text-lg mb-6 font-semibold">More blog posts coming soon...</p>
            <a href="/contact" className="inline-flex items-center gap-2 py-3 px-6 rounded-full text-white font-bold transition-all hover:shadow-lg" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>Subscribe for Updates</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blog
