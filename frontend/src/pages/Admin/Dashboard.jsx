import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useBookings, useTours, useUsers } from '../../hooks/useConvex'
import AdminLayout from '../../layouts/AdminLayout'
import TourManagement from './TourManagement'
import BookingManagement from './BookingManagement'
import BlogManagement from './BlogManagement'
import SystemStats from './SystemStats'
import AdminSettings from './AdminSettings'
import Analytics from './Analytics'
import Users from './Users'
import Countries from './Countries'
import Regions from './Regions'
import Store from './Store'
import SubscriptionLeads from './SubscriptionLeads'
import ReviewsManagement from './ReviewsManagement'
import {
  LayoutDashboard, TrendingUp, Map, Calendar, BookOpen, Settings2,
  LogOut, Menu, X, Users as UsersIcon, Globe, MapPin, ShoppingBag,
  Bell, ChevronRight, Plane, Mail, Star
} from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const NAV_GROUPS = [
  {
    label: 'OVERVIEW',
    items: [
      { id: 'dashboard', label: 'Dashboard',  icon: LayoutDashboard },
      { id: 'analytics', label: 'Analytics',  icon: TrendingUp },
    ]
  },
  {
    label: 'MANAGEMENT',
    items: [
      { id: 'tours',     label: 'Tours',      icon: Map,         badgeKey: 'tours' },
      { id: 'bookings',  label: 'Bookings',   icon: Calendar,    badgeKey: 'pending' },
      { id: 'users',     label: 'Users',      icon: UsersIcon,   badgeKey: 'users' },
      { id: 'leads',     label: 'Leads',      icon: Mail },
    ]
  },
  {
    label: 'CONTENT',
    items: [
      { id: 'blogs',     label: 'Blog',       icon: BookOpen },
      { id: 'store',     label: 'Store',      icon: ShoppingBag },
      { id: 'reviews',   label: 'Reviews',    icon: Star,        badgeKey: 'reviews' },
    ]
  },
  {
    label: 'DESTINATIONS',
    items: [
      { id: 'countries', label: 'Countries',  icon: Globe },
      { id: 'regions',   label: 'Regions',    icon: MapPin },
    ]
  },
  {
    label: 'SYSTEM',
    items: [
      { id: 'settings',  label: 'Settings',   icon: Settings2 },
    ]
  },
]

const PAGE_TITLES = {
  dashboard: 'Dashboard Overview',
  analytics: 'Revenue Analytics',
  tours: 'Tour Management',
  bookings: 'Booking Management',
  users: 'User Management',
  leads: 'Subscription Leads',
  reviews: 'Tour Reviews',
  blogs: 'Blog Management',
  store: 'Store Management',
  countries: 'Countries',
  regions: 'Regions',
  settings: 'Settings',
}

