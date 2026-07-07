import React, { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Users, MapPin, Star, Globe, Camera, Sun, Heart, Flag, Map, Search } from 'lucide-react'
import Footer from '../../../components/Footer'
import SubdomainNav from '../SubdomainNav'
import CountryOpportunities from '../../../components/CountryOpportunities'
import { useCountryBySlug, useToursByCountry, useToursByDestinationCountry } from '../../../hooks/useConvex'
import useReveal from '../../../hooks/useReveal'

const FONT = "'Inter', system-ui, sans-serif"

const ICON_MAP = { globe: Globe, camera: Camera, star: Star, location: MapPin, sun: Sun, heart: Heart, map: Map, flag: Flag }

const TOUR_CATEGORIES = [
  { label: 'All Tours', value: null },
  { label: 'Adventure', value: 'adventure_tours' },
  { label: 'Cultural', value: 'cultural_tours' },
  { label: 'City Breaks', value: 'city_break_tours' },
  { label: 'Agro Tours', value: 'agro_tours' },
  { label: 'Rail Tours', value: 'rail_tours' },
  { label: 'Conferences', value: 'conference_tours' },
  { label: 'Cruises', value: 'cruises_tours' },
]

const COUNTRY_DATA = {
  'discover-rw': {
    name: 'Rwanda', heroImage: '/images/Rwanda.jpg',
    description: 'The Land of a Thousand Hills — where mountain gorillas roam ancient rainforests, rolling green hills stretch to the horizon, and a resilient nation has built one of Africa\'s most inspiring success stories.',
    highlights: [
      { icon: 'globe', title: 'Mountain Gorillas', desc: 'Trek through Volcanoes National Park to encounter endangered mountain gorillas in their natural habitat.' },
      { icon: 'map', title: 'Nyungwe Forest', desc: "One of Africa's oldest rainforests — home to chimpanzees, colobus monkeys, and 300+ bird species." },
      { icon: 'location', title: 'Thousand Hills', desc: "Rwanda's iconic rolling green hills create some of the most breathtaking landscapes on the continent." },
      { icon: 'star', title: 'Kigali City', desc: "One of Africa's cleanest and safest capitals — vibrant culture, world-class cuisine, and rich history." },
      { icon: 'sun', title: 'Akagera National Park', desc: "Big Five safari experiences in Rwanda's only savanna national park, bordering Tanzania." },
      { icon: 'heart', title: 'Lake Kivu', desc: 'Stunning freshwater lake on the Congo border — perfect for relaxation, kayaking, and island hopping.' },
    ],
  },
  'discover-ke': {
    name: 'Kenya', heroImage: '/images/Kenya.jpg',
    description: 'The safari capital of the world — where the Great Migration thunders across the Maasai Mara, snow-capped Kilimanjaro frames vast elephant herds, and the Indian Ocean coast offers paradise-level beaches.',
    highlights: [
      { icon: 'sun', title: 'Maasai Mara', desc: "Witness the Great Migration — over 1.5 million wildebeest crossing the Mara River in one of nature's greatest spectacles." },
      { icon: 'location', title: 'Mount Kenya', desc: "Africa's second highest peak offers world-class trekking through moorlands, glaciers, and alpine meadows." },
      { icon: 'globe', title: 'Amboseli', desc: 'Iconic views of Kilimanjaro framing vast elephant herds — one of the most photographed landscapes in Africa.' },
      { icon: 'heart', title: 'Diani Beach', desc: 'Pristine white sand beaches on the Indian Ocean coast — snorkeling, diving, and luxury beach resorts.' },
      { icon: 'star', title: 'Nairobi National Park', desc: "The world's only national park within a capital city — lions, rhinos, and giraffes against a city skyline." },
      { icon: 'flag', title: 'Maasai Culture', desc: 'Engage with the iconic Maasai people — their traditions, beadwork, and warrior culture are unforgettable.' },
    ],
  },
  'discover-tz': {
    name: 'Tanzania', heroImage: '/images/Tanzania.jpg',
    description: 'Africa\'s crown jewel — where the Serengeti hosts the world\'s greatest wildlife spectacle, Kilimanjaro pierces the clouds, and Zanzibar\'s spice-scented beaches await at the end of every adventure.',
    highlights: [
      { icon: 'sun', title: 'Serengeti', desc: 'Witness millions of wildebeest and zebra migrate across the endless golden plains in the greatest show on Earth.' },
      { icon: 'location', title: 'Mt. Kilimanjaro', desc: "Africa's highest peak at 5,895m — the world's tallest free-standing mountain and a bucket-list climb." },
      { icon: 'heart', title: 'Zanzibar', desc: 'Turquoise waters, coral reefs, spice farms, and historic Stone Town on the Indian Ocean island paradise.' },
      { icon: 'globe', title: 'Ngorongoro Crater', desc: "The world's largest intact volcanic caldera — a natural enclosure sheltering 30,000+ animals including the Big Five." },
      { icon: 'star', title: 'Selous Reserve', desc: "Africa's largest game reserve — remote, wild, and home to more elephants than anywhere else on the continent." },
      { icon: 'camera', title: 'Tarangire Park', desc: "Famous for its ancient baobab trees and massive elephant herds — a photographer's dream destination." },
    ],
  },
  'discover-gh': {
    name: 'Ghana', heroImage: '/images/Ghana.jpg',
    description: 'Gateway to West Africa — where ancient empires shaped the continent, vibrant culture pulses through every city, warm hospitality is legendary, and the roots of the African diaspora run deep.',
    highlights: [
      { icon: 'flag', title: 'Cape Coast Castle', desc: "UNESCO World Heritage Site — a powerful testament to the transatlantic slave trade and African resilience." },
      { icon: 'globe', title: 'Kumasi & Ashanti', desc: "Home of the Ashanti Kingdom — explore traditional crafts, kente cloth weaving, and royal palaces." },
      { icon: 'sun', title: 'Mole National Park', desc: "Ghana's largest wildlife sanctuary — elephants, antelopes, baboons, and over 300 bird species." },
      { icon: 'heart', title: 'Accra Nightlife', desc: "Vibrant capital city with world-class Afrobeats music scene, art galleries, and incredible street food." },
      { icon: 'location', title: 'Kakum Canopy Walk', desc: "Walk 40m above the rainforest floor on suspension bridges through pristine tropical forest." },
      { icon: 'star', title: 'Volta Region', desc: "Breathtaking landscapes, waterfalls, and Lake Volta — the world's largest artificial lake by surface area." },
    ],
  },
  'discover-za': {
    name: 'South Africa', heroImage: '/images/Southafrica.jpg',
    description: 'The Rainbow Nation — where Cape Town\'s iconic Table Mountain meets world-class wine estates, the Big Five roam Kruger National Park, and eleven official languages tell a story of extraordinary diversity.',
    highlights: [
      { icon: 'location', title: 'Cape Town', desc: "One of the world's most beautiful cities — Table Mountain, Boulders Beach penguins, and Cape Winelands." },
      { icon: 'sun', title: 'Kruger National Park', desc: "Africa's premier safari destination — 20,000 sq km of wilderness with the Big Five and 500+ bird species." },
      { icon: 'heart', title: 'Garden Route', desc: "South Africa's most scenic drive — dramatic coastline, ancient forests, whale watching, and charming towns." },
      { icon: 'star', title: 'Winelands', desc: "Stellenbosch, Franschhoek, and Paarl — world-class wine, gourmet food, and Cape Dutch architecture." },
      { icon: 'globe', title: 'Drakensberg', desc: "The 'Dragon Mountains' offer spectacular hiking, ancient San rock art, and breathtaking amphitheatre views." },
      { icon: 'flag', title: 'Robben Island', desc: "UNESCO Heritage Site where Nelson Mandela was imprisoned — a moving and essential piece of history." },
    ],
  },
  'discover-ma': {
    name: 'Morocco', heroImage: '/images/Morroco.jpg',
    description: 'Where the Sahara meets the Atlantic — ancient medinas echo with centuries of trade, the Atlas Mountains shelter Berber villages, and the golden dunes of the Sahara stretch endlessly to the horizon.',
    highlights: [
      { icon: 'location', title: 'Marrakech Medina', desc: "Lose yourself in the maze of souks, riads, and the legendary Jemaa el-Fna square — a UNESCO heritage site." },
      { icon: 'sun', title: 'Sahara Desert', desc: "Camel trek into the golden dunes of Erg Chebbi at sunrise — the most iconic experience in all of Morocco." },
      { icon: 'globe', title: 'Fes el-Bali', desc: "The world's largest car-free urban area — medieval alleyways, the famous tanneries, and historic madrasas." },
      { icon: 'heart', title: 'Chefchaouen', desc: "The legendary 'Blue City' — a dreamlike medina painted in shades of blue nestled in the Rif Mountains." },
      { icon: 'star', title: 'Atlas Mountains', desc: "Hike through Berber villages, dramatic gorges, and the highest peak in North Africa — Jebel Toubkal at 4,167m." },
      { icon: 'camera', title: 'Essaouira', desc: "A windswept Atlantic coastal city with a beautifully preserved Portuguese rampart and vibrant arts scene." },
    ],
  },
  'discover-ug': {
    name: 'Uganda', heroImage: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg',
    description: 'The Pearl of Africa — where mountain gorillas and chimpanzees share ancient forests, the mighty Nile begins its 6,000km journey, and the equator runs through one of the continent\'s most biodiverse nations.',
    highlights: [
      { icon: 'globe', title: 'Bwindi Forest', desc: "Home to almost half the world's remaining mountain gorillas — a once-in-a-lifetime trekking experience." },
      { icon: 'sun', title: 'Source of the Nile', desc: "Witness the birth of the world's longest river at Jinja — home to world-class white-water rafting and kayaking." },
      { icon: 'heart', title: 'Queen Elizabeth Park', desc: "Famous for its tree-climbing lions and massive hippo pods along the Kazinga Channel." },
      { icon: 'star', title: 'Kibale Forest', desc: "The world's best place to trek chimpanzees — a tropical paradise with 13 primate species." },
      { icon: 'location', title: 'Rwenzori Mountains', desc: "'Mountains of the Moon' — glaciers, crater lakes, and dramatic equatorial peaks along the DRC border." },
      { icon: 'flag', title: 'Lake Victoria', desc: "Africa's largest lake — a vast inland sea spanning three countries with island communities and rich fishing traditions." },
    ],
  },
  'discover-ng': {
    name: 'Nigeria', heroImage: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg',
    description: 'Africa\'s most populous nation and largest economy — a powerhouse of culture, music, film, and entrepreneurship where over 250 ethnic groups create an extraordinary mosaic of traditions and ambitions.',
    highlights: [
      { icon: 'star', title: 'Lagos', desc: "Africa's largest city — a relentless energy hub with world-class restaurants, beaches, art, and nightlife." },
      { icon: 'globe', title: 'Afrobeats Culture', desc: "The global epicentre of Afrobeats music — attend live shows, recording studios, and music festivals." },
      { icon: 'heart', title: 'Yankari Game Reserve', desc: "Nigeria's premier safari park — elephants, baboons, and warm spring pools in the northern savanna." },
      { icon: 'location', title: 'Abuja Architecture', desc: "A planned capital city with striking modernist architecture, the National Mosque, and Aso Rock landmark." },
      { icon: 'sun', title: 'Calabar Festival', desc: "West Africa's biggest street party — a month-long celebration of culture, music, and masquerade in December." },
      { icon: 'camera', title: 'Lekki Conservation', desc: "Walk Africa's longest canopy walkway through mangrove forests just outside Lagos city." },
    ],
  },
  'discover-eg': {
    name: 'Egypt', heroImage: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1600&q=80',
    description: 'The cradle of civilization — where the Great Pyramids of Giza have stood for 4,500 years, the Nile Valley harbours the world\'s greatest concentration of ancient monuments, and modern Cairo buzzes with 20 million souls.',
    highlights: [
      { icon: 'star', title: 'Giza Pyramids', desc: "The last surviving Wonder of the Ancient World — the Great Pyramid, Sphinx, and Valley Temple await." },
      { icon: 'location', title: 'Luxor Temples', desc: "The world's greatest open-air museum — Karnak, Valley of the Kings, and Hatshepsut's mortuary temple." },
      { icon: 'sun', title: 'Nile River Cruise', desc: "Sail between Luxor and Aswan on a traditional felucca or luxury cruise, passing ancient temples at every bend." },
      { icon: 'heart', title: 'Red Sea Riviera', desc: "Hurghada and Sharm el-Sheikh — world-class coral reefs, crystal waters, and luxury beach resorts." },
      { icon: 'globe', title: 'Cairo Museum', desc: "The Egyptian Museum houses over 120,000 artifacts including the treasures of Tutankhamun's tomb." },
      { icon: 'camera', title: 'Abu Simbel', desc: "Ramesses II's massive rock temples, relocated to save them from rising Nile waters — a UNESCO masterpiece." },
    ],
  },
}

