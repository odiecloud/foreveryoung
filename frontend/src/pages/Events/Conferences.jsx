import React from 'react'
import EventCategoryPage from './EventCategoryPage'
const EventConferences = () => (
  <EventCategoryPage
    title="Conferences"
    tagline="International business and industry conferences connecting Africa with the world."
    heroImage="/images/Conferences & Expos.jpg"
    description="We facilitate attendance and participation at major international conferences across Africa and globally. From business summits to academic conferences, our team handles all logistics, registration, and travel arrangements."
    highlights={[
      { emoji: '🎤', title: 'Keynote Access', desc: 'Priority access to keynote sessions and panel discussions at top-tier conferences.' },
      { emoji: '🤝', title: 'Networking Sessions', desc: 'Structured networking events connecting delegates with investors and partners.' },
      { emoji: '✈️', title: 'Full Logistics', desc: 'Flights, accommodation, transfers, and registration handled end-to-end.' },
      { emoji: '📋', title: 'Delegation Management', desc: 'Group delegation coordination for government and corporate teams.' },
      { emoji: '🌍', title: 'Global Reach', desc: 'Access to conferences in Africa, Europe, the Middle East, Asia, and the Americas.' },
      { emoji: '📊', title: 'Pre-Event Briefings', desc: 'Market intelligence and briefings to maximize your conference ROI.' },
    ]}
  />
)
export default EventConferences
