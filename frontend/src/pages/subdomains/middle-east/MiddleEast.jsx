import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from '../ContinentPage'

const countries = [
  { name: 'UAE',        img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80', desc: 'Dubai\'s futuristic skyline, Abu Dhabi\'s grand mosques, and luxury desert safari experiences.' },
  { name: 'Jordan',     img: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=800&q=80', desc: 'Petra\'s rose-red rock temples, Dead Sea float, Wadi Rum desert, and ancient biblical history.' },
  { name: 'Oman',       img: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=800&q=80', desc: 'Dramatic desert landscapes, pristine beaches, ancient forts, and authentic Arabian hospitality.' },
  { name: 'Saudi Arabia', img: '/images/middleeast.jpg', desc: 'AlUla\'s ancient tombs, Red Sea diving, modern Riyadh, and the birthplace of Islam opening to tourism.' },
]

const whyItems = [
  { icon: Star,   title: 'Ancient Civilizations', desc: 'Mesopotamia, Persia, Arabia — the cradle of human civilization with 10,000 years of recorded history.' },
  { icon: Globe,  title: 'Modern Luxury',         desc: 'Dubai\'s Burj Khalifa, 7-star hotels, world-class shopping, and cutting-edge architecture.' },
  { icon: Users,  title: 'Warm Hospitality',      desc: 'Arabian hospitality is legendary — tea, dates, and a genuine welcome wherever you go.' },
  { icon: MapPin, title: 'Desert Wonders',        desc: 'Wadi Rum\'s Martian landscape, Dubai\'s golden dunes, and the Dead Sea — nature\'s extremes.' },
]

const MiddleEast = () => (
  <ContinentPage
    regionSlug="middle-east"
    regionName="Middle East"
    tagline="Where ancient history meets ultramodern luxury — from Petra's rose-red temples to Dubai's soaring towers, the Dead Sea to Arabian desert nights under endless stars."
    heroImage="/images/abdulrhman-alkhnaifer-kUANvJwGN4M-unsplash.jpg"
    accentFrom="#7c2d12"
    accentTo="#ea580c"
    staticCountries={countries}
    whyItems={whyItems}
  />
)

export default MiddleEast
