import React, { useState, useEffect } from 'react'
import Topbar from './Topbar'
import Navbar from './Navbar'

const Header = () => {
  const [topbarVisible, setTopbarVisible] = useState(true)

  useEffect(() => {
    const handleScroll = () => setTopbarVisible(window.scrollY < 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Topbar />
      <Navbar topbarVisible={topbarVisible} />
    </>
  )
}

export default Header
