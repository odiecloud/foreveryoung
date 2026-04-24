import React, { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SubscribePopup from '../components/SubscribePopup'
import useReveal from '../hooks/useReveal'
import { useSubscribe } from '../context/SubscribeContext'

const MainLayout = () => {
  const location = useLocation()
  const { resetForNewPage, subscription, openPopup } = useSubscribe()
  const prevPathname = useRef(location.pathname)
  useReveal() // global scroll-reveal on all pages

  useEffect(() => {
    window.scrollTo(0, 0)
    
    // Only reset and show popup if we actually navigated to a different page
    if (prevPathname.current !== location.pathname) {
      const timer = setTimeout(() => {
        resetForNewPage()
      }, 1000)
      
      // Update the previous pathname
      prevPathname.current = location.pathname
      
      return () => clearTimeout(timer)
    }
  }, [location.pathname, resetForNewPage])

  // Re-show popup on every page change until the user subscribes
  useEffect(() => {
    if (subscription) return
    const timer = setTimeout(() => openPopup(), 1200)
    return () => clearTimeout(timer)
  }, [location.pathname, subscription])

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
