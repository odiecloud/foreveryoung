import React from 'react'
import ExperiencePage from './ExperiencePage'
const RailTours = () => (
  <ExperiencePage
    title="Rail Tours"
    tagline="Journey through breathtaking landscapes aboard iconic trains — a timeless way to discover the world."
    heroImage="/images/Rail Tours.jpg"
    description="Rail travel offers a unique perspective on the world — slow enough to absorb the scenery, comfortable enough to relax, and social enough to meet fellow travelers. From the Blue Train in South Africa to scenic mountain railways, we curate unforgettable rail journeys."
    activities={['Scenic Rail Journeys', 'Luxury Train Travel', 'Mountain Railways', 'Heritage Trains', 'Cross-Country Routes', 'Rail & Stay Packages']}
    destinations={['South Africa', 'Tanzania', 'Kenya', 'Morocco', 'Europe', 'India']}
    highlights={[
      { emoji: '🚂', title: 'Blue Train', desc: 'South Africa\'s legendary luxury train between Pretoria and Cape Town — a moving five-star hotel.' },
      { emoji: '🏔️', title: 'Mountain Railways', desc: 'Scenic mountain rail routes through the Atlas Mountains and East African highlands.' },
      { emoji: '🌍', title: 'TAZARA Railway', desc: 'The historic Tanzania-Zambia railway through some of Africa\'s most remote wilderness.' },
      { emoji: '🇲🇦', title: 'Moroccan Rail', desc: 'Modern high-speed trains connecting Casablanca, Rabat, Fes, and Marrakech.' },
      { emoji: '🌅', title: 'Sunset Rail Journeys', desc: 'Timed departures to catch golden hour views across Africa\'s most scenic landscapes.' },
      { emoji: '🍷', title: 'Wine & Rail', desc: 'Combine South Africa\'s Winelands with luxury rail travel for the ultimate indulgence.' },
    ]}
  />
)
export default RailTours
