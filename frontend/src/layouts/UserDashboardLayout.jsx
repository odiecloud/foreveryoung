import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { Menu, X, Calendar, Package, LogOut, Settings, Globe } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const UserDashboardLayout = ({ children, activeTab, setActiveTab }) => {
  const navigate = useNavigate()
  const { user, logout } = useContext(AuthContext)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    window.location.href = '/'
  }

  // Prevent back button
  React.useEffect(() => {
    const handleBackButton = (e) => {
      window.history.forward()
    }
    window.addEventListener('popstate', handleBackButton)
    return () => window.removeEventListener('popstate', handleBackButton)
  }, [])

  const tabs = [
    { id: 'bookings', label: 'My Bookings', icon: Calendar },
    { id: 'browse', label: 'Browse Tours', icon: Package },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  const initials = `${user?.firstName?.[0]||''}${user?.lastName?.[0]||''}`.toUpperCase() || 'U'

  const SidebarContent = () => (
    <>
      {/* LOGO */}
      <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '9px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(14,165,233,0.4)' }}>
            <Globe size={18} style={{ color: 'white' }} />
          </div>
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: 'white', fontFamily: FONT, letterSpacing: '-0.01em' }}>Member Portal</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', fontFamily: FONT }}>Forever Young Travels</div>
          </div>
        </div>
        <button onClick={() => setSidebarOpen(false)} className="lg:hidden"
          style={{ background: 'rgba(255,255,255,0.08)', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.7)', padding: '6px', borderRadius: '6px', display: 'flex' }}>
          <X size={16} />
        </button>
      </div>

      {/* USER AVATAR CARD */}
      <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', padding: '14px', borderRadius: '12px', marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg,#38bdf8,#0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.95rem', color: 'white', flexShrink: 0, letterSpacing: '0.02em' }}>
          {initials}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ color: 'white', fontWeight: 700, fontSize: '0.875rem', fontFamily: FONT, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user?.firstName} {user?.lastName}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', marginTop: '2px', fontFamily: FONT, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user?.email}
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav style={{ flex: 1 }}>
        <div style={{ fontSize: '0.62rem', fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', marginBottom: '8px', paddingLeft: '12px' }}>NAVIGATION</div>
        {tabs.map(tab => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setSidebarOpen(false) }}
              style={{
                width: '100%', padding: '10px 12px', marginBottom: '4px',
                background: isActive ? 'rgba(14,165,233,0.2)' : 'transparent',
                border: 'none', borderRadius: '9px', color: isActive ? 'white' : 'rgba(255,255,255,0.6)',
                textAlign: 'left', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '10px',
                fontSize: '0.875rem', fontWeight: isActive ? 700 : 500,
                transition: 'all 0.18s', fontFamily: FONT,
                borderLeft: isActive ? '3px solid #38bdf8' : '3px solid transparent',
                boxShadow: isActive ? '0 2px 8px rgba(14,165,233,0.15)' : 'none'
              }}
              onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'white' }}}
              onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}}
            >
              <Icon size={16} style={{ flexShrink: 0 }} />
              {tab.label}
            </button>
          )
        })}
      </nav>

      {/* VISIT WEBSITE */}
      <div style={{ paddingBottom: '8px' }}>
        <button onClick={() => navigate('/')}
          style={{ width: '100%', padding: '10px 12px', background: 'rgba(14,165,233,0.08)', border: '1px solid rgba(14,165,233,0.2)', borderRadius: '9px', color: '#7dd3fc', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem', fontWeight: 600, fontFamily: FONT, transition: 'all 0.18s' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.18)'; e.currentTarget.style.color = '#bae6fd' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.08)'; e.currentTarget.style.color = '#7dd3fc' }}>
          <Globe size={16} style={{ flexShrink: 0 }} />
          Visit Website
        </button>
      </div>

      {/* LOGOUT */}
      <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.08)', marginTop: '8px' }}>
        <button onClick={handleLogout}
          style={{ width: '100%', padding: '10px 12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '9px', color: '#fca5a5', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem', fontWeight: 600, fontFamily: FONT, transition: 'all 0.18s' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.2)'; e.currentTarget.style.color = '#fecaca' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; e.currentTarget.style.color = '#fca5a5' }}>
          <LogOut size={16} style={{ flexShrink: 0 }} />
          Sign Out
        </button>
      </div>
    </>
  )

  return (
    <>
      <style>{`
        .dashboard-sidebar {
          width: 260px;
          background: linear-gradient(180deg, #0f172a 0%, #1e3a5f 100%);
          padding: 24px 16px;
          position: fixed;
          top: 0; left: 0; bottom: 0;
          overflow-y: auto;
          z-index: 300;
          display: flex;
          flex-direction: column;
          box-shadow: 4px 0 32px rgba(0,0,0,0.25);
          transition: transform 0.32s cubic-bezier(0.4,0,0.2,1);
        }
        .dashboard-main {
          margin-left: 260px;
          flex: 1;
          padding: 28px 32px;
          min-height: 100vh;
          background: #f8fafc;
          overflow-x: hidden;
        }
        .dashboard-topbar { display: none; }
        .dashboard-overlay {
          display: none;
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(3px);
          -webkit-backdrop-filter: blur(3px);
          z-index: 299;
          transition: opacity 0.3s ease;
        }
        @media (max-width: 1024px) {
          .dashboard-sidebar { transform: translateX(-100%); }
          .dashboard-sidebar.open { transform: translateX(0); }
          .dashboard-main { margin-left: 0; padding: 16px; }
          .dashboard-topbar {
            display: flex; align-items: center; gap: 12px;
            padding: 12px 16px; margin-bottom: 16px;
            background: linear-gradient(135deg, #0f172a, #1e3a5f);
            border-radius: 12px;
          }
          .dashboard-overlay { display: block; }
        }
        @media (max-width: 640px) {
          .dashboard-main { padding: 10px; }
          .dashboard-sidebar { width: min(260px, 85vw); }
        }
      `}</style>

      <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc' }}>

        {/* MOBILE OVERLAY */}
        <div
          className="dashboard-overlay"
          onClick={() => setSidebarOpen(false)}
          style={{ opacity: sidebarOpen ? 1 : 0, pointerEvents: sidebarOpen ? 'all' : 'none' }}
        />

        {/* SIDEBAR */}
        <div className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <SidebarContent />
        </div>

        {/* MAIN CONTENT */}
        <div className="dashboard-main" style={{ flex: 1 }}>
          {/* TOPBAR FOR MOBILE */}
          <div className="dashboard-topbar" style={{ marginBottom: '24px', borderRadius: '8px' }}>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', padding: '4px' }}
            >
              <Menu style={{ width: '24px', height: '24px' }} />
            </button>
            <h1 style={{ fontSize: '1.2rem', fontWeight: 900, color: 'white', fontFamily: FONT, flex: 1 }}>
              {tabs.find(t => t.id === activeTab)?.label || 'Dashboard'}
            </h1>
          </div>

          {children}
        </div>
      </div>
    </>
  )
}

export default UserDashboardLayout
