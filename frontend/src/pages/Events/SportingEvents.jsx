import React from 'react'
import EventCategoryPage from './EventCategoryPage'
const SportingEvents = () => (
  <EventCategoryPage
    title="Sporting Events"
    tagline="Major sporting events, marathons, and athletic competitions across Africa and the world."
    heroImage="/images/Sports Tourism.jpg"
    description="Sports tourism is one of the fastest-growing travel segments globally. We organize travel packages to major sporting events — from the Africa Cup of Nations to international marathons, rugby tournaments, and the Olympics."
    highlights={[
      { emoji: '⚽', title: 'Football Tournaments', desc: 'Africa Cup of Nations, CAF Champions League, and international football events.' },
      { emoji: '🏃', title: 'Marathons', desc: 'Nairobi, Cape Town, and Kigali marathons — run through Africa\'s most iconic cities.' },
      { emoji: '🏉', title: 'Rugby', desc: 'Rugby World Cup, Sevens tournaments, and African rugby championships.' },
      { emoji: '🎾', title: 'Tennis & Golf', desc: 'ATP/WTA tournaments and major golf championships across Africa and globally.' },
      { emoji: '🏊', title: 'Aquatic Sports', desc: 'Open water swimming events along Africa\'s stunning coastlines and lakes.' },
      { emoji: '🏋️', title: 'Athletics', desc: 'World Athletics Championships and Diamond League events featuring African champions.' },
    ]}
  />
)
export default SportingEvents
