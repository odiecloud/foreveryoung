import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from '../ContinentPage'

const countries = [
  { name: 'United States', img: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=800&q=80', desc: 'From New York City to the Grand Canyon, Yellowstone to New Orleans — a continent within a country.' },
  { name: 'Canada',        img: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80', desc: 'Banff\'s turquoise lakes, Niagara Falls, multicultural Toronto, and the Northern Lights in the Yukon.' },
  { name: 'Mexico',        img: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80', desc: 'Ancient Mayan temples, Tulum beaches, vibrant Mexico City culture, and the world\'s best mezcal.' },
]

const whyItems = [
  { icon: Star,   title: 'Epic Landscapes',   desc: 'From Arctic tundra to tropical beaches, towering Rockies to sweeping prairies — nature on an epic scale.' },
  { icon: Globe,  title: 'World-Class Cities', desc: 'New York, Chicago, Toronto, Mexico City — iconic urban experiences unlike anywhere else.' },
  { icon: Users,  title: 'Cultural Diversity', desc: 'Indigenous traditions, immigrant cultures, and modern innovation blend into a uniquely American tapestry.' },
  { icon: MapPin, title: 'Road Trip Nation',   desc: 'Route 66, the Pacific Coast Highway, the Icefields Parkway — the greatest drives on the planet.' },
]

const NorthAmerica = () => (
  <ContinentPage
    regionSlug="north-america"
    regionName="North America"
    tagline="Epic adventures from coast to coast — where skyscraper cities meet vast wilderness, ancient Mayan civilizations, Arctic splendour, and the world's most iconic road trips await."
    heroImage="/images/sophia-simoes-caxORE4n3ic-unsplash.jpg"
    accentFrom="#1c1917"
    accentTo="#b45309"
    staticCountries={countries}
    whyItems={whyItems}
  />
)

export default NorthAmerica
