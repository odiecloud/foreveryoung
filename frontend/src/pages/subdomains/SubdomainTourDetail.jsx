import React from 'react'
import { useNavigate } from 'react-router-dom'
import SubdomainNav from './SubdomainNav'
import TourDetail from '../TourDetail'
import Footer from '../../components/Footer'
import { buildSubdomainUrl } from '../../utils/subdomain'

const LABEL_MAP = {
  'africa':        'Africa',
  'discover-rw':   'Rwanda',
  'discover-ke':   'Kenya',
  'discover-tz':   'Tanzania',
  'discover-gh':   'Ghana',
  'discover-za':   'South Africa',
  'discover-ma':   'Morocco',
  'discover-ug':   'Uganda',
  'discover-ng':   'Nigeria',
  'discover-eg':   'Egypt',
  'caribbean':     'The Caribbean',
  'europe':        'Europe',
  'asia':          'Asia',
  'north-america': 'North America',
  'south-america': 'South America',
  'oceania':       'Oceania',
}

const getMainSiteUrl = () => {
  if (typeof window === 'undefined') return 'https://iforeveryoungtours.com'
  const host = window.location.hostname
  if (host === 'localhost' || host === '127.0.0.1') return ''
  const parts = host.split('.')
  if (parts.length < 3) return ''
  return `https://${parts.slice(-2).join('.')}`
}

const SubdomainTourDetail = ({ subdomain }) => {
  const navigate = useNavigate()
  const label = LABEL_MAP[subdomain] || subdomain
  const mainSite = getMainSiteUrl()

  const handleBookNow = () => navigate('/dashboard')

  const handleContact = () => {
    window.location.href = mainSite ? `${mainSite}/contact` : '/contact'
  }

  const handleBrowseTours = () => navigate(buildSubdomainUrl(subdomain, '/tours'))

  return (
    <div>
      <SubdomainNav
        label={label}
        showBackButton
        showCountryTabs={subdomain.startsWith('discover-')}
        countrySlug={subdomain.startsWith('discover-') ? subdomain : ''}
        activeTab={subdomain.startsWith('discover-') ? '/tours' : ''}
      />
      <TourDetail
        onBookNow={handleBookNow}
        onContact={handleContact}
        onBrowseTours={handleBrowseTours}
      />
      <Footer />
    </div>
  )
}

export default SubdomainTourDetail
