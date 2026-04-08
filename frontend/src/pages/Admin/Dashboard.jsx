import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useBookings } from '../../hooks/useConvex'
import AdminLayout from '../../layouts/AdminLayout'
import TourManagement from './TourManagement'
import BookingManagement from './BookingManagement'
import BlogManagement from './BlogManagement'
import SystemStats from './SystemStats'
import AdminSettings from './AdminSettings'
import { BarChart3, Calendar, Package, BookOpen, Settings, LogOut, Menu, X } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const Dashboard = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  // Get ALL bookings regardless of status for dashboard stats - memoize to prevent re-fetching
  const bookingsRaw = useBookings(undefined) ?? []
  const bookings = useMemo(() => bookingsRaw, [bookingsRaw])

  // Redirect immediately if user is not authorized, don't render access denied screen
  useEffect(() => {
    if (!user || (user.role !== 'super_admin' && user.role !== 'admin')) {
      navigate('/', { replace: true })
    }
  }, [user, navigate])

  // Don't render anything while redirecting
  if (!user || (user.role !== 'super_admin' && user.role !== 'admin')) {
    return null
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'tours', label: 'Tour Management', icon: Package },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'blogs', label: 'Blog Management', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  const handleTabClick = useCallback((id) => {
    setActiveTab(id)
    setSidebarOpen(false) // close sidebar on mobile after selection
  }, [])

  const handleLogout = useCallback(() => {
    window.location.href = '/'
    logout()
  }, [logout])

  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev)
  }, [])

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false)
  }, [])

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
          onClick={closeSidebar}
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
    <AdminLayout>
      <style>{`
        .admin-sidebar {
          width: 260px;
          background: linear-gradient(180deg, #0c4a6e 0%, #0369a1 100%);
          padding: 24px 20px;
          position: fixed;
          top: 0; left: 0; bottom: 0;
          overflow-y: auto;
          z-index: 300;
          display: flex;
          flex-direction: column;
          box-shadow: 4px 0 24px rgba(12,74,110,0.18);
          transition: transform 0.32s cubic-bezier(0.4,0,0.2,1);
        }
        .admin-main {
          margin-left: 260px;
          flex: 1;
          padding: 28px;
          min-height: 100vh;
          background: #f0f9ff;
          overflow-x: hidden;
        }
        .admin-topbar { display: none; }
        .admin-overlay {
          display: none;
          position: fixed; inset: 0;
          background: rgba(12,31,50,0.45);
          backdrop-filter: blur(2px);
          -webkit-backdrop-filter: blur(2px);
          z-index: 299;
          transition: opacity 0.3s ease;
        }
        @media (max-width: 1024px) {
          .admin-sidebar { transform: translateX(-100%); }
          .admin-sidebar.open { transform: translateX(0); }
          .admin-main { margin-left: 0; padding: 16px; }
          .admin-topbar {
            display: flex; align-items: center; gap: 12px;
            padding: 12px 16px; margin-bottom: 16px;
            background: linear-gradient(135deg, #0c4a6e, #0369a1);
            border-radius: 12px;
          }
          .admin-overlay { display: block; }
        }
        @media (max-width: 640px) {
          .admin-main { padding: 10px; }
          .admin-sidebar { width: min(260px, 85vw); }
        }
      `}</style>

      <div style={{ display: 'flex', minHeight: '100vh', background: '#f0f9ff' }}>

        {/* MOBILE OVERLAY */}
        <div
          className="admin-overlay"
          onClick={closeSidebar}
          style={{ opacity: sidebarOpen ? 1 : 0, pointerEvents: sidebarOpen ? 'all' : 'none' }}
        />

        {/* SIDEBAR */}
        <div className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <SidebarContent />
        </div>

        {/* MAIN CONTENT */}
        <div className="admin-main">
          {/* MOBILE TOPBAR */}
          <div className="admin-topbar">
            <button
              onClick={toggleSidebar}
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
            {activeTab === 'blogs' && <BlogManagement />}
            {activeTab === 'settings' && <AdminSettings />}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default Dashboard