const Dashboard = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [activeTab, setActiveTab] = useState(() => searchParams.get('tab') || 'dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [pageKey, setPageKey] = useState(0)

  useEffect(() => {
    const tab = searchParams.get('tab')
    if (tab) setActiveTab(tab)
  }, [searchParams])

  const bookingsRaw = useBookings(undefined) ?? []
  const toursRaw    = useTours()             ?? []
  const usersRaw    = useUsers()             ?? []
  const bookings    = useMemo(() => bookingsRaw, [bookingsRaw])

  const badges = useMemo(() => ({
    pending: bookingsRaw.filter(b => b.status === 'pending').length,
    tours:   toursRaw.length,
    users:   usersRaw.length,
  }), [bookingsRaw, toursRaw, usersRaw])

  useEffect(() => {
    if (!user || (user.role !== 'super_admin' && user.role !== 'admin')) {
      navigate('/', { replace: true })
    }
  }, [user, navigate])

  if (!user || (user.role !== 'super_admin' && user.role !== 'admin')) return null

  const handleTabClick = useCallback((id) => {
    setActiveTab(id)
    setPageKey(k => k + 1)
    setSidebarOpen(false)
  }, [])

  const handleLogout = useCallback(() => {
    logout()
    window.location.href = '/'
  }, [logout])

  const initials = `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase()

  return (
    <AdminLayout>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        * { box-sizing: border-box; }

        /* ── SIDEBAR ── */
        .fyt-sidebar {
          width: 272px;
          background: #0f172a;
          position: fixed; top: 0; left: 0; bottom: 0;
          display: flex; flex-direction: column;
          z-index: 400;
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
          border-right: 1px solid rgba(255,255,255,0.06);
        }
        .fyt-sidebar-inner {
          flex: 1; overflow-y: auto; padding: 0 0 16px;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.08) transparent;
        }
        .fyt-sidebar-inner::-webkit-scrollbar { width: 4px; }
        .fyt-sidebar-inner::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }

        /* ── MAIN ── */
        .fyt-main {
          margin-left: 272px;
          width: calc(100% - 272px);
          min-height: 100vh;
          background: #f1f5f9;
          display: flex; flex-direction: column;
          transition: margin-left 0.35s, width 0.35s;
          transition-timing-function: cubic-bezier(0.4,0,0.2,1);
          overflow-x: hidden;
        }
        .fyt-topbar {
          position: sticky; top: 0; z-index: 100;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid #e2e8f0;
          padding: 0 28px;
          height: 64px;
          display: flex; align-items: center; gap: 16px;
        }
        .fyt-content {
          flex: 1; padding: 32px 28px;
          animation: fyt-page-in 0.3s cubic-bezier(0.4,0,0.2,1) both;
        }
        @keyframes fyt-page-in {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── NAV ITEMS ── */
        .fyt-nav-btn {
          width: 100%; padding: 10px 16px 10px 20px;
          background: transparent;
          border: none; border-left: 3px solid transparent;
          display: flex; align-items: center; gap: 11px;
          color: rgba(255,255,255,0.55);
          font-size: 0.875rem; font-weight: 500;
          cursor: pointer; text-align: left;
          transition: all 0.18s ease;
          font-family: ${FONT};
          border-radius: 0 8px 8px 0;
          margin-right: 12px;
        }
        .fyt-nav-btn:hover {
          background: rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.9);
        }
        .fyt-nav-btn.active {
          background: linear-gradient(90deg, rgba(56,189,248,0.18) 0%, rgba(56,189,248,0.06) 100%);
          border-left-color: #38bdf8;
          color: #e0f2fe;
          font-weight: 700;
        }
        .fyt-nav-btn.active svg { color: #38bdf8 !important; }

        /* badge pulse */
        .fyt-badge {
          min-width: 20px; height: 20px; padding: 0 6px;
          background: #ef4444; color: white;
          font-size: 0.7rem; font-weight: 800;
          border-radius: 10px; margin-left: auto;
          display: flex; align-items: center; justify-content: center;
          animation: fyt-badge-pulse 2s infinite;
        }
        @keyframes fyt-badge-pulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,0.4); }
          50%      { box-shadow: 0 0 0 5px rgba(239,68,68,0); }
        }

        /* stat cards */
        .fyt-stat-card {
          background: white; border-radius: 16px;
          padding: 24px; border: 1px solid #e2e8f0;
          transition: all 0.22s ease;
          animation: fyt-page-in 0.35s both;
        }
        .fyt-stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(0,0,0,0.08);
        }

        /* mobile */
        .fyt-overlay {
          display: none; position: fixed; inset: 0;
          background: rgba(0,0,0,0.55); backdrop-filter: blur(3px);
          z-index: 399; transition: opacity 0.3s;
        }
        .fyt-mobile-menu-btn { display: none; }
        @media (max-width: 1024px) {
          .fyt-sidebar { transform: translateX(-100%); }
          .fyt-sidebar.open { transform: translateX(0); }
          .fyt-main { margin-left: 0 !important; width: 100% !important; }
          .fyt-overlay { display: block; }
          .fyt-mobile-menu-btn { display: flex; }
          .fyt-content { padding: 20px 16px; }
          .fyt-topbar { padding: 0 16px; }
        }
      `}</style>

      <div style={{ display: 'flex', minHeight: '100vh', fontFamily: FONT, width: '100%', position: 'relative' }}>

        {/* ── OVERLAY (mobile) ── */}
        <div className="fyt-overlay"
          style={{ opacity: sidebarOpen ? 1 : 0, pointerEvents: sidebarOpen ? 'all' : 'none' }}
          onClick={() => setSidebarOpen(false)}
        />

        {/* ══════════ SIDEBAR ══════════ */}
        <aside className={`fyt-sidebar${sidebarOpen ? ' open' : ''}`}>

          {/* BRAND */}
          <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Plane size={18} style={{ color: 'white' }} />
              </div>
              <div>
                <div style={{ color: 'white', fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.02em', lineHeight: 1 }}>FYT Admin</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', marginTop: '2px' }}>Forever Young Tours</div>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="fyt-mobile-menu-btn"
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', padding: '4px' }}>
              <X size={18} />
            </button>
          </div>

          <div className="fyt-sidebar-inner">
            {/* NAV GROUPS */}
            {NAV_GROUPS.map(group => (
              <div key={group.label} style={{ marginTop: '20px' }}>
                <div style={{ padding: '0 20px 6px', fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.1em' }}>
                  {group.label}
                </div>
                {group.items.map(item => {
                  const Icon = item.icon
                  const isActive = activeTab === item.id
                  const badgeCount = item.badgeKey ? badges[item.badgeKey] : 0
                  return (
                    <button key={item.id} className={`fyt-nav-btn${isActive ? ' active' : ''}`}
                      onClick={() => handleTabClick(item.id)}>
                      <Icon size={17} style={{ flexShrink: 0 }} />
                      <span style={{ flex: 1 }}>{item.label}</span>
                      {badgeCount > 0 && item.badgeKey === 'pending' && (
                        <span className="fyt-badge">{badgeCount}</span>
                      )}
                      {isActive && <ChevronRight size={14} style={{ color: '#38bdf8', opacity: 0.7 }} />}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>

          {/* USER FOOTER */}
          <div style={{ padding: '12px 16px 16px', borderTop: '1px solid rgba(255,255,255,0.07)', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', marginBottom: '8px', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '9px', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ color: 'white', fontSize: '0.8rem', fontWeight: 800 }}>{initials}</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ color: 'white', fontWeight: 700, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.firstName} {user.lastName}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.38)', fontSize: '0.7rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.role?.replace('_', ' ')}
                </div>
              </div>
            </div>
            <button onClick={handleLogout}
              style={{ width: '100%', padding: '9px 12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', color: '#fca5a5', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.83rem', fontWeight: 600, fontFamily: FONT, transition: 'all 0.18s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.2)'; e.currentTarget.style.color = '#fee2e2' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; e.currentTarget.style.color = '#fca5a5' }}>
              <LogOut size={15} /> Sign Out
            </button>
          </div>
        </aside>

        {/* ══════════ MAIN AREA ══════════ */}
        <div className="fyt-main">

          {/* TOP BAR */}
          <header className="fyt-topbar">
            <button onClick={() => setSidebarOpen(s => !s)} className="fyt-mobile-menu-btn"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: '6px', borderRadius: '6px', display: 'none', alignItems: 'center' }}>
              <Menu size={22} />
            </button>

            {/* breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1 }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 500 }}>Admin</span>
              <ChevronRight size={14} style={{ color: '#cbd5e1' }} />
              <span style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: 700 }}>
                {PAGE_TITLES[activeTab] || activeTab}
              </span>
            </div>

            {/* right side */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {/* notification bell */}
              <div style={{ position: 'relative' }}>
                <button style={{ background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: '8px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <Bell size={16} style={{ color: '#64748b' }} />
                </button>
                {badges.pending > 0 && (
                  <span style={{ position: 'absolute', top: '-5px', right: '-5px', width: '16px', height: '16px', background: '#ef4444', borderRadius: '50%', fontSize: '0.6rem', fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid white' }}>
                    {badges.pending}
                  </span>
                )}
              </div>

              {/* user chip */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px 6px 8px', background: '#f1f5f9', borderRadius: '10px', border: '1px solid #e2e8f0', cursor: 'pointer' }}
                onClick={() => handleTabClick('settings')}>
                <div style={{ width: '26px', height: '26px', borderRadius: '6px', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: 'white', fontSize: '0.65rem', fontWeight: 800 }}>{initials}</span>
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#334155' }}>{user.firstName}</span>
              </div>
            </div>
          </header>

          {/* PAGE CONTENT */}
          <main className="fyt-content" key={pageKey}>
            {activeTab === 'dashboard'  && <SystemStats bookings={bookings} user={user} onNavigate={handleTabClick} />}
            {activeTab === 'analytics'  && <Analytics />}
            {activeTab === 'tours'      && <TourManagement />}
            {activeTab === 'bookings'   && <BookingManagement />}
            {activeTab === 'users'      && <Users />}
            {activeTab === 'leads'      && <SubscriptionLeads />}
            {activeTab === 'blogs'      && <BlogManagement />}
            {activeTab === 'reviews'    && <ReviewsManagement />}
            {activeTab === 'store'      && <Store />}
            {activeTab === 'countries'  && <Countries />}
            {activeTab === 'regions'    && <Regions />}
            {activeTab === 'settings'   && <AdminSettings />}
          </main>
        </div>
      </div>
    </AdminLayout>
  )
}

export default Dashboard
