import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from '../ContinentPage'

const countries = [
  { name: 'Australia',     img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80', desc: 'Great Barrier Reef, Uluru, Sydney Opera House, and vast outback wilderness across the Lucky Country.' },
  { name: 'New Zealand',   img: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80', desc: 'Fiordland\'s dramatic fjords, Hobbiton\'s rolling hills, and world-class adventure sports at every turn.' },
  { name: 'Fiji',          img: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&w=800&q=80', desc: '333 islands of crystal-clear lagoons, overwater bungalows, coral reefs, and legendary hospitality.' },
  { name: 'French Polynesia', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80', desc: 'Bora Bora\'s iconic lagoon, Moorea\'s volcanic peaks, and the most romantic destination on Earth.' },
]

const whyItems = [
  { icon: Star,   title: 'Pristine Nature',     desc: 'The world\'s cleanest air, oldest rainforests, and most unique wildlife found nowhere else on Earth.' },
  { icon: Globe,  title: 'Pacific Wonders',     desc: 'The Great Barrier Reef, Milford Sound, and Bora Bora lagoon — the Pacific\'s greatest natural treasures.' },
  { icon: Users,  title: 'Indigenous Culture',  desc: 'Maori, Aboriginal, and Pacific Islander cultures offer profound, authentic travel experiences.' },
  { icon: MapPin, title: 'Adventure Capital',   desc: 'Bungee jumping, sky diving, surfing, and diving — New Zealand and Australia invented adventure tourism.' },
]

const Oceania = () => (
  <ContinentPage
    regionSlug="oceania"
    regionName="Oceania"
    tagline="Where the Pacific meets paradise — coral seas, dramatic fjords, ancient Aboriginal dreamtime, Maori traditions, and the world's most extraordinary wildlife await your discovery."
    heroImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80"
    accentFrom="#0c4a6e"
    accentTo="#0284c7"
    staticCountries={countries}
    whyItems={whyItems}
  />
)

export default Oceania
