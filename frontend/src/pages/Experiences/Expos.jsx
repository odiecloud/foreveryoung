import React from 'react'
import ExperiencePage from './ExperiencePage'
const Expos = () => (
  <ExperiencePage
    title="Expos & Trade Shows"
    tagline="Showcase your products, discover new markets, and build global partnerships at world-class expos."
    heroImage="/images/Conferences & Expos.jpg"
    description="From agricultural expos to technology showcases, we connect African businesses with global markets and bring international buyers to African producers. Our expo packages include full logistics, booth design, and delegation management."
    activities={['Product Showcasing', 'Buyer Meetings', 'Market Entry', 'Brand Building', 'Export Facilitation', 'Investment Pitching']}
    destinations={['Nairobi', 'Accra', 'Dubai', 'London', 'New York', 'Johannesburg']}
    highlights={[
      { emoji: '🏭', title: 'Manufacturing Expos', desc: 'Showcase African-made products to international buyers and distributors.' },
      { emoji: '🌾', title: 'Agricultural Expos', desc: 'Connect African farmers and agribusinesses with global food supply chains.' },
      { emoji: '💻', title: 'Tech Showcases', desc: 'Present African tech innovations to global investors and technology partners.' },
      { emoji: '🛍️', title: 'Consumer Goods', desc: 'Bring African fashion, crafts, and consumer products to international retail buyers.' },
      { emoji: '🏗️', title: 'Infrastructure Expos', desc: 'Connect with construction, real estate, and infrastructure investment opportunities.' },
      { emoji: '🤝', title: 'Partnership Matching', desc: 'Our team facilitates targeted B2B meetings between exhibitors and qualified buyers.' },
    ]}
  />
)
export default Expos
