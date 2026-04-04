import React, { useState, useEffect } from 'react'

const messages = [
  {
    full: 'Explore amazing tours coming to Africa next season!',
    short: 'Africa tours coming soon!'
  },
  {
    full: 'Join thousands of travelers on premium curated experiences.',
    short: 'Join premium travel experiences.'
  },
  {
    full: 'Book your adventure today and unlock exclusive member benefits.',
    short: 'Book now. Unlock member benefits.'
  },
  {
    full: 'Limited spots available — secure your journey now.',
    short: 'Limited spots — book now!'
  }
]

const Topbar = () => {
  const [visible, setVisible] = useState(true)
  const [messageIndex, setMessageIndex] = useState(0)
  const [isSmall, setIsSmall] = useState(window.innerWidth < 480)

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % messages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY < 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => setIsSmall(window.innerWidth < 480)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const msg = isSmall ? messages[messageIndex].short : messages[messageIndex].full

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1001,
        height: '32px',
        background: 'linear-gradient(90deg, #0d2438 0%, #081827 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease',
        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none'
      }}
    >
      <p
        key={messageIndex}
        style={{
          color: 'white',
          fontSize: isSmall ? '0.72rem' : '0.82rem',
          fontWeight: 600,
          fontFamily: "'Inter', system-ui, sans-serif",
          margin: 0,
          padding: '0 16px',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          maxWidth: '100%',
          animation: 'topbarFade 0.5s ease'
        }}
      >
        {msg}
      </p>
      <style>{`
        @keyframes topbarFade {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default Topbar
