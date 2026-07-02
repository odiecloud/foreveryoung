import React from 'react'
import EventCategoryPage from './EventCategoryPage'
const CulturalEvents = () => (
  <EventCategoryPage
    title="Cultural Events"
    tagline="Art exhibitions, heritage celebrations, and community gatherings that connect you to Africa's soul."
    heroImage="/images/cultural exchange.jpg"
    description="Cultural events are the heartbeat of Africa's communities. From art exhibitions in Kigali to heritage celebrations in Accra, we curate cultural event travel packages that go beyond tourism — creating genuine connection and understanding."
    highlights={[
      { emoji: '🎨', title: 'Art Exhibitions', desc: 'Contemporary African art exhibitions in Kigali, Lagos, Nairobi, and Cape Town.' },
      { emoji: '🏛️', title: 'Heritage Celebrations', desc: 'National heritage days, independence celebrations, and historical commemorations.' },
      { emoji: '📚', title: 'Literary Festivals', desc: 'African literature festivals celebrating the continent\'s storytelling traditions.' },
      { emoji: '🎬', title: 'Film Festivals', desc: 'Nollywood, Kenyan, and pan-African film festivals showcasing African cinema.' },
      { emoji: '🕺', title: 'Dance & Performance', desc: 'Traditional and contemporary dance performances and theatre productions.' },
      { emoji: '🌍', title: 'Community Events', desc: 'Grassroots community events that offer authentic cultural immersion experiences.' },
    ]}
  />
)
export default CulturalEvents
