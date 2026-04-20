import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SubscribePopup from '../components/SubscribePopup'
import useReveal from '../hooks/useReveal'
import { useSubscribe } from '../context/SubscribeContext'

const MainLayout = () => {
  const location = useLocation()
  const { subscription, openPopup } = useSubscribe()
  useReveal() // global scroll-reveal on all pages

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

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
