import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from '../ContinentPage'

const countries = [
  { name: 'Costa Rica', img: 'https://images.unsplash.com/photo-1564344892-d7e8b0d313e1?auto=format&fit=crop&w=800&q=80', desc: 'Pristine rainforests, incredible biodiversity, active volcanoes, and the world\'s happiest people.' },
  { name: 'Panama',     img: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80', desc: 'The Panama Canal, San Blas Islands paradise, cloud forests, and vibrant Panama City skyline.' },
  { name: 'Guatemala',  img: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=800&q=80', desc: 'Mayan temples at Tikal, colonial Antigua, volcanic Lake Atitlán, and vibrant indigenous culture.' },
  { name: 'Belize',     img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80', desc: 'Great Blue Hole diving, Mayan ruins, barrier reef snorkeling, and Caribbean English charm.' },
  { name: 'Guatemala', img: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=800&q=80', desc: 'Ancient Mayan civilizations, colorful colonial cities, volcanic highlands, and Lake Atitlán\'s mystical beauty.' },
  { name: 'Nicaragua', img: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=800&q=80', desc: 'Colonial Granada, volcanic islands, pristine Pacific surf beaches, and warm hospitality.' },
  { name: 'Honduras', img: 'https://images.unsplash.com/photo-1535330380-cc7e9cd05c61?auto=format&fit=crop&w=800&q=80', desc: 'Copán Mayan ruins, Bay Islands diving paradise, and untouched Caribbean colony.' },
]

const whyItems = [
  { icon: Star,   title: 'Biodiversity Hotspot', desc: 'Home to 7% of Earth\'s biodiversity — sloths, jaguars, macaws, and ecosystems found nowhere else.' },
  { icon: Globe,  title: 'Mayan Civilization',   desc: 'Ancient temples, pyramids, and the descendants of one of history\'s greatest civilizations.' },
  { icon: Users,  title: 'Pura Vida Lifestyle',  desc: 'Costa Rica\'s "pure life" philosophy captures the region\'s laid-back, nature-focused way of living.' },
  { icon: MapPin, title: 'Dual Coast Paradise',  desc: 'Pacific surf breaks on one side, Caribbean coral reefs on the other — best of both oceans.' },
]

const CentralAmerica = () => (
  <ContinentPage
    regionSlug="central-america"
    regionName="Central America"
    tagline="Nature's paradise — cloud forests, pristine beaches, active volcanoes, ancient Mayan ruins, and some of the world's richest biodiversity compressed into a narrow tropical isthmus."
    heroImage="/images/lisanto-D-zjBZPoWGk-unsplash.jpg"
    accentFrom="#065f46"
    accentTo="#10b981"
    staticCountries={countries}
    whyItems={whyItems}
  />
)

export default CentralAmerica
