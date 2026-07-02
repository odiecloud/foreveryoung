import React from 'react'
import EventCategoryPage from './EventCategoryPage'
const Festivals = () => (
  <EventCategoryPage
    title="Festivals"
    tagline="Celebrate Africa's rich heritage, music, and traditions at the continent's most vibrant festivals."
    heroImage="/images/Cultural Exchanges.jpg"
    description="Africa's festivals are among the world's most vibrant and authentic cultural experiences. From Calabar's street carnival to Chale Wote in Accra, FESTAC celebrations to Rwandan cultural festivals — we curate immersive festival travel packages."
    highlights={[
      { emoji: '🎵', title: 'Music Festivals', desc: 'Afrobeats, Afrojazz, and traditional music festivals across West and East Africa.' },
      { emoji: '🎭', title: 'Cultural Carnivals', desc: 'Calabar Festival, Chale Wote, and FESTAC — West Africa\'s greatest street celebrations.' },
      { emoji: '🥁', title: 'Traditional Ceremonies', desc: 'Witness authentic traditional ceremonies and cultural rites across the continent.' },
      { emoji: '🍽️', title: 'Food Festivals', desc: 'Culinary festivals celebrating African cuisine, street food, and traditional cooking.' },
      { emoji: '🎨', title: 'Arts Festivals', desc: 'Contemporary and traditional art festivals showcasing Africa\'s creative talent.' },
      { emoji: '🌍', title: 'Diaspora Festivals', desc: 'Homecoming festivals connecting the African diaspora with their cultural roots.' },
    ]}
  />
)
export default Festivals
