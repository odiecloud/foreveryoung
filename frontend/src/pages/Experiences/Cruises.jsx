import React from 'react'
import ExperiencePage from './ExperiencePage'
const Cruises = () => (
  <ExperiencePage
    title="Cruises"
    tagline="Luxury and experiential journeys across oceans, rivers, and coastal regions worldwide."
    heroImage="/images/Cruises.jpg"
    description="From the Indian Ocean to the Mediterranean, our cruise packages combine luxury travel with cultural discovery. Whether it's a Nile River cruise, a Caribbean island-hopping adventure, or a Mediterranean coastal voyage, we curate every detail."
    activities={['Ocean Cruises', 'River Cruises', 'Island Hopping', 'Luxury Travel', 'Snorkeling', 'Shore Excursions']}
    destinations={['Mediterranean', 'Caribbean', 'Indian Ocean', 'Nile River', 'East African Coast', 'West Africa']}
    highlights={[
      { emoji: '🚢', title: 'Ocean Cruises', desc: 'Luxury ocean liners connecting Africa, Europe, the Caribbean, and beyond.' },
      { emoji: '🌊', title: 'Nile River Cruise', desc: 'Sail between Luxor and Aswan passing ancient temples at every bend.' },
      { emoji: '🏝️', title: 'Caribbean Island Hopping', desc: 'Explore multiple Caribbean islands on a single curated cruise itinerary.' },
      { emoji: '🐠', title: 'Indian Ocean', desc: 'Zanzibar, Seychelles, Mauritius, and the Maldives — paradise on water.' },
      { emoji: '🌅', title: 'Sunset Dhow Cruises', desc: 'Traditional wooden dhow cruises along the East African Swahili coast.' },
      { emoji: '🍽️', title: 'Culinary Cruises', desc: 'Themed food and wine cruises celebrating African and global cuisine.' },
    ]}
  />
)
export default Cruises
