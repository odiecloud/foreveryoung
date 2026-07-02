import React from 'react'
import ExperiencePage from './ExperiencePage'
const CustomTravel = () => (
  <ExperiencePage
    title="Custom Travel"
    tagline="Personalized itineraries designed around your unique interests, schedule, and travel style."
    heroImage="/images/justin-lane-fzsJesR92jE-unsplash.jpg"
    description="No two travelers are the same. Our custom travel service creates bespoke itineraries from scratch — whether you want a solo adventure, a family holiday, a honeymoon, or a group expedition. Tell us your dream and we'll build it."
    activities={['Tailored Itineraries', 'Private Tours', 'Flexible Schedules', 'Personal Guides', 'Luxury Add-ons', 'Special Occasions']}
    destinations={['Worldwide', 'Africa', 'Caribbean', 'Europe', 'Asia', 'Middle East']}
    highlights={[
      { emoji: '✏️', title: 'Bespoke Itineraries', desc: 'Every itinerary is built from scratch based on your interests, budget, and travel dates.' },
      { emoji: '👤', title: 'Private Guides', desc: 'Dedicated local guides who speak your language and know every hidden gem.' },
      { emoji: '🏨', title: 'Handpicked Accommodation', desc: 'From boutique lodges to luxury resorts — we select properties that match your style.' },
      { emoji: '💍', title: 'Special Occasions', desc: 'Honeymoons, anniversaries, birthdays, and milestone celebrations made unforgettable.' },
      { emoji: '👨‍👩‍👧‍👦', title: 'Family Travel', desc: 'Child-friendly itineraries with activities and accommodation suited for all ages.' },
      { emoji: '📞', title: '24/7 Support', desc: 'A dedicated travel manager available around the clock throughout your journey.' },
    ]}
  />
)
export default CustomTravel
