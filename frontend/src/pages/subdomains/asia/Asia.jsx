import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from '../ContinentPage'

const countries = [
  { name: 'Japan',     img: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80', desc: 'Cherry blossoms, ancient temples, bullet trains, and the perfect blend of tradition and ultramodernity.' },
  { name: 'Thailand',  img: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80', desc: 'Golden temples, floating markets, tropical islands, and legendary street food culture.' },
  { name: 'India',     img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80', desc: 'The Taj Mahal, Rajasthani palaces, backwaters of Kerala, and a billion stories waiting to be discovered.' },
  { name: 'Vietnam',   img: 'https://images.unsplash.com/photo-1557750255-c76072a7aad1?auto=format&fit=crop&w=800&q=80', desc: 'Ha Long Bay limestone karsts, ancient Hoi An lantern town, and pho so good it changes your life.' },
  { name: 'UAE',       img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80', desc: 'Dubai\'s futuristic skyline, Abu Dhabi\'s grand mosques, and luxury desert safari experiences.' },
  { name: 'Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', desc: 'Bali\'s rice terraces and temples, Komodo dragons, and 17,000 islands of tropical paradise.' },
]

const whyItems = [
  { icon: Star,   title: 'Spiritual Depth',     desc: 'Home to Buddhism, Hinduism, Islam, and countless spiritual traditions — a journey for the soul.' },
  { icon: Globe,  title: 'Culinary Wonders',    desc: 'From Japanese ramen to Indian curry, Thai street food to Vietnamese pho — Asia is a food paradise.' },
  { icon: Users,  title: 'Ancient Civilizations', desc: 'Walk the Great Wall, explore Angkor Wat, and stand before the Taj Mahal — history come alive.' },
  { icon: MapPin, title: 'Natural Extremes',    desc: 'Himalayan peaks, tropical rainforests, volcanic islands, and pristine coral reefs all in one continent.' },
]

const Asia = () => (
  <ContinentPage
    regionSlug="asia"
    regionName="Asia"
    tagline="The world's largest continent — ancient temples, neon-lit megacities, sacred mountains, and tropical paradise islands. Where every journey transforms your perspective on the world."
    heroImage="/images/christian-joudrey-9bdt03k4ujw-unsplash.jpg"
    accentFrom="#7c2d12"
    accentTo="#dc2626"
    staticCountries={countries}
    whyItems={whyItems}
  />
)

export default Asia
