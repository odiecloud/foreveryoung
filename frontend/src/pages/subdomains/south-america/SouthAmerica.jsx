import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from '../ContinentPage'

const countries = [
  { name: 'Brazil',    img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80', desc: 'The Amazon rainforest, Rio Carnival, Iguazu Falls, and the world\'s most passionate football culture.' },
  { name: 'Peru',      img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80', desc: 'Machu Picchu\'s lost citadel, the Sacred Valley, Lake Titicaca, and ancient Inca civilisation.' },
  { name: 'Argentina', img: 'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=800&q=80', desc: 'Patagonian glaciers, Buenos Aires tango, Mendoza wine country, and the dramatic Andes mountains.' },
  { name: 'Colombia',  img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80', desc: 'Colonial Cartagena, coffee country highlands, emerald Caribbean coast, and vibrant salsa culture.' },
  { name: 'Chile',     img: 'https://images.unsplash.com/photo-1547532182-a7d3e8c17fd5?auto=format&fit=crop&w=800&q=80', desc: 'Torres del Paine\'s dramatic peaks, Atacama Desert stargazing, Easter Island, and world-class wine.' },
]

const whyItems = [
  { icon: Star,   title: 'Natural Wonders',    desc: 'Amazon rainforest, Iguazu Falls, Patagonian glaciers, Galápagos Islands — nature beyond imagination.' },
  { icon: Globe,  title: 'Ancient Civilisations', desc: 'Inca, Aztec, Maya — thousands of years of extraordinary civilisations carved into the landscape.' },
  { icon: Users,  title: 'Carnival & Culture',  desc: 'Samba, tango, salsa — South America\'s music, dance, and festivals are the soul of the continent.' },
  { icon: MapPin, title: 'Diverse Ecosystems',  desc: 'From Atacama desert to Amazon jungle to Antarctic tundra — the most biodiverse continent on Earth.' },
]

const SouthAmerica = () => (
  <ContinentPage
    regionSlug="south-america"
    regionName="South America"
    tagline="Breathtaking landscapes where the Amazon breathes life into the world, Machu Picchu pierces the clouds, Iguazu thunders, and tango fills the Buenos Aires nights."
    heroImage="/images/lisanto-D-zjBZPoWGk-unsplash.jpg"
    accentFrom="#14532d"
    accentTo="#16a34a"
    staticCountries={countries}
    whyItems={whyItems}
  />
)

export default SouthAmerica
