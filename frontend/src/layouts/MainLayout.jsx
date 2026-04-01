import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SubscribePopup from '../components/SubscribePopup'
import useReveal from '../hooks/useReveal'

const MainLayout = () => {
  const location = useLocation()
  useReveal() // global scroll-reveal on all pages

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <SubscribePopup />
      <Footer />
    </div>
  )
}

export default MainLayout
