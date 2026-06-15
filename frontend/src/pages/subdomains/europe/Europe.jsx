import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from '../ContinentPage'

const countries = [
  { name: 'France',      img: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80', desc: 'From the Eiffel Tower to Provence lavender fields — romance, cuisine, and timeless elegance.' },
  { name: 'Italy',       img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80', desc: 'The Colosseum, the Amalfi Coast, Venetian canals, and the finest cuisine in the world.' },
  { name: 'Spain',       img: 'https://images.unsplash.com/photo-1543785734-4b6e564642f8?auto=format&fit=crop&w=800&q=80', desc: 'Flamenco, Gaudí, tapas culture, and sun-drenched beaches along the Costa del Sol.' },
  { name: 'Greece',      img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80', desc: 'Santorini sunsets, ancient Athens, turquoise Aegean waters, and 6,000 islands to discover.' },
  { name: 'Portugal',    img: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=800&q=80', desc: 'Fado music, azulejo tiles, golden Algarve beaches, and Europe\'s westernmost cliffs.' },
  { name: 'Switzerland', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80', desc: 'Alpine peaks, pristine lakes, chocolate, watches, and the world\'s most breathtaking train journeys.' },
]

const whyItems = [
  { icon: Star,   title: 'World Heritage Sites',   desc: 'Europe has more UNESCO World Heritage Sites than any other continent — history at every turn.' },
  { icon: Globe,  title: 'Unmatched Diversity',     desc: '44 countries, 24 official languages, and centuries of art, architecture, and culture to explore.' },
  { icon: Users,  title: 'Superb Infrastructure',   desc: 'World-class rail networks, airports, and hospitality make Europe effortless to explore.' },
  { icon: MapPin, title: 'Four Seasons of Beauty',  desc: 'Whether it\'s skiing the Alps in winter or sailing the Greek islands in summer — Europe delivers.' },
]

const Europe = () => (
  <ContinentPage
    regionSlug="europe"
    regionName="Europe"
    tagline="Timeless elegance — from the romantic streets of Paris to the ancient ruins of Rome, medieval castles, and sweeping Alpine vistas. History, culture, and beauty at every turn."
    heroImage="/images/joss-woodhead-3wFRlwS91yk-unsplash.jpg"
    accentFrom="#1e1b4b"
    accentTo="#4f46e5"
    staticCountries={countries}
    whyItems={whyItems}
  />
)

export default Europe
