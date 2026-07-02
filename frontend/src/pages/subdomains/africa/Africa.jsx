import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from '../ContinentPage'

const countries = [
  { name: 'Rwanda',       img: '/images/Rwanda.jpg',      desc: 'Land of a thousand hills — gorillas, culture, and breathtaking landscapes.' },
  { name: 'Kenya',        img: '/images/Kenya.jpg',       desc: 'Safari capital of the world — the Maasai Mara, Amboseli, and coastal paradise.' },
  { name: 'Tanzania',     img: '/images/Tanzania.jpg',    desc: 'Serengeti, Kilimanjaro, and Zanzibar — Africa\'s crown jewel.' },
  { name: 'Ghana',        img: '/images/Ghana.jpg',       desc: 'Gateway to West Africa — rich history, vibrant culture, and warm hospitality.' },
  { name: 'South Africa', img: '/images/Southafrica.jpg', desc: 'The Rainbow Nation — Cape Town, Kruger, and world-class wine country.' },
  { name: 'Morocco',      img: '/images/Morroco.jpg',     desc: 'Where the Sahara meets the Atlantic — ancient medinas and golden dunes.' },
]

const whyItems = [
  { icon: Star,   title: 'Luxury Standards',      desc: 'Handpicked lodges, camps, and hotels that meet the highest international standards.' },
  { icon: Users,  title: 'Expert Local Guides',   desc: 'Licensed local guides with deep cultural knowledge and years of experience.' },
  { icon: Globe,  title: 'All 54 Countries',      desc: 'Access to tours across every corner of the African continent.' },
  { icon: MapPin, title: 'Off-the-Beaten Path',   desc: 'Discover hidden gems beyond the mainstream tourist trail.' },
]

const Africa = () => (
  <ContinentPage
    regionSlug="africa"
    regionName="Africa"
    tagline="The world's most extraordinary continent — ancient kingdoms, wild savannas, vibrant cities, and cultures that have shaped humanity for millennia."
    heroImage="/images/africa.jpg"
    accentFrom="#0c1f32"
    accentTo="#0369a1"
    staticCountries={countries}
    whyItems={whyItems}
    countryNames={['Rwanda', 'Kenya', 'Tanzania', 'Ghana', 'South Africa', 'Morocco', 'Uganda', 'Nigeria', 'Egypt']}
    showDestinationsSection={false}
    subRegions={[
      { name: 'East Africa', to: '/africa/east-africa', img: '/images/east africa.jpg', desc: 'Rwanda, Kenya, Tanzania, Uganda and more — gorillas, safaris, and the Indian Ocean coast.' },
      { name: 'West Africa', to: '/africa/west-africa', img: '/images/west africa.jpg', desc: 'Ghana, Nigeria, Senegal and more — ancient kingdoms, Afrobeats, and Atlantic coastlines.' },
      { name: 'Southern Africa', to: '/africa/southern-africa', img: '/images/south africa.jpg', desc: 'South Africa, Zimbabwe, Botswana and more — Victoria Falls, Kruger, and Table Mountain.' },
      { name: 'North Africa', to: '/africa/north-africa', img: '/images/north africa.jpg', desc: 'Morocco, Egypt, Tunisia and more — Sahara dunes, ancient wonders, and Mediterranean shores.' },
      { name: 'Central Africa', to: '/africa/central-africa', img: '/images/central africa.jpg', desc: 'DRC, Cameroon, Gabon and more — Congo rainforest, gorillas, and untouched wilderness.' },
    ]}
  />
)

export default Africa
