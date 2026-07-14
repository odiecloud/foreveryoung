import React, { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SubdomainTourDetail from './SubdomainTourDetail'
import ProtectedRoute from '../../components/ProtectedRoute'
import SubdomainNav from './SubdomainNav'
import Login from '../Login'
import Register from '../Register'
import UserDashboard from '../UserDashboard'

const PAGE_MAP = {
  // ── Continent pages ──────────────────────────────────────────────
  'africa':         lazy(() => import('./africa/Africa')),
  'caribbean':      lazy(() => import('./caribbean/Caribbean')),
  'europe':         lazy(() => import('./europe/Europe')),
  'asia':           lazy(() => import('./asia/Asia')),
  'north-america':  lazy(() => import('./north-america/NorthAmerica')),
  'south-america':  lazy(() => import('./south-america/SouthAmerica')),
  'central-america': lazy(() => import('./central-america/CentralAmerica')),
  'oceania':        lazy(() => import('./oceania/Oceania')),
  'middle-east':    lazy(() => import('./middle-east/MiddleEast')),

  // ── African country pages (slugs match DB: visit-XX) ─────────────
  'visit-rw': lazy(() => import('./africa/rwanda')),
  'visit-ke': lazy(() => import('./africa/kenya')),
  'visit-tz': lazy(() => import('./africa/tanzania')),
  'visit-gh': lazy(() => import('./africa/ghana')),
  'visit-za': lazy(() => import('./africa/south-africa')),
  'visit-ma': lazy(() => import('./africa/morocco')),
  'visit-ug': lazy(() => import('./africa/uganda')),
  'visit-ng': lazy(() => import('./africa/nigeria')),
  'visit-eg': lazy(() => import('./africa/egypt')),
  'discover-ca': lazy(() => import('./north-america/canada')),
  'discover-us': lazy(() => import('./north-america/usa')),
}

const LABEL_MAP = {
  africa:            'Africa',
  caribbean:         'The Caribbean',
  europe:            'Europe',
  asia:              'Asia',
  'north-america':   'North America',
  'south-america':   'South America',
  'central-america': 'Central America',
  oceania:           'Oceania',
  'middle-east':     'The Middle East',
  'visit-rw':       'Rwanda',
  'visit-ke':       'Kenya',
  'visit-tz':       'Tanzania',
  'visit-gh':       'Ghana',
  'visit-za':       'South Africa',
  'visit-ma':       'Morocco',
  'visit-ug':       'Uganda',
  'visit-ng':       'Nigeria',
  'visit-eg':       'Egypt',
  'discover-ca':    'Canada',
  'discover-us':    'United States',
}

const Loader = () => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    height: '100vh', flexDirection: 'column', gap: '20px',
    background: 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)',
    fontFamily: "'Inter', system-ui, sans-serif",
  }}>
    <div style={{
      width: '48px', height: '48px',
      border: '4px solid rgba(255,255,255,0.2)',
      borderTop: '4px solid white',
      borderRadius: '50%',
      animation: 'sd-spin 0.75s linear infinite',
    }} />
    <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', fontWeight: 600, margin: 0 }}>
      Loading experience…
    </p>
    <style>{`@keyframes sd-spin { to { transform: rotate(360deg) } }`}</style>
  </div>
)

const SubdomainRouter = ({ subdomain }) => {
  const label = LABEL_MAP[subdomain] || subdomain
  const Component = PAGE_MAP[subdomain]

  if (!Component) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: '100vh', flexDirection: 'column', gap: '16px',
        background: '#0c1f32', fontFamily: "'Inter', system-ui, sans-serif",
      }}>
        <h1 style={{ color: 'white', fontSize: '1.6rem', fontWeight: 900, margin: 0 }}>Page Not Found</h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', margin: 0 }}>Unknown subdomain: <code style={{ color: '#7dd3fc' }}>{subdomain}</code></p>
        <a href="https://iforeveryoungtours.com" style={{ color: '#7dd3fc', fontSize: '0.9rem', marginTop: '8px' }}>
          ← Return to main site
        </a>
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/" element={
        <Suspense fallback={<Loader />}><Component /></Suspense>
      } />
      <Route path="/tour/:tourId" element={
        <Suspense fallback={<Loader />}><SubdomainTourDetail subdomain={subdomain} /></Suspense>
      } />

      {/* ── Auth ── */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ── Dashboard ── */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <UserDashboard />
        </ProtectedRoute>
      } />

      {/* Redirect admins who land on /admin/dashboard back to /dashboard */}
      <Route path="/admin/dashboard" element={<Navigate to="/dashboard" replace />} />

      <Route path="*" element={
        <Suspense fallback={<Loader />}><Component /></Suspense>
      } />
    </Routes>
  )
}

export default SubdomainRouter
