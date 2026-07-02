import React from 'react'
import EventCategoryPage from './EventCategoryPage'
const EventExpos = () => (
  <EventCategoryPage
    title="Expos & Trade Shows"
    tagline="Showcase your products and connect with global buyers at world-class trade exhibitions."
    heroImage="/images/Conferences & Expos.jpg"
    description="From agricultural expos to technology showcases, we connect African businesses with global markets. Our expo packages include booth design, logistics, buyer meeting facilitation, and post-event follow-up."
    highlights={[
      { emoji: '🏭', title: 'Booth Management', desc: 'Full booth design, setup, and staffing at major international trade expos.' },
      { emoji: '🌾', title: 'Agricultural Expos', desc: 'Connect African farmers and agribusinesses with global food supply chains.' },
      { emoji: '💻', title: 'Tech Showcases', desc: 'Present African tech innovations to global investors and technology partners.' },
      { emoji: '🛍️', title: 'Consumer Goods', desc: 'Bring African fashion, crafts, and consumer products to international retail buyers.' },
      { emoji: '🤝', title: 'Buyer Matching', desc: 'Pre-arranged B2B meetings with qualified international buyers and distributors.' },
      { emoji: '📦', title: 'Export Facilitation', desc: 'Support with export documentation, logistics, and market entry requirements.' },
    ]}
  />
)
export default EventExpos
