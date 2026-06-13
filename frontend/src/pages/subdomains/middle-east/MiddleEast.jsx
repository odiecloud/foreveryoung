import React from 'react'
import { Globe, Users, Star, MapPin } from 'lucide-react'
import ContinentPage from '../ContinentPage'

const countries = [
  { name: 'UAE',          img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80', desc: "Dubai's futuristic skyline, Abu Dhabi's grand Sheikh Zayed Mosque, and luxury desert safari experiences." },
  { name: 'Saudi Arabia', img: 'https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=800&q=80', desc: "Al-Ula's ancient Nabataean city, Riyadh's modern skyline, and the sacred city of Mecca — a kingdom transforming itself." },
  { name: 'Jordan',       img: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=800&q=80', desc: "The ancient rock city of Petra, Wadi Rum's Mars-like desert, and the therapeutic Dead Sea await." },
  { name: 'Oman',         img: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=800&q=80', desc: "Muscat's grand mosques, Wahiba Sands desert, dramatic fjords of Musandam, and authentic Arabian hospitality." },
  { name: 'Qatar',        img: 'https://images.unsplash.com/photo-1574482620826-50822c606925?auto=format&fit=crop&w=800&q=80', desc: "Doha's futuristic Museum of Islamic Art, the cultural Souq Waqif, and world-class dining and events." },
  { name: 'Israel',       img: 'https://images.unsplash.com/photo-1538230420173-37873a1bc31f?auto=format&fit=crop&w=800&q=80', desc: "Jerusalem's Old City, Tel Aviv's vibrant beach culture, the Dead Sea, and millennia of living history." },
]

const whyItems = [
  { icon: Star,   title: 'Legendary Hospitality', desc: 'Arabian hospitality is world-renowned — guests are treated like royalty throughout the region.' },
  { icon: Globe,  title: 'Ancient to Ultra-Modern', desc: "From 2,000-year-old Nabataean cities to the world's tallest buildings — the contrast is breathtaking." },
  { icon: Users,  title: 'Rich Cultural Tapestry',  desc: 'Diverse civilisations, religions, and traditions coexist — creating one of the most fascinating cultural destinations on Earth.' },
  { icon: MapPin, title: 'Extraordinary Landscapes', desc: 'Red sand dunes, turquoise wadis, dramatic mountain ranges, and pristine coastlines across every country.' },
]

const MiddleEast = () => (
  <ContinentPage
    regionSlug="middle-east"
    regionName="The Middle East"
    tagline="Where ancient civilisations meet ultramodern vision — from the rose-red city of Petra to Dubai's gleaming skyline, Oman's pristine wadis and the legendary hospitality of the Arabian Peninsula."
    heroImage="/images/middleEast.jpg"
    accentFrom="#78350f"
    accentTo="#d97706"
    staticCountries={countries}
    whyItems={whyItems}
  />
)

export default MiddleEast
