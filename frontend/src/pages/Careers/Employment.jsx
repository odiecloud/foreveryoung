import React from 'react'
import CareerSubPage from './CareerSubPage'
const Employment = () => (
  <CareerSubPage
    title="Employment"
    tagline="Full-time and part-time positions across all departments at Forever Young Tours and the ODIECLOUD ecosystem."
    description="We're building a world-class team across tourism, technology, marketing, operations, finance, and more. Our positions span entry-level to executive roles across Africa and internationally. We believe in promoting from within and investing in our people."
    requirements={['Relevant qualification or experience', 'Passion for Africa and travel', 'Strong communication skills', 'Team player with initiative', 'Willingness to grow and learn']}
    highlights={[
      { emoji: '💼', title: 'Diverse Roles', desc: 'Positions in tourism, tech, marketing, operations, finance, HR, and more.' },
      { emoji: '🌍', title: 'Global Locations', desc: 'Offices and remote positions across Africa, Europe, and the Americas.' },
      { emoji: '📈', title: 'Career Growth', desc: '95% of senior roles filled internally — we invest in our people.' },
      { emoji: '💰', title: 'Competitive Pay', desc: 'Industry-leading salaries with performance bonuses and benefits.' },
      { emoji: '🏥', title: 'Health Benefits', desc: 'Comprehensive health, wellness, and professional development support.' },
      { emoji: '✈️', title: 'Travel Perks', desc: 'Staff travel discounts and familiarization trips across our destinations.' },
    ]}
  />
)
export default Employment
