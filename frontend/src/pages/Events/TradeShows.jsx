import React from 'react'
import EventCategoryPage from './EventCategoryPage'
const TradeShows = () => (
  <EventCategoryPage
    title="Trade Shows"
    tagline="Sector-specific trade shows connecting African producers, manufacturers, and service providers with global markets."
    heroImage="/images/trade and commerce.jpg"
    description="Our trade show packages are designed for businesses looking to expand into new markets. We identify the right shows for your sector, manage your participation, and facilitate meaningful connections with buyers, distributors, and partners."
    highlights={[
      { emoji: '🏗️', title: 'Construction & Real Estate', desc: 'Africa\'s fastest-growing sectors showcased at major international property expos.' },
      { emoji: '🌱', title: 'Agriculture & Food', desc: 'Connect with global food buyers, distributors, and agricultural technology providers.' },
      { emoji: '⚡', title: 'Energy & Mining', desc: 'Africa\'s energy transition and mining sector at global industry trade shows.' },
      { emoji: '🏥', title: 'Healthcare', desc: 'Medical equipment, pharmaceuticals, and healthcare services trade shows.' },
      { emoji: '👗', title: 'Fashion & Textiles', desc: 'African fashion and textile manufacturers connecting with global retail buyers.' },
      { emoji: '🚗', title: 'Automotive & Transport', desc: 'Vehicle manufacturing, logistics, and transport infrastructure trade shows.' },
    ]}
  />
)
export default TradeShows
