import React from 'react'

const Press = () => {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '20px' }}>Press & Media</h1>
      <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '40px' }}>
        Latest news, press releases, and media resources about Forever Young Tours
      </p>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '20px' }}>Recent Press Releases</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
          {[
            {
              title: 'FYT Launches Expanded Operations in East Africa',
              date: 'March 2024',
              excerpt: 'Forever Young Tours announces major expansion across Kenya and Tanzania...',
            },
            {
              title: 'ODIECLOUD Partnership Reaches 50 Active Collaborators',
              date: 'February 2024',
              excerpt: 'The integrated ecosystem continues to grow with new partners joining...',
            },
            {
              title: '10,000 Interns Initiative Reaches Milestone Goals',
              date: 'January 2024',
              excerpt: 'FYT internship program has impacted thousands of young professionals...',
            },
          ].map((press, idx) => (
            <div key={idx} style={{ padding: '20px', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #b3e5fc' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '15px', alignItems: 'start' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>{press.title}</h3>
                  <p style={{ color: '#0ea5e9', fontSize: '0.9rem', marginBottom: '10px', fontWeight: '600' }}>{press.date}</p>
                  <p style={{ color: '#555', lineHeight: '1.6' }}>{press.excerpt}</p>
                </div>
                <button style={{ padding: '8px 16px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, whiteSpace: 'nowrap', alignSelf: 'start' }}>
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '15px' }}>Media Kit</h2>
        <p style={{ color: '#555', marginBottom: '20px', lineHeight: '1.8' }}>
          Download logos, images, and company information for media use.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
          {[
            { label: 'Logo Package', icon: '🎨' },
            { label: 'Brand Guidelines', icon: '📖' },
            { label: 'Executive Photos', icon: '📸' },
            { label: 'Factsheet', icon: '📄' },
          ].map(item => (
            <button key={item.label} style={{ padding: '15px 20px', background: '#f0f9ff', border: '1px solid #b3e5fc', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', color: '#0c1f32', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem' }}>
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '15px' }}>Featured In</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
          {['Travel Magazine', 'Forbes Africa', 'CNN Travel', 'BBC World', 'National Geographic', 'The Guardian'].map(pub => (
            <div key={pub} style={{ padding: '20px', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #b3e5fc', textAlign: 'center', color: '#666', fontWeight: '600' }}>
              {pub}
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '25px', background: '#f0f9ff', borderRadius: '8px', border: '2px solid #0ea5e9', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '15px' }}>Media Inquiries?</h2>
        <p style={{ color: '#555', marginBottom: '20px', lineHeight: '1.8' }}>
          For press inquiries, interview requests, or story ideas, contact our media team.
        </p>
        <button style={{ padding: '12px 30px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '1rem' }}>
          Contact Press Team
        </button>
      </section>
    </div>
  )
}

export default Press
