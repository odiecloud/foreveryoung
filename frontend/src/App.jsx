import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Solutions from './pages/Solutions'
import Tours from './pages/Tours'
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
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/tours" element={<Tours />} />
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
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
