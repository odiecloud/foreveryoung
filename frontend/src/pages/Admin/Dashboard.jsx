import React, { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useBookings } from '../../hooks/useConvex'
import AdminLayout from '../../layouts/AdminLayout'
import TourManagement from './TourManagement'
import BookingManagement from './BookingManagement'
import SystemStats from './SystemStats'
import { BarChart3, Calendar, Package, Settings, LogOut, Menu, X } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const Dashboard = () => {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const bookings = useBookings() ?? []

  if (!user || user.role !== 'super_admin') {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '16px', fontFamily: FONT }}>
            Access Denied
          </h1>
          <p style={{ color: '#587089', marginBottom: '24px', fontFamily: FONT }}>You don't have permission to access this dashboard.</p>
          <a href="/" style={{ display: 'inline-block', padding: '12px 24px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontFamily: FONT }}>
            Go Home
          </a>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'tours', label: 'Tour Management', icon: Package },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  const handleTabClick = (id) => {
    setActiveTab(id)
    setSidebarOpen(false) // close sidebar on mobile after selection
  }

  const SidebarContent = () => (
    <>
      {/* LOGO */}
      <div style={{ marginBottom: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 900, color: 'white', fontFamily: FONT, letterSpacing: '-0.02em', marginBottom: '4px' }}>
            FYT Admin
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', fontFamily: FONT }}>Forever Young Tours</p>
        </div>
        {/* Close button on mobile */}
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
          {user.firstName} {user.lastName}
        </p>
        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', marginTop: '3px', fontFamily: FONT, wordBreak: 'break-all' }}>
          {user.email}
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
              onClick={() => handleTabClick(tab.id)}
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
          onClick={() => { logout(); window.location.href = '/' }}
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
    <AdminLayout>
      <style>{`
        .admin-sidebar {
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
        .admin-main {
          margin-left: 260px;
          flex: 1;
          padding: 24px;
          min-height: 100vh;
          background: #f0f9ff;
        }
        .admin-topbar {
          display: none;
        }
        /* Tablet and below */
        @media (max-width: 1024px) {
          .admin-sidebar {
            transform: translateX(-100%);
          }
          .admin-sidebar.open {
            transform: translateX(0);
          }
          .admin-main {
            margin-left: 0;
            padding: 16px;
          }
          .admin-topbar {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            background: linear-gradient(135deg, #0c4a6e, #0369a1);
            position: sticky;
            top: 0;
            z-index: 100;
          }
          .admin-overlay {
            display: block;
          }
        }
        @media (min-width: 1025px) {
          .admin-overlay { display: none !important; }
        }
        @media (max-width: 640px) {
          .admin-main { padding: 12px; }
        }
      `}</style>

      <div style={{ display: 'flex', minHeight: '100vh', background: '#f0f9ff' }}>

        {/* MOBILE OVERLAY */}
        {sidebarOpen && (
          <div
            className="admin-overlay"
            onClick={() => setSidebarOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 199 }}
          />
        )}

        {/* SIDEBAR */}
        <div className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <SidebarContent />
        </div>

        {/* MAIN CONTENT */}
        <div className="admin-main">
          {/* MOBILE TOPBAR */}
          <div className="admin-topbar">
            <button
              onClick={() => setSidebarOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', padding: '4px', display: 'flex' }}
            >
              <Menu style={{ width: '22px', height: '22px' }} />
            </button>
            <span style={{ color: 'white', fontWeight: 700, fontSize: '1rem', fontFamily: FONT }}>
              FYT Admin — {tabs.find(t => t.id === activeTab)?.label}
            </span>
          </div>

          {/* PAGE CONTENT */}
          <div style={{ paddingTop: '8px' }}>
            {activeTab === 'dashboard' && <SystemStats bookings={bookings} />}
            {activeTab === 'tours' && <TourManagement />}
            {activeTab === 'bookings' && <BookingManagement />}
            {activeTab === 'settings' && (
              <div style={{ padding: '24px', background: 'white', borderRadius: '16px', border: '2px solid rgba(14,165,233,0.12)' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px', fontFamily: FONT }}>Settings</h2>
                <p style={{ color: '#587089', fontFamily: FONT }}>Settings page coming soon...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default Dashboard