const getImageSrc = (src) => {
  if (!src || typeof src !== 'string') return null
  if (src.startsWith('data:')) return src
  if (src.startsWith('http://') || src.startsWith('https://')) return src
  if (src.startsWith('/') && /\.(jpe?g|png|gif|webp|svg|avif)(\?.*)?$/i.test(src)) return src
  if (src.length > 100) {
    try {
      const head = atob(src.slice(0, 16))
      const mime = head.startsWith('\x89PNG') ? 'image/png'
        : head.startsWith('GIF8') ? 'image/gif'
        : 'image/jpeg'
      return `data:${mime};base64,${src}`
    } catch { return null }
  }
  return `/images/${src}`
}

const TourSkeleton = () => (
  <div className="cp-tours-grid">
    {[1,2,3].map(i => (
      <div key={i} style={{ borderRadius: '18px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', animation: 'skeleton-pulse 1.6s ease-in-out infinite', animationDelay: `${i * 0.15}s` }}>
        <div style={{ height: '175px', background: '#e2e8f0' }} />
        <div style={{ padding: '18px 20px' }}>
          <div style={{ height: '14px', background: '#e2e8f0', borderRadius: '8px', marginBottom: '10px', width: '78%' }} />
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '6px', marginBottom: '6px' }} />
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '6px', width: '60%' }} />
        </div>
      </div>
    ))}
  </div>
)

