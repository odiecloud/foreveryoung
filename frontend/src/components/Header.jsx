import React, { useState, useEffect } from 'react'
import Topbar from './Topbar'
import Navbar from './Navbar'
import GlobalSearch from './GlobalSearch'

const Header = () => {
  const [topbarVisible, setTopbarVisible] = useState(true)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setTopbarVisible(window.scrollY < 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Topbar />
      <Navbar topbarVisible={topbarVisible} onSearchOpen={() => setSearchOpen(true)} />
      <GlobalSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

export default Header
