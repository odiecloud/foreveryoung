import React, { useState, useEffect, useRef } from 'react'
import { HiMenu, HiX, HiGlobeAlt, HiMail, HiChevronDown, HiAnnotation, HiInboxIn, HiBriefcase, HiOfficeBuilding, HiCurrencyDollar, HiCog, HiUserGroup, HiGlobe, HiMap, HiTag, HiViewBoards, HiUsers, HiSparkles, HiCube, HiPaperAirplane, HiBookOpen, HiShieldCheck, HiHeart, HiQuestionMarkCircle, HiInformationCircle, HiLightningBolt, HiCheckCircle, HiScale, HiUserAdd } from 'react-icons/hi'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from '../context/TranslationContext'
import { GiSouthAmerica, GiAfrica, GiEarthAfricaEurope, GiEarthAsiaOceania, GiEarthAmerica } from "react-icons/gi"
import { FaEarthOceania } from "react-icons/fa6"
import { FaGlobeEurope, FaGlobeAsia } from "react-icons/fa";

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const LeafArrow = ({ color = 'currentColor', className = '', style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="9" height="6" fill="none" className={className} style={{ flexShrink: 0, transition: 'transform 0.2s ease', transformOrigin: 'center', transform: 'rotate(0deg)', ...style }}>
    <path fill={color} fillRule="evenodd" d="M5.088 4.318c1.746-.244 3.467-1.646 3.38-4.296-1.937-.21-3.714 1.097-4.233 2.81C3.714 1.102 1.958-.18.002.03c-.055 2.56 1.501 3.9 3.09 4.24-.1.34-.016.724.253.993l.737.737.74-.74a1 1 0 0 0 .266-.941" clipRule="evenodd" />
  </svg>
)

const CONTINENT_IMAGES = {
  'Africa':          '/images/damian-patkowski-T-LfvX-7IVg-unsplash.jpg',
  'Asia':            '/images/christian-joudrey-9bdt03k4ujw-unsplash.jpg',
  'Asia Pacific':    '/images/philip-davis-D36S9FOHl-g-unsplash.jpg',
  'Caribbean':       '/images/stlucia.jpg',
  'Central America': '/images/costarica.jpg',
  'Europe':          '/images/joss-woodhead-3wFRlwS91yk-unsplash.jpg',
  'Middle East':     '/images/abdulrhman-alkhnaifer-kUANvJwGN4M-unsplash.jpg',
  'North America':   '/images/sophia-simoes-caxORE4n3ic-unsplash.jpg',
  'South America':   '/images/lisanto-D-zjBZPoWGk-unsplash.jpg',
}

const CONTINENT_DESCS = {
  'Africa':          'Safaris, ancient cultures, and breathtaking landscapes across 54 nations.',
  'Asia':            'Ancient temples, vibrant cities, and diverse cultures from India to Japan.',
  'Asia Pacific':    'Great Barrier Reef, Māori culture, and Pacific island paradise.',
  'Caribbean':       'Turquoise waters, reggae rhythms, and island escapes.',
  'Central America': 'Rainforests, volcanoes, and pristine Pacific and Caribbean coasts.',
  'Europe':          'Iconic cities, world-class art, and centuries of history.',
  'Middle East':     'Ancient wonders, luxury deserts, and legendary hospitality.',
  'North America':   'Grand Canyon, NYC skyline, and epic road trips.',
  'South America':   'Amazon rainforest, Machu Picchu, and Carnival in Rio.',
}

const Navbar = ({ topbarVisible }) => {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [hoveredContinent, setHoveredContinent] = useState('Africa')
  const [activeSubmenu, setActiveSubmenu] = useState(null)
  const languageMenuRef = useRef(null)
  const { language, setLanguage, supportedLanguages } = useTranslation()

  const DARK_HERO_PAGES = ['/', '/tours', '/travel', '/calendar', '/membership', '/blog', '/tours/all', '/tours/signature-circuits', '/tours/by-country', '/tours/by-category', '/tours/group-travel', '/tours/custom-tours', '/tours/corporate-mice', '/tours/travel-services']
  const forceOpaque = !DARK_HERO_PAGES.includes(location.pathname)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) { setMobileMenuOpen(false); setActiveSubmenu(null) }
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    if (!mobileMenuOpen) {
      setActiveSubmenu(null)
      setLanguageMenuOpen(false)
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  useEffect(() => {
    if (!languageMenuOpen) return
    const handleClickOutside = (event) => {
      const target = event.target
      const languageButtons = document.querySelectorAll('.fyt-language-button')
      if (
        languageMenuRef.current?.contains(target) ||
        Array.from(languageButtons).some(button => button.contains(target))
      ) {
        return
      }
      setLanguageMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [languageMenuOpen])

  const navItems = [
    {
      label: 'Discover', to: '/discover/africa', hasDropdown: true,
      dropdownItems: [
        { label: 'Africa', to: '/discover/africa', icon: <GiAfrica size={18} />, hasSubmenu: true,
          submenu: [
            { label: 'West Africa', to: '/subdomains/africa/west-africa' },
            { label: 'East Africa', to: '/subdomains/africa/east-africa' },
            { label: 'North Africa', to: '/subdomains/africa/north-africa' },
            { label: 'Central Africa', to: '/subdomains/africa/central-africa' },
            { label: 'Southern Africa', to: '/subdomains/africa/southern-africa' },
          ]
        },
        { label: 'Asia', to: '/discover/asia', icon: <GiEarthAsiaOceania size={18} />, hasSubmenu: true,
          submenu: [
            { label: 'South Asia', to: '/subdomains/asia/south-asia' },
            { label: 'Southeast Asia', to: '/subdomains/asia/southeast-asia' },
            { label: 'East Asia', to: '/subdomains/asia/east-asia' },
            { label: 'Central Asia', to: '/subdomains/asia/central-asia' },
          ]
        },
        { label: 'Asia Pacific', to: '/discover/oceania', icon: <FaEarthOceania size={18} />, hasSubmenu: true,
          submenu: [
            { label: 'Australia', to: '/subdomains/oceania/australia' },
            { label: 'New Zealand', to: '/subdomains/oceania/new-zealand' },
            { label: 'Pacific Islands', to: '/subdomains/oceania/pacific-islands' },
          ]
        },
        { label: 'Caribbean', to: '/discover/caribbean', icon: <FaGlobeAsia size={18} /> },
        { label: 'Central America', to: '/discover/central-america', icon: <GiEarthAmerica size={18} /> },
        { label: 'Europe', to: '/discover/europe', icon: <GiEarthAfricaEurope size={18} /> },
        
        { label: 'Middle East', to: '/discover/middle-east', icon: <FaGlobeEurope size={18} /> },
        { label: 'North America', to: '/discover/north-america', icon: <GiEarthAmerica size={18} /> },
        { label: 'South America', to: '/discover/south-america', icon: <GiSouthAmerica size={18} /> },
        
      ]
    },
    
    {
      label: 'Tours & Travel', to: '/tours/all', hasDropdown: true,
      dropdownItems: [
        { label: 'All Tours', to: '/tours/all', icon: <HiGlobe size={18} /> },
        { label: 'By Category', to: '/tours/by-category', icon: <HiViewBoards size={18} /> },
        { label: 'By Country', to: '/tours/by-country', icon: <HiTag size={18} /> },
        { label: 'Corporate & MICE', to: '/tours/corporate-mice', icon: <HiCube size={18} /> },
        { label: 'Custom Tours', to: '/tours/custom-tours', icon: <HiSparkles size={18} /> },
        { label: 'Group Travel', to: '/tours/group-travel', icon: <HiUsers size={18} /> },
        { label: 'Signature Circuits', to: '/tours/signature-circuits', icon: <HiMap size={18} /> },
      ]
    },
    { label: 'Blog', to: '/blog', hasDropdown: false },
    { label: 'Shop', to: 'https://shop.iforeveryoungtours.com/', external: true, hasDropdown: false },
    {
      label: 'Resources', to: '/resources', hasDropdown: true,
      dropdownItems: [
        { label: 'Affiliate Toolkit', to: '/resources/affiliate-toolkit', icon: <HiCog size={18} /> },
        { label: 'Experiences', to: '/experiences', icon: <HiSparkles size={18} /> },
        { label: 'FAQs', to: '/resources/faqs', icon: <HiQuestionMarkCircle size={18} /> },
        { label: 'Health & Safety', to: '/resources/health-safety', icon: <HiHeart size={18} /> },
        { label: 'Packing Lists', to: '/resources/packing-lists', icon: <HiBriefcase size={18} /> },
        { label: 'Press', to: '/press', icon: <HiInformationCircle size={18} /> },
        { label: 'Travel Guides', to: '/resources/travel-guides', icon: <HiBookOpen size={18} /> },
        { label: 'Visa & Entry Requirements', to: '/resources/visa-requirements', icon: <HiShieldCheck size={18} /> },
        { label: 'Events', to: '/events', icon: <HiAnnotation size={18} /> },
        { label: 'Careers', to: '/careers', icon: <HiInboxIn size={18} /> },
      ]
    }, 
    { label: 'Calendar', to: '/calendar', hasDropdown: false },
    {
      label: 'About', to: '/about', hasDropdown: true,
      dropdownItems: [
        { label: 'Careers', to: '/about/careers', icon: <HiUserAdd size={18} /> },
        { label: 'Company Overview', to: '/about/company-overview', icon: <HiInformationCircle size={18} /> },
        { label: 'Contact Us', to: '/contact', icon: <HiMail size={18} /> },
        { label: 'Governance', to: '/about/governance', icon: <HiScale size={18} /> },
        { label: 'Leadership', to: '/about/leadership', icon: <HiCheckCircle size={18} /> },
        { label: 'ODIECLOUD Ecosystem', to: '/about/odie-cloud', icon: <HiGlobe size={18} /> },
        { label: 'Vision & Mission', to: '/about/vision-mission', icon: <HiLightningBolt size={18} /> },
      ]
    },
  ]

  const opaque = forceOpaque || isScrolled
  const textColor = opaque ? '#111827' : '#ffffff'
  const hoverBg = opaque ? 'rgba(14,165,233,0.09)' : 'rgba(255,255,255,0.12)'
  const hoverColor = opaque ? '#0284c7' : '#bae6fd'
  // Icons always black when opaque, white on dark hero
  const iconColor = opaque ? '#111827' : '#ffffff'

  const drawerTop = topbarVisible ? 96 : 64
  const drawerHeight = `calc(100vh - ${drawerTop}px)`

  return (
    <>
      <style>{`
        .fyt-header {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          transition: background 0.35s ease, backdrop-filter 0.35s ease, box-shadow 0.35s ease, padding-top 0.35s ease;
          overflow: visible;
        }
        .fyt-header.scrolled {
          background: rgba(255,255,255,0.92) !important;
          backdrop-filter: blur(28px) saturate(200%) !important;
          -webkit-backdrop-filter: blur(28px) saturate(200%) !important;
          box-shadow: 0 4px 32px rgba(14,165,233,0.13) !important;
          border-bottom: 1px solid rgba(14,165,233,0.14) !important;
          border-radius: 0 0 24px 24px !important;
        }
        .fyt-header.top {
          background: transparent !important;
          backdrop-filter: blur(12px) saturate(160%) !important;
          -webkit-backdrop-filter: blur(12px) saturate(160%) !important;
          box-shadow: none !important;
          border-bottom: none !important;
          border-radius: 0 0 24px 24px !important;
        }
        .fyt-header.menu-open {
          border-radius: 0 0 24px 24px !important;
        }
        .fyt-desktop-row {
          display: flex; align-items: center; height: 64px; gap: 12px;
        }
        .fyt-mobile-row {
          display: none; align-items: center; justify-content: space-between; gap: 10px; height: 64px; padding: 0 16px;
        }

        @media (max-width: 1024px) {
          .fyt-header-inner { padding: 0 12px; }
          .fyt-desktop-row { display: none; }
          .fyt-mobile-row { display: flex; }
        }

        @media (max-width: 480px) {
          .fyt-mobile-social-icons { display: none !important; }
        }

        /* Drawer — floating card, inset from edges, rounded all sides */
        .fyt-drawer {
          position: fixed;
          top: 12px;
          right: 12px;
          bottom: 12px;
          width: 82vw;
          max-width: 310px;
          z-index: 1001;
          display: flex;
          flex-direction: column;
          background: #ffffff;
          box-shadow: 0 32px 80px rgba(15,23,42,0.24), 0 4px 20px rgba(15,23,42,0.10);
          transform: translateX(calc(100% + 24px));
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
          opacity: 0;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 0;
          border-radius: 24px;
        }
        .fyt-drawer.open {
          transform: translateX(0);
          opacity: 1;
        }
        @media (max-width: 400px) {
          .fyt-drawer {
            top: 10px; right: 10px; bottom: 10px;
            width: calc(100vw - 20px);
            max-width: calc(100vw - 20px);
          }
        }

        /* ── OVERLAY ── */
        .fyt-overlay {
          position: fixed; inset: 0; z-index: 1000;
          background: rgba(10,18,33,0.28);
          backdrop-filter: blur(2px);
          opacity: 0; pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .fyt-overlay.open { opacity: 1; pointer-events: all; }

        .fyt-language-menu {
          position: fixed;
          top: ${topbarVisible ? '96px' : '64px'};
          right: 12px;
          width: min(320px, calc(100vw - 24px));
          max-height: calc(100vh - 120px);
          z-index: 10005;
          background: #ffffff;
          border-radius: 18px;
          border: 1px solid rgba(14,165,233,0.14);
          box-shadow: 0 28px 68px rgba(15,23,42,0.18);
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
          opacity: 0;
          transform: translateY(-10px);
          pointer-events: none;
          transition: opacity 0.25s ease, transform 0.25s ease;
        }
        .fyt-language-menu.open {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }
        .fyt-language-menu-header {
          padding: 16px 18px 0;
          font-family: ${FONT};
          font-weight: 800;
          font-size: 0.9rem;
          color: #0f172a;
          letter-spacing: 0.02em;
        }
        .fyt-language-menu-list {
          display: grid;
          gap: 0;
          padding: 12px;
        }
        .fyt-language-menu-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid transparent;
          background: transparent;
          font-family: ${FONT};
          font-size: 0.95rem;
          font-weight: 600;
          color: #0f172a;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .fyt-language-menu-item:hover {
          background: rgba(14,165,233,0.10);
          border-color: rgba(14,165,233,0.18);
        }
        .fyt-language-menu-item.active {
          background: rgba(14,165,233,0.14);
          border-color: rgba(14,165,233,0.20);
        }
        .fyt-language-menu-item span {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .fyt-language-menu-footer {
          padding: 12px 14px 14px;
          font-family: ${FONT};
          font-size: 0.82rem;
          color: #64748b;
          line-height: 1.5;
        }

        /* ── DRAWER — attached to navbar bottom, floats as card ── */
        .fyt-drawer {
          position: fixed;
          top: 64px;        /* flush under navbar */
          right: 12px;
          width: 260px;
          max-height: calc(100vh - 80px);
          z-index: 1001;
          display: flex;
          flex-direction: row;  /* main list + submenu side by side */
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 24px 64px rgba(15,23,42,0.18), 0 4px 16px rgba(15,23,42,0.08);
          transform: translateY(-12px) scale(0.97);
          transform-origin: top right;
          transition: transform 0.32s cubic-bezier(0.22,1,0.36,1), opacity 0.28s ease;
          opacity: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .fyt-drawer.open {
          transform: translateY(0) scale(1);
          opacity: 1;
          pointer-events: all;
        }
        /* when submenu is open, widen the drawer */
        .fyt-drawer.has-sub {
          width: 520px;
          max-width: calc(100vw - 24px);
        }

        /* ── MAIN NAV LIST ── */
        .fyt-drawer-main {
          width: 260px;
          min-width: 260px;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          padding: 12px 10px 16px;
          border-right: 1px solid #f1f5f9;
        }
        .fyt-drawer-label {
          padding: 6px 12px 10px;
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #94a3b8;
          font-family: ${FONT};
        }
        .fyt-drawer-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 12px;
          font-family: ${FONT};
          font-size: 0.95rem;
          font-weight: 600;
          color: #0c1f32;
          text-decoration: none;
          cursor: pointer;
          border: none;
          background: transparent;
          width: 100%;
          text-align: left;
          white-space: nowrap;
          overflow: hidden;
          transition: background 0.15s, color 0.15s;
        }
        .fyt-drawer-item:hover, .fyt-drawer-item.active {
          background: #f0f9ff;
          color: #0369a1;
        }
        .fyt-drawer-item.active {
          background: #e0f2fe;
          font-weight: 700;
        }
        .fyt-drawer-item-left {
          display: flex; align-items: center; gap: 10px;
        }
        .fyt-drawer-item-icon {
          width: 32px; height: 32px;
          border-radius: 8px;
          background: #f8fafc;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          color: #64748b;
          transition: background 0.15s;
        }
        .fyt-drawer-item.active .fyt-drawer-item-icon {
          background: #bae6fd;
          color: #0369a1;
        }

        .fyt-drawer-social {
          display: none !important;
          align-items: center;
          gap: 10px;
          padding: 12px 10px;
          border-top: 1px solid #f1f5f9;
        }

        @media (max-width: 480px) {
          .fyt-mobile-social-icons { display: none !important; }
          .fyt-drawer-social { display: flex !important; }
        }

        /* ── SUBMENU PANEL (slides in from right side) ── */
        .fyt-drawer-sub {
          width: 260px;
          min-width: 260px;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          padding: 12px 10px 16px;
          animation: subSlideIn 0.25s cubic-bezier(0.22,1,0.36,1);
        }
        @keyframes subSlideIn {
          from { opacity: 0; transform: translateX(16px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .fyt-drawer-sub-title {
          padding: 6px 12px 10px;
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #0369a1;
          font-family: ${FONT};
        }
        .fyt-drawer-sub-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 10px;
          font-family: ${FONT};
          font-size: 0.88rem;
          font-weight: 500;
          color: #374151;
          text-decoration: none;
          transition: background 0.15s, color 0.15s;
        }
        .fyt-drawer-sub-item:hover {
          background: #f0f9ff;
          color: #0369a1;
        }

        /* ── DRAWER FOOTER ── */
        .fyt-drawer-footer {
          padding: 10px 10px 12px;
          border-top: 1px solid #f1f5f9;
          flex-shrink: 0;
        }

        @media (max-width: 600px) {
          .fyt-drawer { right: 8px; width: calc(100vw - 16px); }
          .fyt-drawer.has-sub { width: calc(100vw - 16px); }
          .fyt-drawer-main { width: 50%; min-width: 0; }
          .fyt-drawer-sub { width: 50%; min-width: 0; }
          .fyt-drawer-item { padding: 10px 10px; font-size: 0.88rem; }
        }
        .fyt-nav-item { position: relative; }
        .fyt-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          left: 50%;
          transform: translateX(-50%);
          background: rgba(255,255,255,0.99);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 14px;
          border: 1px solid rgba(14,165,233,0.15);
          box-shadow: 0 20px 56px rgba(14,165,233,0.18), 0 4px 16px rgba(0,0,0,0.10);
          min-width: 260px;
          z-index: 10002;
          padding: 10px;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 0.25s ease, transform 0.25s ease, visibility 0s 0.25s;
        }
        .fyt-nav-item:hover .fyt-dropdown,
        .fyt-dropdown:hover {
          opacity: 1;
          visibility: visible;
          pointer-events: all;
          transform: translateX(-50%);
          transition-delay: 0s, 0s, 0s;
        }
        .fyt-dropdown-arrow {
          transition: transform 0.2s ease;
          display: inline-flex;
        }
        .fyt-nav-item:hover .fyt-dropdown-arrow {
          transform: rotate(180deg);
        }
        /* Desktop dropdown — smooth CSS transition with delay */
        .fyt-nav-item {
          position: relative;
          z-index: 10001;
        }
        .fyt-nav-item::after {
          content: '';
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          height: 16px;
          pointer-events: auto;
        }
        .fyt-dropdown-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3px;
        }
        .fyt-dropdown-link {
          display: flex; align-items: center; gap: 10px;
          padding: 14px 18px; border-radius: 9px;
          font-family: ${FONT}; font-weight: 600; font-size: 14px;
          color: #0c1f32; text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
          white-space: nowrap;
        }
        .fyt-dropdown-link:hover {
          background: rgba(14,165,233,0.10);
          color: #0369a1;
          transform: translateX(2px);
        }
        .fyt-dropdown-link .fyt-icon {
          color: #000000; flex-shrink: 0; display: flex; align-items: center;
        }

        @keyframes contImgFade {
          from { opacity: 0; transform: scale(1.04); }
          to   { opacity: 1; transform: scale(1); }
        }
        /* Hero text responsive */
        @media (max-width: 480px) {
          .hero-tagline { font-size: 1.55rem !important; }
          .hero-sub { font-size: 0.88rem !important; }
          .hero-btns { flex-direction: column !important; align-items: stretch !important; }
          .hero-btns a { text-align: center !important; justify-content: center !important; }
          .fyt-mobile-brand { font-size: 1rem !important; }
        }
        @media (max-width: 360px) {
          .hero-tagline { font-size: 1.35rem !important; }
        }
      `}</style>

      <div className={`fyt-overlay ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)} />

      {/* MOBILE FLOATING DRAWER */}
      <div className={`fyt-drawer ${mobileMenuOpen ? 'open' : ''}${activeSubmenu ? ' has-sub' : ''}`}
        style={{ top: topbarVisible ? '96px' : '64px' }}
      >
        {/* ── MAIN LIST ── */}
        <div className="fyt-drawer-main">
          <div className="fyt-drawer-label">Navigation</div>

          {navItems.map(item => (
            <div key={item.label}>
              {item.external ? (
                <a href={item.to} target="_blank" rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="fyt-drawer-item"
                >
                  <span className="fyt-drawer-item-left">
                    <span className="fyt-drawer-item-icon"><HiGlobe size={15} /></span>
                    {item.label}
                  </span>
                </a>
              ) : item.hasDropdown ? (
                <button
                  className={`fyt-drawer-item${activeSubmenu === item.label ? ' active' : ''}`}
                  onClick={() => setActiveSubmenu(activeSubmenu === item.label ? null : item.label)}
                >
                  <span className="fyt-drawer-item-left">
                    <span className="fyt-drawer-item-icon">
                      {item.dropdownItems?.[0]?.icon || <HiGlobe size={15} />}
                    </span>
                    {item.label}
                  </span>
                      <LeafArrow color={activeSubmenu === item.label ? '#0369a1' : '#64748b'} />
                </button>
              ) : (
                <Link to={item.to}
                  className="fyt-drawer-item"
                  onClick={() => { setMobileMenuOpen(false); setActiveSubmenu(null) }}
                >
                  <span className="fyt-drawer-item-left">
                    <span className="fyt-drawer-item-icon"><HiGlobe size={15} /></span>
                    {item.label}
                  </span>
                </Link>
              )}
            </div>
          ))}

          <div className="fyt-drawer-social">
            <button
              type="button"
              aria-label="Select language"
              aria-expanded={languageMenuOpen}
              aria-controls="fyt-language-menu"
              title="Select language"
              className="fyt-language-button"
              onClick={(e) => { e.stopPropagation(); setLanguageMenuOpen(prev => !prev) }}
              style={{ width: '34px', height: '34px', borderRadius: '8px', color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', background: '#f8fafc', cursor: 'pointer', marginRight: '10px' }}
            >
              <HiGlobeAlt style={{ width: '20px', height: '20px' }} />
            </button>
            <a href="mailto:info@iforeveryoungtours.com" title="Email"
              style={{ width: '34px', height: '34px', borderRadius: '8px', color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', textDecoration: 'none' }}
            >
              <HiMail style={{ width: '20px', height: '20px' }} />
            </a>
          </div>

          <div className="fyt-drawer-footer">
            <Link to="/membership"
              onClick={() => { setMobileMenuOpen(false); setActiveSubmenu(null) }}
              style={{ display: 'block', padding: '12px', borderRadius: '12px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontFamily: FONT, fontSize: '0.88rem', fontWeight: 800, textAlign: 'center', textDecoration: 'none', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
            >Become a Member</Link>
          </div>
        </div>

        {/* ── SUBMENU PANEL ── */}
        {activeSubmenu && (() => {
          const parent = navItems.find(i => i.label === activeSubmenu)
          if (!parent) return null
          return (
            <div className="fyt-drawer-sub">
              <div className="fyt-drawer-sub-title">{parent.label}</div>
              {parent.dropdownItems?.map(sub => (
                <Link key={sub.to} to={sub.to}
                  className="fyt-drawer-sub-item"
                  onClick={() => { setMobileMenuOpen(false); setActiveSubmenu(null) }}
                >
                  {sub.icon && <span style={{ color: '#94a3b8', flexShrink: 0, display: 'flex' }}>{sub.icon}</span>}
                  {sub.label}
                </Link>
              ))}
            </div>
          )
        })()}
      </div>

      {/* HEADER */}
      <header className={`fyt-header ${opaque ? 'scrolled' : 'top'}${mobileMenuOpen ? ' menu-open' : ''}`}
        style={{ paddingTop: topbarVisible ? '32px' : '0px' }}
      >
        <div className="fyt-header-inner" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>

          {/* DESKTOP */}
          <div className="fyt-desktop-row">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '64px', height: '64px' }} />
              <div>
                <div style={{ fontFamily: FONT, fontSize: '15px', fontWeight: 900, color: textColor, lineHeight: 1.2, transition: 'color 0.3s', whiteSpace: 'nowrap' }}>Forever Young Tours</div>
                <div style={{ fontFamily: FONT, fontSize: '10.5px', fontWeight: 500, color: opaque ? '#6b7280' : '#ffffff', transition: 'color 0.3s', whiteSpace: 'nowrap' }}>Live Bold. Stay Forever Young.</div>
              </div>
            </Link>

            <nav style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px', position: 'relative' }}>
              {navItems.map(item => (
                <div key={item.label} className="fyt-nav-item">
                  {item.external ? (
                    <a href={item.to} target="_blank" rel="noopener noreferrer"
                      style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 600, color: textColor, padding: '6px 10px', borderRadius: '8px', textDecoration: 'none', transition: 'color 0.2s, background 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center' }}
                      onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                      onMouseLeave={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = 'transparent' }}
                    >{item.label}</a>
                  ) : (
                    <>
                      <Link to={item.to}
                        style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 600, color: textColor, padding: '6px 10px', borderRadius: '8px', textDecoration: 'none', transition: 'color 0.2s, background 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px' }}
                        onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                        onMouseLeave={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = 'transparent' }}
                      >
                        {item.label}
                        {item.hasDropdown && <LeafArrow color={iconColor} className="fyt-dropdown-arrow" />}
                      </Link>
                      {item.hasDropdown && (
                        <div className="fyt-dropdown" style={item.label === 'Discover' ? { minWidth: '680px', padding: '16px', overflow: 'visible' } : {}}>
                          {item.label === 'Discover' ? (
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
                              {/* Left: 2-col continent grid */}
                              <div style={{ flex: '0 0 320px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', alignContent: 'start' }}>
                                {item.dropdownItems?.map(sub => (
                                  <Link
                                    key={sub.to} to={sub.to}
                                    style={{
                                      display: 'flex', alignItems: 'center', gap: '8px',
                                      padding: '9px 12px', borderRadius: '10px',
                                      fontFamily: FONT, fontWeight: 600, fontSize: '0.88rem',
                                      textDecoration: 'none',
                                      background: hoveredContinent === sub.label ? '#f0f9ff' : 'transparent',
                                      color: '#111827',
                                      transition: 'background 0.15s, color 0.15s',
                                      whiteSpace: 'nowrap',
                                    }}
                                    onMouseEnter={() => setHoveredContinent(sub.label)}
                                  >
                                    <span style={{ color: '#111827', display: 'flex', flexShrink: 0 }}>{sub.icon}</span>
                                    {sub.label}
                                  </Link>
                                ))}
                              </div>
                              {/* Right: image panel with padding so it doesn't touch edges */}
                              <div style={{ flex: 1, borderRadius: '14px', overflow: 'hidden', position: 'relative', minHeight: '280px' }}>
                                <img
                                  key={hoveredContinent}
                                  src={CONTINENT_IMAGES[hoveredContinent] || '/images/damian-patkowski-T-LfvX-7IVg-unsplash.jpg'}
                                  alt={hoveredContinent}
                                  style={{ width: '100%', height: '100%', objectFit: 'cover', animation: 'contImgFade 0.3s ease', display: 'block' }}
                                />
                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.68) 0%, transparent 55%)' }} />
                                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 18px' }}>
                                  <p style={{ color: 'white', fontWeight: 800, fontSize: '1rem', fontFamily: FONT, margin: '0 0 4px' }}>{hoveredContinent}</p>
                                  <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.78rem', fontFamily: FONT, margin: 0, lineHeight: 1.5 }}>{CONTINENT_DESCS[hoveredContinent]}</p>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="fyt-dropdown-grid">
                              {item.dropdownItems?.map(sub => (
                                <Link key={sub.to} to={sub.to} className="fyt-dropdown-link">
                                  {sub.icon && <span className="fyt-icon">{sub.icon}</span>}
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </nav>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
              <button
                type="button"
                aria-label="Select language"
                aria-expanded={languageMenuOpen}
                aria-controls="fyt-language-menu"
                title="Select language"
                className="fyt-language-button"
                onClick={(e) => { e.stopPropagation(); setLanguageMenuOpen(prev => !prev) }}
                style={{ width: '34px', height: '34px', borderRadius: '8px', color: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'color 0.2s, background 0.2s', border: 'none', background: 'transparent', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                onMouseLeave={e => { e.currentTarget.style.color = iconColor; e.currentTarget.style.background = 'transparent' }}
              >
                <HiGlobeAlt style={{ width: '20px', height: '20px' }} />
              </button>
              <a href="mailto:info@iforeveryoungtours.com" title="Email"
                style={{ width: '34px', height: '34px', borderRadius: '8px', color: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'color 0.2s, background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                onMouseLeave={e => { e.currentTarget.style.color = iconColor; e.currentTarget.style.background = 'transparent' }}
              ><HiMail style={{ width: '20px', height: '20px' }} /></a>
              <Link to="/membership"
                style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 700, padding: '9px 20px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', textDecoration: 'none', whiteSpace: 'nowrap', boxShadow: '0 4px 16px rgba(14,165,233,0.25)', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(14,165,233,0.35)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.25)' }}
              >Become a Member</Link>
            </div>
          </div>

          {/* MOBILE ROW */}
          <div className="fyt-mobile-row" style={{ justifyContent: 'space-between', padding: '0 4px 0 8px' }}>
            <Link to="/"
              style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
            >
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '38px', height: '38px' }} />
              <div>
                <div className="fyt-mobile-brand" style={{ fontFamily: FONT, fontWeight: 900, color: textColor, lineHeight: 1.15, whiteSpace: 'nowrap', transition: 'color 0.3s', fontSize: '1rem' }}>Forever Young Tours</div>
              </div>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="fyt-mobile-social-icons" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  type="button"
                  aria-label="Select language"
                  aria-expanded={languageMenuOpen}
                  aria-controls="fyt-language-menu"
                  title="Select language"
                  className="fyt-language-button"
                  onClick={(e) => { e.stopPropagation(); setLanguageMenuOpen(prev => !prev) }}
                  style={{ width: '34px', height: '34px', borderRadius: '8px', color: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'color 0.2s, background 0.2s', border: 'none', background: 'transparent', cursor: 'pointer' }}
                  onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                  onMouseLeave={e => { e.currentTarget.style.color = iconColor; e.currentTarget.style.background = 'transparent' }}
                >
                  <HiGlobeAlt style={{ width: '20px', height: '20px' }} />
                </button>
                <a href="mailto:info@iforeveryoungtours.com" title="Email"
                  style={{ width: '34px', height: '34px', borderRadius: '8px', color: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'color 0.2s, background 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                  onMouseLeave={e => { e.currentTarget.style.color = iconColor; e.currentTarget.style.background = 'transparent' }}
                ><HiMail style={{ width: '20px', height: '20px' }} /></a>
              </div>
              <button onClick={() => setMobileMenuOpen(prev => !prev)}
                style={{ background: 'rgba(255,255,255,0.12)', border: 'none', cursor: 'pointer', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '14px', flexShrink: 0, transition: 'transform 0.2s ease, background 0.2s ease', marginRight: '4px' }}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileMenuOpen ? (
                  <HiX style={{ width: '26px', height: '26px', color: opaque ? '#111827' : '#ffffff', transition: 'transform 0.2s ease' }} />
                ) : (
                  <HiMenu style={{ width: '26px', height: '26px', color: opaque ? '#111827' : '#ffffff', transition: 'transform 0.2s ease, color 0.3s' }} />
                )}
              </button>
            </div>
          </div>

        </div>
      </header>
      <div
        id="fyt-language-menu"
        ref={languageMenuRef}
        className={`fyt-language-menu${languageMenuOpen ? ' open' : ''}`}
        aria-hidden={!languageMenuOpen}
        role="menu"
      >
        <div className="fyt-language-menu-header">Select a language</div>
        <div className="fyt-language-menu-list">
          {supportedLanguages.map(lang => (
            <button
              key={lang.code}
              type="button"
              className={`fyt-language-menu-item${language === lang.code ? ' active' : ''}`}
              onClick={() => {
                setLanguage(lang.code)
                setLanguageMenuOpen(false)
              }}
            >
              <span>
                <span>{lang.flag}</span>
                <span>{lang.native}</span>
              </span>
              <span style={{ opacity: 0.7, fontSize: '0.85rem' }}>{lang.code}</span>
            </button>
          ))}
        </div>
        <div className="fyt-language-menu-footer">The whole page will translate into the selected language.</div>
      </div>
    </>
  )
}

export default Navbar