const CountryPage = ({ countrySlug }) => {
  useReveal()
  const [activeCategory, setActiveCategory] = useState(null)
  const [tourSearchTerm, setTourSearchTerm] = useState('')

  const data = COUNTRY_DATA[countrySlug] || {}
  const { name: countryName = countrySlug, heroImage = '', description = '', highlights = [] } = data

  useEffect(() => { document.title = `${countryName} Tours | Forever Young Tours` }, [countryName])

  const country = useCountryBySlug(countrySlug)
  const idTours = useToursByCountry(country?._id)
  const nameTours = useToursByDestinationCountry(countryName)

  const rawTours = (idTours && idTours.length > 0) ? idTours : nameTours
  const isLoadingTours = idTours === undefined && nameTours === undefined
  const allTours = rawTours ?? []
  const filteredTours = useMemo(() => {
    let tours = activeCategory ? allTours.filter(t => t.category === activeCategory) : allTours
    if (tourSearchTerm.trim()) {
      const term = tourSearchTerm.toLowerCase()
      tours = tours.filter(t => 
        t.name?.toLowerCase().includes(term) || 
        t.description?.toLowerCase().includes(term)
      )
    }
    return tours
  }, [allTours, activeCategory, tourSearchTerm])

  const getTourHref = (id) => {
    const isLocalDev = typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(window.location.hostname))
    return isLocalDev ? `/subdomains/country/${countrySlug}/tour/${id}` : `/tour/${id}`
  }

  const gradient = 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)'

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <style>{`
        .cp-tours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 22px;
        }
        .cp-highlights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .cp-travel-info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }
        .cp-section-pad { padding: 80px 24px; }
        .cp-filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          margin-bottom: 40px;
        }
        .country-hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          background-attachment: scroll;
        }
        @media (max-width: 768px) {
          .cp-section-pad { padding: 56px 16px; }
          .cp-filter-bar { gap: 6px; margin-bottom: 28px; }
        }
        @media (max-width: 640px) {
          .cp-tours-grid { grid-template-columns: 1fr; gap: 14px; }
          .cp-highlights-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
          .cp-travel-info-grid { grid-template-columns: 1fr; gap: 12px; }
        }
        @media (max-width: 420px) {
          .cp-section-pad { padding: 40px 14px; }
          .cp-highlights-grid { grid-template-columns: 1fr; }
        }
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <SubdomainNav label={countryName} />

      {/* ── HERO ── */}
      <section style={{ height: '100vh', minHeight: '580px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {heroImage && (
          <img
            src={heroImage}
            alt={countryName}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          />
        )}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(12,31,50,0.76) 0%, rgba(3,105,161,0.48) 55%, rgba(14,165,233,0.26) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px', maxWidth: '780px', margin: '0 auto', width: '100%' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '7px 18px', borderRadius: '9999px',
            background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.25)', marginBottom: '22px',
          }}>
            <MapPin size={12} style={{ color: '#7dd3fc' }} />
            <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 'clamp(0.6rem, 1.5vw, 0.72rem)', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: FONT }}>Forever Young Tours · Africa</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(2.4rem, 8vw, 5.5rem)', fontWeight: 900, color: 'white',
            lineHeight: 0.98, letterSpacing: '-0.04em', marginBottom: '20px',
            textShadow: '0 4px 20px rgba(0,0,0,0.4)', fontFamily: FONT,
          }}>
            <span style={{ fontWeight: 300, letterSpacing: '0.04em', fontFamily: "'Copperplate Light', 'Copperplate Gothic Light', 'Copperplate', sans-serif" }}>Discover</span>{' '}{countryName}
          </h1>
          <p style={{
            fontSize: 'clamp(0.9rem, 2vw, 1.12rem)', color: 'rgba(255,255,255,0.88)',
            lineHeight: 1.68, marginBottom: '36px', maxWidth: '560px',
            margin: '0 auto 36px', fontFamily: FONT,
          }}>
            {description}
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#tours" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(10px, 2vw, 13px) clamp(20px, 4vw, 30px)',
              borderRadius: '9999px', background: 'white', color: '#0369a1',
              fontWeight: 800, fontSize: 'clamp(0.82rem, 2vw, 0.95rem)',
              textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)',
              transition: 'transform 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Explore {countryName} <ArrowRight size={15} />
            </a>
            <a href="#highlights" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(10px, 2vw, 13px) clamp(20px, 4vw, 30px)',
              borderRadius: '9999px', background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)', border: '2px solid rgba(255,255,255,0.38)',
              color: 'white', fontWeight: 700,
              fontSize: 'clamp(0.82rem, 2vw, 0.95rem)', textDecoration: 'none',
              transition: 'transform 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              View Experiences
            </a>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', opacity: 0.55 }}>
          <span style={{ color: 'white', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: '1px', height: '36px', background: 'linear-gradient(to bottom, white, transparent)' }} />
        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      {highlights.length > 0 && (
        <section id="highlights" className="reveal-section cp-section-pad" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 56px)' }}>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Featured Experiences</span>
              <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '10px', fontFamily: FONT }}>Discover {countryName}</h2>
              <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '460px', margin: '0 auto', lineHeight: 1.65 }}>Experience the best of {countryName} through these handpicked adventures.</p>
            </div>
            <div className="cp-highlights-grid">
              {highlights.map((h, i) => {
                const IconComp = ICON_MAP[h.icon] || Star
                return (
                  <div key={i} className="reveal-item"
                    style={{ background: 'white', borderRadius: '16px', padding: 'clamp(18px, 3vw, 26px)', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 16px rgba(14,165,233,0.07)', transition: 'all 0.25s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(14,165,233,0.14)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.07)' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '13px', background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                      <IconComp size={20} style={{ color: '#0369a1' }} />
                    </div>
                    <h3 style={{ fontSize: 'clamp(0.88rem, 2vw, 1rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '7px', fontFamily: FONT }}>{h.title}</h3>
                    <p style={{ fontSize: 'clamp(0.78rem, 1.8vw, 0.875rem)', color: '#587089', lineHeight: 1.62 }}>{h.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── TRAVEL INFORMATION ── */}
      <section className="reveal-section cp-section-pad" style={{ background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 56px)' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Travel Information</span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '10px', fontFamily: FONT }}>Plan Your Journey to {countryName}</h2>
            <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '580px', margin: '0 auto', lineHeight: 1.65 }}>Essential information for visiting {countryName} — visas, health, safety, and travel tips.</p>
          </div>
          <div className="cp-travel-info-grid">
            <div className="reveal-item" style={{ background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)', borderRadius: '16px', padding: 'clamp(20px, 3vw, 30px)', border: '2px solid rgba(14,165,233,0.15)' }}>
              <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px', fontFamily: FONT }}>
                <Flag size={22} style={{ color: '#0ea5e9', flexShrink: 0 }} /> Visa Requirements
              </h3>
              <p style={{ fontSize: 'clamp(0.82rem, 1.8vw, 0.95rem)', color: '#587089', lineHeight: 1.65 }}>Most nationalities can obtain a visa on arrival or apply for an e-visa. Check with your local embassy for specific requirements.</p>
            </div>
            <div className="reveal-item" style={{ background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', borderRadius: '16px', padding: 'clamp(20px, 3vw, 30px)', border: '2px solid rgba(34,197,94,0.15)' }}>
              <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px', fontFamily: FONT }}>
                <Heart size={22} style={{ color: '#16a34a', flexShrink: 0 }} /> Health & Safety
              </h3>
              <p style={{ fontSize: 'clamp(0.82rem, 1.8vw, 0.95rem)', color: '#587089', lineHeight: 1.65 }}>Yellow fever vaccination required. Malaria prophylaxis recommended. {countryName} is one of Africa's safest destinations.</p>
            </div>
            <div className="reveal-item" style={{ background: 'linear-gradient(135deg, #fef3c7, #fde68a)', borderRadius: '16px', padding: 'clamp(20px, 3vw, 30px)', border: '2px solid rgba(234,179,8,0.15)' }}>
              <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px', fontFamily: FONT }}>
                <Sun size={22} style={{ color: '#d97706', flexShrink: 0 }} /> Best Time to Visit
              </h3>
              <p style={{ fontSize: 'clamp(0.82rem, 1.8vw, 0.95rem)', color: '#587089', lineHeight: 1.65 }}>Year-round destination. Dry season (June–September) ideal for trekking. Book permits well in advance for gorilla experiences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TOURS ── */}
      <section id="tours" className="reveal-section cp-section-pad" style={{ background: 'linear-gradient(180deg, #ecfeff 0%, #cffafe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(24px, 4vw, 36px)' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#cffafe', color: '#0369a1', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Featured Tours</span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '10px', fontFamily: FONT }}>{countryName} Travel Packages</h2>
            <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '460px', margin: '0 auto', lineHeight: 1.65 }}>Premium curated tours including {countryName} in 7 Days, Signature Circuits, and custom itineraries.</p>
          </div>

          {/* Tour Search Bar */}
          <div className="reveal-item" style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', zIndex: 1 }} />
              <input
                type="text"
                placeholder="Search tours..."
                value={tourSearchTerm}
                onChange={(e) => setTourSearchTerm(e.target.value)}
                style={{
                  width: '100%', padding: '14px 16px 14px 48px', borderRadius: '12px',
                  border: '2px solid #e5e7eb', fontSize: '1rem', fontFamily: FONT,
                  background: 'white', transition: 'border-color 0.2s', outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
          </div>

          {/* Category filter */}
          <div className="reveal-item cp-filter-bar">
            {TOUR_CATEGORIES.map(cat => {
              const active = activeCategory === cat.value
              return (
                <button key={cat.label} onClick={() => setActiveCategory(cat.value)}
                  style={{
                    padding: 'clamp(6px, 1.5vw, 8px) clamp(12px, 2.5vw, 20px)',
                    borderRadius: '9999px', fontSize: 'clamp(0.72rem, 1.8vw, 0.82rem)',
                    fontWeight: 600, cursor: 'pointer', fontFamily: FONT,
                    border: active ? 'none' : '1.5px solid #cbd5e1',
                    background: active ? 'linear-gradient(135deg, #0ea5e9, #0369a1)' : 'white',
                    color: active ? 'white' : '#374151',
                    boxShadow: active ? '0 4px 16px rgba(14,165,233,0.32)' : 'none',
                    transition: 'all 0.2s',
                    transform: active ? 'translateY(-1px)' : 'none',
                  }}>
                  {cat.label}
                </button>
              )
            })}
          </div>

          {isLoadingTours ? <TourSkeleton /> : filteredTours.length > 0 ? (
            <div className="cp-tours-grid">
              {filteredTours.map(tour => (
                <div key={tour._id} className="reveal-item"
                  style={{ background: 'white', borderRadius: '18px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', transition: 'all 0.28s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.15)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }}>
                  <div style={{ height: '175px', background: gradient, position: 'relative', overflow: 'hidden' }}>
                    {tour.imageUrl && <img src={getImageSrc(tour.imageUrl)} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)' }} />
                    {tour.category && (
                      <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '3px 9px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)' }}>
                        <span style={{ color: 'white', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{tour.category.replace(/_/g, ' ')}</span>
                      </div>
                    )}
                    {tour.featured && (
                      <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(245,158,11,0.95)', padding: '3px 9px', borderRadius: '9999px' }}>
                        <span style={{ color: 'white', fontSize: '0.65rem', fontWeight: 700 }}>⭐ Featured</span>
                      </div>
                    )}
                  </div>
                  <div style={{ padding: 'clamp(14px, 3vw, 20px)' }}>
                    <h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '7px', lineHeight: 1.35, fontFamily: FONT }}>{tour.name}</h3>
                    {tour.description && <p style={{ fontSize: '0.8rem', color: '#587089', lineHeight: 1.58, marginBottom: '10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{tour.description}</p>}
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
                      {tour.durationDays && <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#587089' }}><Clock size={11} style={{ color: '#0ea5e9' }} />{tour.durationDays} days</span>}
                      {tour.maxParticipants && <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#587089' }}><Users size={11} style={{ color: '#0ea5e9' }} />Max {tour.maxParticipants}</span>}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                      <Link to={getTourHref(tour._id)} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 16px', borderRadius: '9999px', background: gradient, color: 'white', fontSize: '0.76rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)' }}>
                        View <ArrowRight size={11} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="reveal-item" style={{ textAlign: 'center', padding: 'clamp(40px, 7vw, 72px) 24px', background: 'white', borderRadius: '18px', border: '2px solid rgba(14,165,233,0.1)' }}>
              <Globe size={48} style={{ color: '#bae6fd', marginBottom: '16px' }} />
              <p style={{ color: '#587089', fontSize: 'clamp(0.88rem, 2vw, 1rem)', marginBottom: '22px', maxWidth: '380px', margin: '0 auto 22px' }}>
                {activeCategory ? 'No tours in this category yet — check back soon.' : `Tours for ${countryName} are coming soon. Become a member for early access.`}
              </p>
              {!activeCategory && (
                <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 26px', borderRadius: '9999px', background: gradient, color: 'white', fontWeight: 700, textDecoration: 'none', fontSize: '0.9rem' }}>
                  Become a Member <ArrowRight size={14} />
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="reveal-section cp-section-pad" style={{ background: gradient, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '14px', fontFamily: FONT }}>Plan Your {countryName} Journey</h2>
          <p style={{ fontSize: 'clamp(0.92rem, 2vw, 1.05rem)', color: 'rgba(255,255,255,0.78)', marginBottom: '36px', lineHeight: 1.65 }}>
            Become a member to unlock exclusive pricing, early access, and private tours.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/membership" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(11px, 2vw, 14px) clamp(22px, 4vw, 32px)',
              borderRadius: '9999px', background: 'white', color: '#0369a1',
              fontWeight: 800, fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
              textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)',
            }}>
              Become a Member <ArrowRight size={15} />
            </Link>
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(11px, 2vw, 14px) clamp(22px, 4vw, 32px)',
              borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)',
              color: 'white', fontWeight: 700,
              fontSize: 'clamp(0.85rem, 2vw, 0.95rem)', textDecoration: 'none',
            }}>
              Custom Tour Request
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CountryPage
