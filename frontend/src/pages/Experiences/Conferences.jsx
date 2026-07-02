import React from 'react'
import ExperiencePage from './ExperiencePage'
const Conferences = () => (
  <ExperiencePage
    title="Conferences & Expos"
    tagline="Participate in international trade shows, business summits, and professional events across continents."
    heroImage="/images/Conferences & Expos.jpg"
    description="We organize and facilitate attendance at major international conferences, trade expos, and business summits. Whether you're looking to network, exhibit, or attend, we handle all logistics so you can focus on your goals."
    activities={['Trade Shows', 'Business Summits', 'Networking Events', 'Exhibition Booths', 'Panel Discussions', 'B2B Meetings']}
    destinations={['Kenya', 'Ghana', 'UAE', 'South Africa', 'Europe', 'USA']}
    highlights={[
      { emoji: '🤝', title: 'B2B Networking', desc: 'Structured networking sessions connecting you with investors, buyers, and partners.' },
      { emoji: '🎤', title: 'Speaking Opportunities', desc: 'Position your brand as a thought leader at international industry conferences.' },
      { emoji: '🏢', title: 'Exhibition Booths', desc: 'Full booth setup and management at major trade expos across Africa and globally.' },
      { emoji: '✈️', title: 'Full Logistics', desc: 'We handle flights, accommodation, transfers, and registration for your entire delegation.' },
      { emoji: '📊', title: 'Market Intelligence', desc: 'Pre-event briefings on market trends, key players, and opportunities in each sector.' },
      { emoji: '🌍', title: 'Global Reach', desc: 'Access to events in Africa, Europe, the Middle East, Asia, and the Americas.' },
    ]}
  />
)
export default Conferences
