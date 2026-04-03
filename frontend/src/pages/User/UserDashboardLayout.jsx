import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { Menu, X, Calendar, Package, LogOut, Settings } from 'lucide-react'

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

  const SidebarContent = () => (
    <>
      {/* LOGO */}
      <div style={{ marginBottom: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 900, color: 'white', fontFamily: FONT, letterSpacing: '-0.02em', marginBottom: '4px' }}>
            My Dashboard
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', fontFamily: FONT }}>Forever Young Tours</p>
        </div>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.7)', padding: '4px' }}
        >
          <X style={{ width: '20px', height: '20px' }} />
        </button>
      </div>

      {/* USER INFO */}
      <div style={{ background: 'rgba(255,255,255,0.1)', padding: '14px', borderRadius: '10px', marginBottom: '28px', border: '1px solid rgba(255,255,255,0.15)' }}>
        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '3px', fontFamily: FONT }}>Logged in as</p>
        <p style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem', fontFamily: FONT }}>
          {user?.firstName} {user?.lastName}
        </p>
        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', marginTop: '3px', fontFamily: FONT, wordBreak: 'break-all' }}>
          {user?.email}
        </p>
      </div>

      {/* NAVIGATION */}
      <nav style={{ flex: 1 }}>
        {tabs.map(tab => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setSidebarOpen(false) }}
              style={{
                width: '100%', padding: '11px 14px', marginBottom: '6px',
                background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                border: 'none', borderRadius: '8px', color: 'white',
                textAlign: 'left', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '10px',
                fontSize: '0.9rem', fontWeight: isActive ? 700 : 500,
                transition: 'all 0.2s', fontFamily: FONT,
                borderLeft: isActive ? '3px solid #7dd3fc' : '3px solid transparent'
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
            >
              <Icon style={{ width: '18px', height: '18px', flexShrink: 0 }} />
              {tab.label}
            </button>
          )
        })}
      </nav>

      {/* LOGOUT */}
      <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.15)', marginTop: '20px' }}>
        <button
          onClick={handleLogout}
          style={{
            width: '100%', padding: '11px 14px',
            background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '8px', color: 'white', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '10px',
            fontSize: '0.9rem', fontWeight: 500, fontFamily: FONT, transition: 'all 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
        >
          <LogOut style={{ width: '18px', height: '18px', flexShrink: 0 }} />
          Logout
        </button>
      </div>
    </>
  )

  return (
    <>
      <style>{`
        .dashboard-sidebar {
          width: 260px;
          background: linear-gradient(180deg, #0c4a6e 0%, #0369a1 100%);
          padding: 24px 20px;
          position: fixed;
          top: 0; left: 0; bottom: 0;
          overflow-y: auto;
          z-index: 200;
          display: flex;
          flex-direction: column;
          box-shadow: 4px 0 20px rgba(12,74,110,0.15);
          transition: transform 0.3s ease;
        }
        .dashboard-main {
          margin-left: 260px;
          flex: 1;
          padding: 24px;
          min-height: 100vh;
          background: #f0f9ff;
        }
        .dashboard-topbar {
          display: none;
        }
        /* Tablet and below */
        @media (max-width: 1024px) {
          .dashboard-sidebar {
            transform: translateX(-100%);
          }
          .dashboard-sidebar.open {
            transform: translateX(0);
          }
          .dashboard-main {
            margin-left: 0;
            padding: 16px;
          }
          .dashboard-topbar {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            background: linear-gradient(135deg, #0c4a6e, #0369a1);
            position: sticky;
            top: 0;
            z-index: 100;
          }
          .dashboard-overlay {
            display: block;
          }
        }
        @media (min-width: 1025px) {
          .dashboard-overlay { display: none !important; }
        }
        @media (max-width: 640px) {
          .dashboard-main { padding: 12px; }
        }
      `}</style>

      <div style={{ display: 'flex', minHeight: '100vh', background: '#f0f9ff' }}>

        {/* MOBILE OVERLAY */}
        {sidebarOpen && (
          <div
            className="dashboard-overlay"
            onClick={() => setSidebarOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 199 }}
          />
        )}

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
