import React from 'react'
import ExperiencePage from './ExperiencePage'
const Motorcoach = () => (
  <ExperiencePage
    title="Motorcoach Tours"
    tagline="Comfortable, guided group travel through Africa's most spectacular routes and destinations."
    heroImage="/images/motorcoach tours (2).jpg"
    description="Our motorcoach tours offer the perfect blend of comfort, community, and discovery. Travel in modern, air-conditioned coaches with expert guides, stopping at key landmarks, local restaurants, and hidden gems along the way."
    activities={['Guided Group Tours', 'Scenic Drives', 'Multi-Day Routes', 'City Circuits', 'Cultural Stops', 'Panoramic Sightseeing']}
    destinations={['South Africa', 'Morocco', 'Kenya', 'Ghana', 'Tanzania', 'Egypt']}
    highlights={[
      { emoji: '🚌', title: 'Garden Route', desc: 'South Africa\'s most scenic coastal drive from Cape Town to Port Elizabeth.' },
      { emoji: '🏜️', title: 'Sahara Circuit', desc: 'Morocco\'s imperial cities and Sahara Desert on a classic motorcoach circuit.' },
      { emoji: '🌍', title: 'East Africa Circuit', desc: 'Kenya and Tanzania\'s highlights — Nairobi, Amboseli, Serengeti, and Zanzibar.' },
      { emoji: '🏛️', title: 'Egypt Heritage Tour', desc: 'Cairo, Luxor, Aswan, and Abu Simbel on a fully guided motorcoach journey.' },
      { emoji: '🎵', title: 'West Africa Cultural Circuit', desc: 'Ghana and Senegal\'s cultural highlights — Cape Coast, Accra, Dakar, and Goree Island.' },
      { emoji: '🌅', title: 'Panoramic Sightseeing', desc: 'Purpose-built panoramic coaches for the most scenic routes across the continent.' },
    ]}
  />
)
export default Motorcoach
