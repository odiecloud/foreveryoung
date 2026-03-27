import React, { useState, useEffect } from 'react'

const Topbar = () => {
  const [topbarVisible, setTopbarVisible] = useState(true)
  const [messageIndex, setMessageIndex] = useState(0)

  const topbarMessages = [
    'Explore amazing tours coming to Africa next season!',
    'Join thousands of travelers on premium curated experiences.',
    'Book your adventure today and unlock exclusive member benefits.',
    'Limited spots available—secure your journey now.'
  ]

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % topbarMessages.length)
    }, 4000)
    return () => clearInterval(messageInterval)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setTopbarVisible(window.scrollY < 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <style>{`
        .topbar-container {
          min-height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 24px;
        }
        
        .topbar-message-container {
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
        }

        .topbar-message {
          position: absolute;
          white-space: nowrap;
          animation: fadeInOut 4s ease-in-out;
        }

        .topbar-message.hidden {
          display: none;
        }

        @keyframes fadeInOut {
          0% {
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        @media (max-width: 768px) {
          .topbar-container {
            min-height: 28px;
            padding: 0 16px;
          }
          
          .topbar-message-container {
            height: 28px;
            font-size: 0.75rem;
          }
        }
      `}</style>
      
      {topbarVisible && (
        <div className="fixed top-0 left-0 right-0 z-[1001] bg-gradient-to-r from-[#0d2438] to-[#081827]">
          <div className="topbar-container">
            <div className="topbar-message-container">
              {topbarMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`topbar-message text-sm font-semibold text-white transition-opacity duration-500 ${
                    i === messageIndex ? 'opacity-100' : 'opacity-0 hidden'
                  }`}
                >
                  {msg}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Topbar
