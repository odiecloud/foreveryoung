import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from '../ContinentPage'

const countries = [
  { name: 'Jamaica',          img: 'https://images.unsplash.com/photo-1585500399148-fb9e79a2e4e4?auto=format&fit=crop&w=800&q=80', desc: 'Reggae rhythms, Blue Mountains, and white-sand beaches at Negril and Montego Bay.' },
  { name: 'Barbados',         img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80', desc: 'Sophisticated island charm — coral-fringed beaches, rum distilleries, and vibrant culture.' },
  { name: 'The Bahamas',      img: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80', desc: '700+ islands of crystal-clear turquoise water, friendly sharks, and world-class diving.' },
  { name: 'Trinidad & Tobago',img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80', desc: 'Carnival capital of the Caribbean — steelpan birthplace, leatherback turtles, and exotic birdlife.' },
  { name: 'Cuba',             img: 'https://images.unsplash.com/photo-1500759285222-a95626b934cb?auto=format&fit=crop&w=800&q=80', desc: 'Vintage cars, vibrant salsa, colonial Havana, and unspoiled beaches — unlike anywhere else on Earth.' },
  { name: 'St. Lucia',        img: 'https://images.unsplash.com/photo-1554152671-4d625c76d012?auto=format&fit=crop&w=800&q=80', desc: 'Dramatic Piton peaks, lush rainforest, volcanic beaches, and world-class honeymoon resorts.' },
]

const whyItems = [
  { icon: Star,  title: 'Year-Round Sun',   desc: 'Perfect tropical weather with warm temperatures, cooling trade winds, and stunning sunsets.' },
  { icon: Globe, title: '7,000+ Islands',   desc: 'Endless variety — from laid-back Anguilla to vibrant Trinidad, every island has its own personality.' },
  { icon: Users, title: 'Warm Hospitality', desc: 'Caribbean people are renowned worldwide for their warmth, generosity, and infectious joie de vivre.' },
  { icon: MapPin, title: 'Crystal Waters',  desc: 'Some of the world\'s most beautiful coral reefs, sea turtles, and pristine white sand beaches.' },
]

const Caribbean = () => (
  <ContinentPage
    regionSlug="caribbean"
    regionName="The Caribbean"
    tagline="Island paradise awaits — from pristine white-sand beaches to vibrant carnival rhythms, crystal-clear waters, and cultures shaped by the crossroads of the world."
    heroImage="/images/omar-eagle-bG_xVUDGiQw-unsplash.jpg"
    accentFrom="#0c4a6e"
    accentTo="#0891b2"
    staticCountries={countries}
    whyItems={whyItems}
  />
)

export default Caribbean
