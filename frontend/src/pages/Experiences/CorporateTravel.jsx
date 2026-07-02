import React from 'react'
import ExperiencePage from './ExperiencePage'
const CorporateTravel = () => (
  <ExperiencePage
    title="Corporate & MICE Travel"
    tagline="Meetings, Incentives, Conferences, and Events tailored for corporate groups and professional teams."
    heroImage="/images/Global Curated Experiences.jpg"
    description="We specialize in corporate travel management, incentive programs, and MICE events across Africa and globally. From executive retreats to large-scale conferences, our team handles every detail so your team can focus on what matters."
    activities={['Team Building', 'Corporate Retreats', 'Incentive Travel', 'Business Meetings', 'Conference Management', 'Executive Travel']}
    destinations={['Kigali', 'Nairobi', 'Cape Town', 'Dubai', 'Accra', 'Johannesburg']}
    highlights={[
      { emoji: '🏢', title: 'Executive Retreats', desc: 'Premium retreat packages for leadership teams at Africa\'s finest lodges and resorts.' },
      { emoji: '🎯', title: 'Incentive Programs', desc: 'Reward your top performers with unforgettable travel experiences across Africa.' },
      { emoji: '🤝', title: 'Team Building', desc: 'Curated team-building activities from safari experiences to cultural immersion programs.' },
      { emoji: '📋', title: 'Conference Management', desc: 'End-to-end conference planning including venue, AV, catering, and delegate management.' },
      { emoji: '✈️', title: 'Group Travel Logistics', desc: 'Seamless group flights, transfers, accommodation, and on-ground support.' },
      { emoji: '📊', title: 'ROI Reporting', desc: 'Detailed post-event reporting and ROI analysis for corporate travel programs.' },
    ]}
  />
)
export default CorporateTravel
