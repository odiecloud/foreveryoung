import React, { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SubscribePopup from '../components/SubscribePopup'
import useReveal from '../hooks/useReveal'
import { useSubscribe } from '../context/SubscribeContext'
const MainLayout = () => {
  const location = useLocation()
  const { resetForNewPage } = useSubscribe()
  const prevPathname = useRef(null)
  useReveal() // global scroll-reveal on all pages

  const normalizedPath = location.pathname.toLowerCase()
  const needsHeaderOffset = [
    '/careers', '/events', '/experiences',
    '/africa', '/asia', '/europe', '/north-america', '/south-america', '/central-america', '/caribbean', '/middle-east', '/oceania',
    '/subdomains/africa', '/subdomains/asia', '/subdomains/europe', '/subdomains/north-america', '/subdomains/south-america', '/subdomains/central-america', '/subdomains/caribbean', '/subdomains/middle-east', '/subdomains/oceania'
  ].some((prefix) =>
    normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
  )

  useEffect(() => {
    window.scrollTo(0, 0)

    // Show popup on every new page navigation except the home page.
    if (prevPathname.current !== location.pathname) {
      prevPathname.current = location.pathname

      if (location.pathname === '/') {
        return undefined
      }

      const timer = setTimeout(() => {
        resetForNewPage()
      }, 1200)
      return () => clearTimeout(timer)
    }
  }, [location.pathname, resetForNewPage])

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" style={{ paddingTop: needsHeaderOffset ? '96px' : '0px' }}>
        <Outlet />
      </main>
      <SubscribePopup />
      <Footer />
    </div>
  )
}

export default MainLayout
