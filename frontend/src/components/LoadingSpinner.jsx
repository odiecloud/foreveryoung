import React from 'react'

const FONT = "'Inter', system-ui, sans-serif"

const LoadingSpinner = ({ size = 'md', text = 'Loading...', fullHeight = false }) => {
  const sizeMap = {
    sm: { spinner: '32px', ring: '4px' },
    md: { spinner: '48px', ring: '5px' },
    lg: { spinner: '64px', ring: '6px' }
  }

  const config = sizeMap[size] || sizeMap.md
  const spinnerSize = parseInt(config.spinner)
  const ringSize = parseInt(config.ring)

  const containerStyle = fullHeight ? {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #f0f9ff 0%, #f8fafc 100%)',
    zIndex: 500,
    marginTop: '0'
  } : {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '48px 20px',
    zIndex: 500,
    marginTop: '0'
  }

  const spinnerStyle = {
    width: config.spinner,
    height: config.spinner,
    border: `${config.ring} solid rgba(14, 165, 233, 0.1)`,
    borderTop: `${config.ring} solid #0ea5e9`,
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    marginBottom: text ? '20px' : '0px',
  }

  const textStyle = {
    color: '#0c1f32',
    fontSize: size === 'sm' ? '0.9rem' : size === 'lg' ? '1.2rem' : '1rem',
    fontFamily: FONT,
    fontWeight: 600,
    marginTop: '0px',
  }

  return (
    <>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <div style={containerStyle}>
        <div style={spinnerStyle} />
        {text && <p style={textStyle}>{text}</p>}
      </div>
    </>
  )
}

export default LoadingSpinner
