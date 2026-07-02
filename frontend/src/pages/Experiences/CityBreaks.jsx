import React from 'react'
import ExperiencePage from './ExperiencePage'
const CityBreaks = () => (
  <ExperiencePage
    title="City Breaks"
    tagline="Experience the energy of global cities through curated short-stay experiences and urban exploration."
    heroImage="/images/city breaks.jpg"
    description="City breaks are perfect for travelers who want to experience the pulse of a destination in a short time. From Kigali's clean streets to Marrakech's medinas, Dubai's skyline to Accra's nightlife — every city tells a unique story."
    activities={['City Tours', 'Shopping', 'Nightlife', 'Urban Culture', 'Food Tours', 'Architecture Walks']}
    destinations={['Kigali', 'Nairobi', 'Accra', 'Marrakech', 'Dubai', 'Cape Town', 'Lagos']}
    highlights={[
      { emoji: '🌆', title: 'Kigali', desc: 'One of Africa\'s cleanest and safest capitals — vibrant culture, world-class cuisine, and rich history.' },
      { emoji: '🏙️', title: 'Nairobi', desc: 'The world\'s only capital with a national park — safari by day, rooftop bars by night.' },
      { emoji: '🎵', title: 'Accra', desc: 'West Africa\'s cultural capital — Afrobeats, art galleries, beaches, and incredible street food.' },
      { emoji: '🕌', title: 'Marrakech', desc: 'Lose yourself in the souks, riads, and the legendary Jemaa el-Fna square.' },
      { emoji: '🏗️', title: 'Dubai', desc: 'The city of the future — iconic architecture, luxury shopping, and desert adventures.' },
      { emoji: '🌊', title: 'Cape Town', desc: 'Table Mountain, Boulders Beach penguins, and the Cape Winelands in one spectacular city.' },
    ]}
  />
)
export default CityBreaks
