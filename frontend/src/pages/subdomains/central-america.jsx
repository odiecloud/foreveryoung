import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from './ContinentPage';

const countries = [
  { name: 'Costa Rica', img: 'https://images.unsplash.com/photo-1621208648486-6cf6293c346b?auto=format&fit=crop&w=800&q=80', desc: 'Pura Vida paradise — rainforests, volcanoes, pristine beaches, and the world\'s happiest people.' },
  { name: 'Panama', img: 'https://images.unsplash.com/photo-1558624232-75ee22af7a26?auto=format&fit=crop&w=800&q=80', desc: 'Where two oceans meet — the Panama Canal, tropical islands, indigenous cultures, and vibrant Panama City.' },
  { name: 'Belize', img: 'https://images.unsplash.com/photo-1544125992-c26977221815?auto=format&fit=crop&w=800&q=80', desc: 'The Great Blue Hole, Mayan ruins, Caribbean beaches, and the world\'s second-largest barrier reef.' },
  { name: 'Guatemala', img: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=800&q=80', desc: 'Ancient Mayan civilizations, colorful colonial cities, volcanic highlands, and Lake Atitlán\'s mystical beauty.' },
  { name: 'Nicaragua', img: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=800&q=80', desc: 'Colonial Granada, volcanic islands, pristine Pacific surf beaches, and warm hospitality.' },
  { name: 'Honduras', img: 'https://images.unsplash.com/photo-1535330380-cc7e9cd05c61?auto=format&fit=crop&w=800&q=80', desc: 'Copán Mayan ruins, Bay Islands diving paradise, and untouched Caribbean colony.' },
];

const whyItems = [
  { icon: Star, title: 'Biodiversity Hotspot', desc: 'Central America contains 7% of the worlds biodiversity despite being only 0.5% of the planets surface.' },
  { icon: Globe, title: 'Ancient Civilizations', desc: 'Home to magnificent Mayan ruins — Tikal, Copán, and countless archaeological treasures waiting to be explored.' },
  { icon: Users, title: 'Pura Vida Lifestyle', desc: 'Experience the laid-back "pure life" philosophy that makes Costa Rica one of the worlds happiest nations.' },
  { icon: MapPin, title: 'Two Ocean Access', desc: 'The only region on Earth where you can swim in both the Pacific and Caribbean on the same day.' },
]

const CentralAmerica = () => (
  <ContinentPage
    regionSlug="central-america"
    regionName="Central America"
    tagline="The bridge between continents — where ancient Mayan temples rise from jungle canopies, volcanic peaks touch the clouds, and turquoise waters lap against pristine Pacific and Caribbean shores."
    heroImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80"
    accentFrom="#15803d"
    accentTo="#16a34a"
    staticCountries={countries}
    whyItems={whyItems}
  />
)

export default CentralAmerica
