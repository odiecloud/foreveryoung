import React from 'react'
import ExperiencePage from './ExperiencePage'
const CulturalTourism = () => (
  <ExperiencePage
    title="Cultural Tourism"
    tagline="Engage deeply with local communities, traditions, and heritage across Africa and the world."
    heroImage="/images/Cultural Exchanges.jpg"
    description="Cultural tourism goes beyond sightseeing — it's about genuine connection. Meet local artisans, attend traditional ceremonies, learn indigenous languages, and understand the stories that shape each destination."
    activities={['Community Visits', 'Traditional Ceremonies', 'Local Cuisine', 'Heritage Sites', 'Craft Workshops', 'Language Immersion']}
    destinations={['Rwanda', 'Morocco', 'Ghana', 'Ethiopia', 'Kenya', 'South Africa']}
    highlights={[
      { emoji: '🎭', title: 'Traditional Ceremonies', desc: 'Witness and participate in authentic cultural ceremonies from Maasai dances to Rwandan Intore.' },
      { emoji: '🏛️', title: 'UNESCO Heritage Sites', desc: 'Visit Africa\'s most significant UNESCO World Heritage Sites with expert local guides.' },
      { emoji: '🍽️', title: 'Culinary Experiences', desc: 'Cook with local families, visit markets, and taste authentic regional cuisines.' },
      { emoji: '🎨', title: 'Artisan Workshops', desc: 'Learn traditional crafts — kente weaving, pottery, beadwork, and wood carving.' },
      { emoji: '📖', title: 'Storytelling Traditions', desc: 'Engage with griots, elders, and storytellers who carry centuries of oral history.' },
      { emoji: '🕌', title: 'Sacred Sites', desc: 'Explore mosques, churches, temples, and sacred natural sites with cultural sensitivity.' },
    ]}
  />
)
export default CulturalTourism
