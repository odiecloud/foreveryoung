import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ConvexProvider, ConvexReactClient } from 'convex/react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider } from './context/AuthContext'
import { DataCacheProvider } from './context/DataCacheContext'
import { SubscribeProvider } from './context/SubscribeContext'
import MainLayout from './layouts/MainLayout'
import ProtectedRoute from './components/ProtectedRoute'

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL)
import Home from './pages/Home'
import Solutions from './pages/Solutions'
import Tours from './pages/Tours'
import TourDetail from './pages/TourDetail'
import Travel from './pages/Travel'
import Calendar from './pages/Calendar'
import Membership from './pages/Membership'
import Shop from './pages/Shop'
import About from './pages/About'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import Resources from './pages/Resources'
import CreateYourOwnTour from './pages/CreateYourOwnTour'
import BecomeAnAdvisor from './pages/BecomeAnAdvisor'
import Opportunities from './pages/Opportunities'
import Login from './pages/Login'
import Register from './pages/Register'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Disclaimers from './pages/Disclaimers'
import AdminDashboard from './pages/Admin/Dashboard'
import UserDashboard from './pages/User/UserDashboard'
import Africa from './pages/subdomains/africa/Africa'
import Rwanda from './pages/subdomains/africa/rwanda/index'
import Kenya from './pages/subdomains/africa/kenya/index'

// Scroll to top component
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}


function App() {
  return (
    <ConvexProvider client={convex}>
      <AuthProvider>
        <DataCacheProvider>
          <SubscribeProvider>
            <BrowserRouter>
            <ScrollToTop />
            <ToastContainer
              position="top-right"
              autoClose={4000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/solutions" element={<Solutions />} />
                <Route path="/tours" element={<Tours />} />
                <Route path="/tour/:tourId" element={<TourDetail />} />
                <Route path="/travel" element={<Travel />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/membership" element={<Membership />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/create-your-own-tour" element={<CreateYourOwnTour />} />
                <Route path="/become-an-advisor" element={<BecomeAnAdvisor />} />
                <Route path="/become-a-partner" element={<BecomeAnAdvisor />} />
                <Route path="/opportunities" element={<Opportunities />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/disclaimers" element={<Disclaimers />} />
              </Route>
              {/* Dashboard — no navbar/footer */}
              <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
              {/* Admin Dashboard */}
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              {/* SUBDOMAIN PAGES — no navbar, own layout */}
              <Route path="/subdomains/africa" element={<Africa />} />
              <Route path="/subdomains/africa/rwanda" element={<Rwanda />} />
              <Route path="/subdomains/africa/kenya" element={<Kenya />} />
            </Routes>
          </BrowserRouter>
        </SubscribeProvider>
        </DataCacheProvider>
      </AuthProvider>
    </ConvexProvider>
  )
}

export default App
