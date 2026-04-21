import React from 'react'
import { FileText, Image, Award, MessageCircle } from 'lucide-react'

const FONT = "'Inter', system-ui, -apple-system, sans-serif"

const Press = () => {
  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      {/* HERO SECTION */}
      <div style={{ 
        backgroundImage: 'url(/images/bank-phrom-Tzm3Oyu_6sk-unsplash.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        padding: 'clamp(60px, 12vw, 100px) 24px',
        textAlign: 'center',
        marginTop: '80px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(12, 74, 110, 0.4), rgba(12, 74, 110, 0.7))' }}></div>
        <h1 style={{ 
          fontSize: 'clamp(2rem, 6vw, 3.5rem)',
          fontWeight: 900,
          fontFamily: FONT,
          marginBottom: '16px',
          lineHeight: 1.1,
          position: 'relative',
          zIndex: 10
        }}>
          Press & Media
        </h1>
        <p style={{ 
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          fontFamily: FONT,
          fontWeight: 400,
          color: 'rgba(255,255,255,0.9)',
          maxWidth: '700px',
          margin: '0 auto',
          lineHeight: 1.6,
          position: 'relative',
          zIndex: 10
        }}>
          Latest news, press releases, and media resources about Forever Young Tours
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px' }}>

        {/* RECENT PRESS RELEASES */}
        <section style={{ marginBottom: '80px' }}>
          <h2 style={{ 
            fontSize: 'clamp(1.8rem, 4vw, 2.2rem)',
            fontWeight: 900,
            fontFamily: FONT,
            color: '#0c1f32',
            marginBottom: '40px',
            textAlign: 'center'
          }}>
            Recent Press Releases
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            {[
              {
                title: 'FYT Launches Expanded Operations in East Africa',
                date: 'March 2024',
                excerpt: 'Forever Young Tours announces major expansion across Kenya and Tanzania with new lodge partnerships and exclusive experiences.',
                icon: FileText,
              },
              {
                title: 'ODIECLOUD Partnership Reaches 50 Active Collaborators',
                date: 'February 2024',
                excerpt: 'The integrated ecosystem continues to grow with new partners joining the network of innovation and collaboration.',
                icon: Award,
              },
              {
                title: '10,000 Interns Initiative Reaches Milestone Goals',
                date: 'January 2024',
                excerpt: 'FYT internship program has impacted thousands of young professionals with career development and travel experience.',
                icon: MessageCircle,
              },
            ].map((press, idx) => {
              const Icon = press.icon
              return (
                <div key={idx} style={{ 
                  padding: '28px',
                  background: 'white',
                  borderRadius: '14px',
                  border: '2px solid rgba(14,165,233,0.1)',
                  boxShadow: '0 4px 15px rgba(14,165,233,0.08)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#0ea5e9'
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(14,165,233,0.15)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(14,165,233,0.1)'
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(14,165,233,0.08)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}>
                  <div style={{ marginBottom: '16px' }}>
                    <Icon size={32} style={{ color: '#0ea5e9' }} />
                  </div>
                  <h3 style={{ 
                    fontSize: '1.1rem',
                    fontWeight: 800,
                    fontFamily: FONT,
                    color: '#0c1f32',
                    marginBottom: '8px',
                    lineHeight: 1.3
                  }}>
                    {press.title}
                  </h3>
                  <p style={{ 
                    fontSize: '0.85rem',
                    fontFamily: FONT,
                    fontWeight: 600,
                    color: '#0ea5e9',
                    marginBottom: '12px'
                  }}>
                    {press.date}
                  </p>
                  <p style={{ 
                    fontSize: '0.95rem',
                    color: '#587089',
                    lineHeight: 1.6,
                    fontFamily: FONT
                  }}>
                    {press.excerpt}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* MEDIA KIT SECTION */}
        <section style={{ marginBottom: '80px', background: 'white', padding: '48px 32px', borderRadius: '16px', border: '2px solid rgba(14,165,233,0.1)' }}>
          <h2 style={{ 
            fontSize: 'clamp(1.8rem, 4vw, 2.2rem)',
            fontWeight: 900,
            fontFamily: FONT,
            color: '#0c1f32',
            marginBottom: '16px',
            textAlign: 'center'
          }}>
            Media Kit
          </h2>
          <p style={{ 
            color: '#587089',
            marginBottom: '36px',
            lineHeight: 1.8,
            fontFamily: FONT,
            textAlign: 'center',
            maxWidth: '700px',
            margin: '0 auto 36px'
          }}>
            Download our official logos, images, and company information for media use.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
            {[
              { label: 'Logo Package', icon: '🎨' },
              { label: 'Brand Guidelines', icon: '📖' },
              { label: 'Executive Photos', icon: '📸' },
              { label: 'Factsheet', icon: '📄' },
            ].map(item => (
              <button key={item.label} style={{ 
                padding: '20px 24px',
                background: '#f0f9ff',
                border: '2px solid #bae6fd',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 700,
                color: '#0c1f32',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontSize: '0.95rem',
                fontFamily: FONT,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#0ea5e9'
                e.currentTarget.style.color = 'white'
                e.currentTarget.style.borderColor = '#0ea5e9'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#f0f9ff'
                e.currentTarget.style.color = '#0c1f32'
                e.currentTarget.style.borderColor = '#bae6fd'
              }}>
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </section>

        {/* FEATURED IN SECTION */}
        <section style={{ marginBottom: '80px' }}>
          <h2 style={{ 
            fontSize: 'clamp(1.8rem, 4vw, 2.2rem)',
            fontWeight: 900,
            fontFamily: FONT,
            color: '#0c1f32',
            marginBottom: '40px',
            textAlign: 'center'
          }}>
            Featured In
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {['Travel Magazine', 'Forbes Africa', 'CNN Travel', 'BBC World', 'National Geographic', 'The Guardian'].map(pub => (
              <div key={pub} style={{ 
                padding: '24px',
                background: 'white',
                borderRadius: '12px',
                border: '2px solid rgba(14,165,233,0.1)',
                textAlign: 'center',
                color: '#587089',
                fontWeight: 700,
                fontSize: '0.95rem',
                fontFamily: FONT,
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#0ea5e9'
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(14,165,233,0.15)'
                e.currentTarget.style.transform = 'scale(1.05)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(14,165,233,0.1)'
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(14,165,233,0.08)'
                e.currentTarget.style.transform = 'scale(1)'
              }}>
                {pub}
              </div>
            ))}
          </div>
        </section>

        {/* CTA SECTION */}
        <section style={{ 
          padding: '40px 32px',
          background: 'linear-gradient(135deg, #0c4a6e 0%, #0ea5e9 100%)',
          borderRadius: '16px',
          textAlign: 'center'
        }}>
          <h2 style={{ 
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            fontWeight: 900,
            color: 'white',
            marginBottom: '16px',
            fontFamily: FONT
          }}>
            Media Inquiries?
          </h2>
          <p style={{ 
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '28px',
            lineHeight: 1.8,
            fontFamily: FONT,
            maxWidth: '600px',
            margin: '0 auto 28px',
            fontSize: '1rem'
          }}>
            For press inquiries, interview requests, or story ideas, contact our media team.
          </p>
          <button style={{ 
            padding: '14px 40px',
            background: 'white',
            color: '#0ea5e9',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '1rem',
            fontFamily: FONT,
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(0,0,0,0.15)'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)'
          }}>
            Contact Press Team
          </button>
        </section>

      </div>
    </div>
  )
}

export default Press
