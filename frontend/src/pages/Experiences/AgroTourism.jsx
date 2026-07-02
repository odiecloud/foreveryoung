import React from 'react'
import ExperiencePage from './ExperiencePage'
const AgroTourism = () => (
  <ExperiencePage
    title="Agro Tourism"
    tagline="Discover agricultural innovation, agribusiness opportunities, and sustainable farming across Africa."
    heroImage="/images/yann-jacobsen-LeUZdLMpGLA-unsplash.jpg"
    description="Agro tourism connects travelers with the land, the people who work it, and the food systems that sustain communities. Explore coffee farms, cocoa plantations, tea estates, and agribusiness hubs."
    activities={['Farm Visits', 'Coffee Tasting', 'Cocoa Harvesting', 'Tea Picking', 'Agribusiness Tours', 'Sustainable Farming']}
    destinations={['Ghana', 'Kenya', 'Uganda', 'Rwanda', 'Ethiopia', 'Ivory Coast']}
    highlights={[
      { emoji: '☕', title: 'Coffee Farm Tours', desc: 'Visit Rwanda and Ethiopia\'s world-famous coffee farms from bean to cup.' },
      { emoji: '🍫', title: 'Cocoa Plantations', desc: 'Explore Ghana and Ivory Coast\'s cocoa farms — the source of the world\'s chocolate.' },
      { emoji: '🍵', title: 'Tea Estates', desc: 'Walk through Kenya\'s Kericho tea estates and learn the art of tea production.' },
      { emoji: '🌱', title: 'Sustainable Farming', desc: 'Learn about regenerative agriculture and food security innovations across Africa.' },
      { emoji: '🐄', title: 'Livestock Farming', desc: 'Experience pastoral communities and modern livestock management in East Africa.' },
      { emoji: '💼', title: 'Agribusiness Opportunities', desc: 'Connect with agricultural entrepreneurs and investment opportunities across the continent.' },
    ]}
  />
)
export default AgroTourism
