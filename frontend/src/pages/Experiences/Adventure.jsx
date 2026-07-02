import React from 'react'
import ExperiencePage from './ExperiencePage'
const Adventure = () => (
  <ExperiencePage
    title="Adventure Tours"
    tagline="Trek mountains, safari wildlife, and discover hidden gems across Africa and beyond."
    heroImage="/images/Adventure Tours.jpg"
    description="Our adventure tours are designed for those who seek the extraordinary. From gorilla trekking in Rwanda to summiting Kilimanjaro, every experience is curated for maximum impact and safety."
    activities={['Hiking', 'Safari', 'Wildlife Trekking', 'Mountain Climbing', 'White Water Rafting', 'Zip-lining']}
    destinations={['Rwanda', 'Kenya', 'Tanzania', 'Uganda', 'South Africa', 'Zambia']}
    highlights={[
      { emoji: '🦍', title: 'Gorilla Trekking', desc: 'Trek through Volcanoes National Park to encounter endangered mountain gorillas.' },
      { emoji: '🏔️', title: 'Kilimanjaro Climb', desc: 'Summit Africa\'s highest peak on a guided multi-day expedition.' },
      { emoji: '🌊', title: 'White Water Rafting', desc: 'Ride the rapids of the Nile at Jinja, Uganda — one of the world\'s best rafting destinations.' },
      { emoji: '🦁', title: 'Big Five Safari', desc: 'Track lion, leopard, elephant, buffalo, and rhino across Africa\'s greatest game reserves.' },
      { emoji: '🚵', title: 'Mountain Biking', desc: 'Cycle through Rwanda\'s thousand hills and Kenya\'s Rift Valley on guided bike tours.' },
      { emoji: '🏕️', title: 'Bush Camping', desc: 'Sleep under the stars in remote wilderness camps far from the tourist trail.' },
    ]}
  />
)
export default Adventure
