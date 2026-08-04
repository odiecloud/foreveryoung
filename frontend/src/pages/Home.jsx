import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import { useFeaturedTours, useFeaturedCountries, useRegionsWithCountries, useCountries, useRegions } from '../hooks/useApi'
import FeaturedDestination from '../components/FeaturedDestination'
import SearchBar from '../components/SearchBar'
import FeaturedOpportunities from '../components/FeaturedOpportunities'
import { CheckCircle, Zap, Globe, Star, ArrowRight, Briefcase, Lightbulb, Users, TrendingUp, MapPin, Clock, Search, Mountain, Ship, Building2, Leaf, Trophy, Mic2, Bus, Train, Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import { HiMap, HiFlag, HiBuildingOffice2, HiSparkles, HiGlobeAlt, HiTicket, HiTrophy, HiMicrophone, HiPresentationChartLine, HiTruck, HiUserCircle, HiShieldCheck, HiPhone } from 'react-icons/hi2'
import { GiJourney, GiEarthAfricaEurope } from 'react-icons/gi'
import { IoIosBoat } from 'react-icons/io'
import { PiFarmFill } from 'react-icons/pi'
import { MdAgriculture, MdFamilyRestroom } from 'react-icons/md'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCoverflow, Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/navigation'
import { buildCountryPageUrl } from '../utils/subdomain'

const SLUG_MAP = {
  'Rwanda': 'discover-rw', 'Kenya': 'discover-ke', 'Ghana': 'discover-gh',
  'Morocco': 'discover-ma', 'Tanzania': 'discover-tz', 'South Africa': 'discover-za',
  'Uganda': 'discover-ug', 'Nigeria': 'discover-ng', 'Egypt': 'discover-eg',
  'Africa': 'africa', 'Caribbean': 'caribbean', 'Europe': 'europe',
  'Asia': 'asia', 'North America': 'north-america', 'South America': 'south-america',
  'Oceania': 'oceania',
}
const COUNTRY_SLUGS = new Set(['discover-rw','discover-ke','discover-gh','discover-ma','discover-tz','discover-za','discover-ug','discover-ng','discover-eg'])
const FONT = "'Inter', system-ui, sans-serif"
const CONTINENT_IMAGES = {
  africa:          '/images/africa.jpg',
  asia:            '/images/christian-joudrey-9bdt03k4ujw-unsplash.jpg',
  oceania:         '/images/philip-davis-D36S9FOHl-g-unsplash.jpg',
  caribbean:       '/images/stlucia.jpg',
  'central-america': '/images/costarica.jpg',
  europe:          '/images/joss-woodhead-3wFRlwS91yk-unsplash.jpg',
  'middle-east':   '/images/abdulrhman-alkhnaifer-kUANvJwGN4M-unsplash.jpg',
  'north-america': '/images/sophia-simoes-caxORE4n3ic-unsplash.jpg',
  'south-america': '/images/lisanto-D-zjBZPoWGk-unsplash.jpg',
}

const getDestinationHref = (name) => {
  const countrySlug = {
    Rwanda: 'visit-rw',
    Kenya: 'visit-ke',
    Ghana: 'visit-gh',
    Morocco: 'visit-ma',
    Tanzania: 'visit-tz',
    'South Africa': 'visit-za',
    Uganda: 'visit-ug',
    Nigeria: 'visit-ng',
    Egypt: 'visit-eg',
    Canada: 'visit-ca',
    'United States': 'visit-us',
  }[name]

  if (countrySlug) return buildCountryPageUrl(countrySlug)

  const slug = SLUG_MAP[name]
  if (!slug) return `/tours/all`
  return `/discover/${slug}`
}

const NAVBAR_CONTINENTS = [
  { label: 'Africa',          slug: 'africa' },
  { label: 'Asia',            slug: 'asia' },
  { label: 'Asia Pacific',    slug: 'oceania' },
  { label: 'Caribbean',       slug: 'caribbean' },
  { label: 'Central America', slug: 'central-america' },
  { label: 'Europe',          slug: 'europe' },
  { label: 'Middle East',     slug: 'middle-east' },
  { label: 'North America',   slug: 'north-america' },
  { label: 'South America',   slug: 'south-america' },
]

const CONTINENT_DESCS = {
  africa: 'From the Serengeti to Cape Town, explore wildlife, vibrant cultures, and luxury safari stays across the continent.',
  asia: 'Ancient temples, bustling megacities, and dramatic landscapes await from the Himalayas to island paradises.',
  oceania: 'Ocean adventures, island escapes, and rich cultural journeys across Australia, New Zealand, and the Pacific.',
  caribbean: 'Sun-soaked islands, turquoise seas, and beachfront luxury across the Caribbean.',
  'central-america': 'Rainforests, volcanoes, and coastal charm through Central America’s most inspiring destinations.',
  europe: 'Iconic cities, timeless history, and scenic escapes across Europe’s distinctive regions.',
  'middle-east': 'Luxury, ancient wonders, and desert adventures in the Middle East’s most compelling destinations.',
  'north-america': 'From national parks to vibrant cities, North America delivers bold landscapes and unforgettable journeys.',
  'south-america': 'Rainforests, mountains, and iconic culture combine for unforgettable travel through South America.',
}

const DEST_TYPES = [
  { label: 'Adventure Tours',     value: 'adventure_tours' },
  { label: 'Cultural Tours',      value: 'cultural_tours' },
  { label: 'City Breaks',         value: 'city_break_tours' },
  { label: 'Agro Tours',          value: 'agro_tours' },
  { label: 'Cruises',             value: 'cruises_tours' },
  { label: 'Sports Tourism',      value: 'sports_tours' },
  { label: 'Conferences & Expos', value: 'conference_tours' },
  { label: 'Motorcoach Tours',    value: 'motorcoach_tours' },
  { label: 'Rail Tours',          value: 'rail_tours' },
]

const ALL_HOME_DESTINATIONS = [
  { name: 'United States', continent: 'north-america' },
  { name: 'Canada',        continent: 'north-america' },
  { name: 'Rwanda',        continent: 'africa' },
  { name: 'Kenya',         continent: 'africa' },
  { name: 'Tanzania',      continent: 'africa' },
  { name: 'Ghana',         continent: 'africa' },
  { name: 'South Africa',  continent: 'africa' },
  { name: 'Morocco',       continent: 'africa' },
  { name: 'Uganda',        continent: 'africa' },
  { name: 'Nigeria',       continent: 'africa' },
  { name: 'Egypt',         continent: 'africa' },
  { name: 'Jamaica',       continent: 'caribbean' },
  { name: 'Colombia',      continent: 'south-america' },
  { name: 'Japan',         continent: 'asia' },
  { name: 'France',        continent: 'europe' },
  { name: 'UAE',           continent: 'middle-east' },
  { name: 'Costa Rica',    continent: 'central-america' },
  { name: 'Australia',     continent: 'oceania' },
  { name: 'Brazil',        continent: 'south-america' },
  { name: 'Senegal',       continent: 'africa' },
]

const DESTINATION_TYPE_ITEMS = [
  { title: 'Adventure', count: '1,200+ Destinations', value: 'adventure_tours', icon: 'GiJourney', accent: '#0369a1' },
  { title: 'Agro-Tours', count: '800+ Destinations', value: 'agro_tours', icon: 'MdAgriculture', accent: '#16a34a' },
  { title: 'City Breaks', count: '1,500+ Destinations', value: 'city_break_tours', icon: 'HiBuildingOffice2', accent: '#0f766e' },
  { title: 'Cultural Exchanges', count: '1,800+ Destinations', value: 'cultural_tours', icon: 'PiFarmFill', accent: '#7c3aed' },
  { title: 'Cruises', count: '600+ Destinations', value: 'cruises_tours', icon: 'IoIosBoat', accent: '#0284c7' },
  { title: 'Heritage', count: '700+ Destinations', value: 'cultural_tours', icon: 'MdFamilyRestroom', accent: '#b45309' },
  { title: 'Rail Tours', count: '450+ Destinations', value: 'rail_tours', icon: 'HiTicket', accent: '#f97316' },
  { title: 'Sports Tours', count: '900+ Destinations', value: 'sports_tours', icon: 'HiTrophy', accent: '#dc2626' },
  { title: 'Conferences', count: '300+ Destinations', value: 'conference_tours', icon: 'HiMicrophone', accent: '#4f46e5' },
  { title: 'Expos', count: '150+ Destinations', value: 'conference_tours', icon: 'HiPresentationChartLine', accent: '#0891b2' },
  { title: 'Motorcoach Tours', count: '500+ Destinations', value: 'motorcoach_tours', icon: 'HiTruck', accent: '#475569' },
]

const DESTINATION_ICON_MAP = {
  GiJourney,
  MdAgriculture,
  HiBuildingOffice2,
  PiFarmFill,
  IoIosBoat,
  MdFamilyRestroom,
  HiTicket,
  HiTrophy,
  HiMicrophone,
  HiPresentationChartLine,
  HiTruck,
}

const DESTINATION_FEATURES = [
  { title: 'Personalized Experiences', desc: 'We tailor every journey to your style, pace, and priorities.', icon: 'HiUserCircle' },
  { title: 'Trusted Worldwide', desc: 'Verified partners in 195+ countries.', icon: 'GiEarthAfricaEurope' },
  { title: 'Best Price Guarantee', desc: 'Competitive rates, real value, always.', icon: 'HiShieldCheck' },
  { title: '24/7 Travel Support', desc: 'We are with you every step of the way.', icon: 'HiPhone' },
]

const DEST_TYPE_COUNTS = [120, 85, 150, 180, 60, 70, 45, 90, 30, 15, 50]

const DestinationTypeSection = ({ navigate }) => {
  const [destIdx, setDestIdx] = useState(0)
  const [visibleCount, setVisibleCount] = useState(6)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisibleCount(2)
      else if (window.innerWidth < 1024) setVisibleCount(4)
      else setVisibleCount(6)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxDestIdx = Math.max(0, DESTINATION_TYPE_ITEMS.length - visibleCount)

  return (
    <section style={{ background: '#f8fafc', padding: '36px 0 40px' }}>
      <style>{`
        .dest-type-header { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 16px; margin-bottom: 20px; }
        .dest-type-head-text { justify-self: center; min-width: 0; width: 100%; }
        .dest-nav-control { display: flex; gap: 8px; justify-self: end; flex-shrink: 0; }
        .dest-type-track { display: flex; gap: 12px; transition: transform 0.4s cubic-bezier(0.22,1,0.36,1); }
        .dest-type-card {
          flex: 0 0 calc((100% - 5 * 12px) / 6);
          background: white;
          border: 1px solid #e8edf2;
          border-radius: 14px;
          box-shadow: 0 1px 3px rgba(15,23,42,0.06), 0 4px 16px rgba(15,23,42,0.07);
          padding: 16px 10px 14px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-align: center;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .dest-type-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(15,23,42,0.13), 0 2px 6px rgba(15,23,42,0.06);
          border-color: #c8d4e0;
        }
        .dest-nav-icon-btn {
          width: 36px; height: 36px;
          border-radius: 9999px;
          border: 1.5px solid #cbd5e1;
          background: white;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: #0c1f32;
          box-shadow: 0 2px 8px rgba(15,23,42,0.08);
          transition: background 0.15s, border-color 0.15s, box-shadow 0.15s;
          flex-shrink: 0;
        }
        .dest-nav-icon-btn:hover:not(:disabled) { background: #f0f9ff; border-color: #7dd3fc; box-shadow: 0 4px 12px rgba(14,165,233,0.15); }
        .dest-nav-icon-btn:disabled { opacity: 0.35; cursor: not-allowed; }

        /* Center header text across the full container; position nav controls to the right on desktop */
        .dest-type-header { position: relative; }
        .dest-type-head-text { margin: 0 auto; max-width: 720px; text-align: center; padding: 0 48px; }
        .dest-nav-control { position: absolute; right: 24px; top: 50%; transform: translateY(-50%); display: flex; gap: 8px; }
        @media (max-width: 640px) {
          .dest-type-header { position: static; }
          .dest-type-head-text { padding: 0 24px; }
          .dest-nav-control { position: static; transform: none; justify-content: center; margin-top: 12px; }
        }
        @media (max-width: 1023px) { .dest-type-card { flex: 0 0 calc((100% - 3 * 12px) / 4) !important; } }
        @media (max-width: 639px)  { .dest-type-card { flex: 0 0 calc((100% - 12px) / 2) !important; } }

        /* Destination features grid and cards */
        .dest-features-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; margin-top: 8px; }
        .dest-feature-card { display: flex; align-items: center; gap: 12px; padding: 14px 12px; border: 1px solid #e2e8f0; border-radius: 16px; background: #ffffff; box-shadow: 0 8px 18px rgba(15,23,42,0.04); }
        .dest-feature-card .icon { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; color: #0369a1; background: #e0f2fe; border-radius: 12px; }

        @media (max-width: 1024px) {
          .dest-features-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 640px) {
          .dest-features-grid { grid-template-columns: repeat(1, minmax(0, 1fr)); }
          .dest-feature-card { padding: 12px 10px; gap: 10px; }
          .dest-feature-card .icon { width: 32px; height: 32px; }
          /* Ensure header stacks and nav buttons center */
          .dest-type-header { grid-template-columns: 1fr; text-align: center; }
          .dest-nav-control { justify-self: center; margin-top: 12px; }
        }
      `}</style>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div className="dest-type-header">
          <div className="dest-type-head-text">
            <h2 style={{ fontFamily: FONT, fontSize: 'clamp(1.4rem,2vw,2rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.02em', margin: '0 0 4px', textAlign: 'center' }}>Explore by Destination Type</h2>
            <p style={{ fontFamily: FONT, fontSize: '0.88rem', color: '#64748b', margin: 0, textAlign: 'center' }}>Find your perfect travel style from our curated categories.</p>
          </div>
          <div className="dest-nav-control">
            <button
              className="dest-nav-icon-btn"
              onClick={() => setDestIdx(i => Math.max(0, i - 1))}
              disabled={destIdx === 0}
              aria-label="Previous destination type"
            ><ChevronLeft size={16} /></button>
            <button
              className="dest-nav-icon-btn"
              onClick={() => setDestIdx(i => Math.min(maxDestIdx, i + 1))}
              disabled={destIdx >= maxDestIdx}
              aria-label="Next destination type"
            ><ChevronRight size={16} /></button>
          </div>
        </div>

        <div style={{ overflow: 'hidden', padding: '8px 4px 12px', margin: '0 -4px' }}>
          <div
            className="dest-type-track"
            style={{ transform: `translateX(calc(-${destIdx} * (calc((100% - ${visibleCount - 1} * 12px) / ${visibleCount}) + 12px)))` }}
          >
            {DESTINATION_TYPE_ITEMS.map((item, index) => {
              const Icon = DESTINATION_ICON_MAP[item.icon] || HiMap
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => navigate(`/tours/all?category=${item.value}`)}
                  className="dest-type-card"
                >
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '12px',
                    background: '#f1f5f9',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#0f172a',
                    border: '1px solid #e2e8f0',
                    flexShrink: 0,
                  }}>
                    <Icon size={22} />
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: '0.82rem', fontWeight: 800, color: '#0c1f32', lineHeight: 1.3 }}>{item.title}</div>
                  <div style={{ fontFamily: FONT, fontSize: '0.65rem', fontWeight: 600, color: '#94a3b8', letterSpacing: '0.03em' }}>{DEST_TYPE_COUNTS[index]}+ destinations</div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="dest-features-grid">
          {DESTINATION_FEATURES.map((feature) => {
            const featureIconMap = { HiUserCircle, HiGlobeAlt, HiShieldCheck, HiPhone, GiEarthAfricaEurope }
            const Icon = featureIconMap[feature.icon] || HiMap
            return (
              <div key={feature.title} className="dest-feature-card">
                <div className="icon">
                  <Icon size={18} />
                </div>
                <div>
                  <div style={{ fontFamily: FONT, fontSize: '0.92rem', fontWeight: 800, color: '#0c1f32', marginBottom: '2px' }}>{feature.title}</div>
                  <div style={{ fontFamily: FONT, fontSize: '0.72rem', color: '#64748b', lineHeight: 1.5 }}>{feature.desc}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const Home = () => {
  const navigate = useNavigate()
  const featuredToursRaw = useFeaturedTours()
  const featuredTours = featuredToursRaw ?? []
  const featuredCountries = useFeaturedCountries() ?? []
  const regionsWithCountries = useRegionsWithCountries('active') ?? []
  const countries = useCountries('active') ?? []
  const regions   = useRegions('active')   ?? []

  // Hero search
  const [heroTab, setHeroTab] = useState('search')
  const [heroSearch, setHeroSearch] = useState('')
  const [heroContinent, setHeroContinent] = useState('')
  const [heroCountry, setHeroCountry] = useState('')
  const [heroDate, setHeroDate] = useState('')
  const [selectedContinentSlug, setSelectedContinentSlug] = useState('africa')

  const selectedContinent = useMemo(() => {
    return NAVBAR_CONTINENTS.find(c => c.slug === selectedContinentSlug) || NAVBAR_CONTINENTS[0]
  }, [selectedContinentSlug])

  const selectedContinentCountries = useMemo(() => {
    return ALL_HOME_DESTINATIONS.filter(item => item.continent === selectedContinentSlug)
      .map(item => item.name)
      .slice(0, 4)
  }, [selectedContinentSlug])

  const heroCountryList = useMemo(() => {
    if (!heroContinent) return ALL_HOME_DESTINATIONS.map(d => d.name)
    return ALL_HOME_DESTINATIONS.filter(d => d.continent === heroContinent).map(d => d.name)
  }, [heroContinent])

  // Map continent slug → featuredTabs region value
  const CONTINENT_TO_REGION = {
    'africa':          'Africa',
    'asia':            'Asia',
    'oceania':         'Asia',
    'caribbean':       'Caribbean',
    'central-america': 'Americas',
    'europe':          'Europe',
    'middle-east':     'Middle East',
    'north-america':   'Americas',
    'south-america':   'Americas',
  }

  const featuredDestRef = useRef(null)
  const tourCatRef = useRef(null)
  const [searchHighlightCountry, setSearchHighlightCountry] = useState(null)

  // Shared lookup maps (mirrors GlobalSearch)
  const COUNTRY_PATH_MAP = {
    Rwanda: buildCountryPageUrl('visit-rw'),
    Kenya: buildCountryPageUrl('visit-ke'),
    Tanzania: buildCountryPageUrl('visit-tz'),
    Ghana: buildCountryPageUrl('visit-gh'),
    'South Africa': buildCountryPageUrl('visit-za'),
    Morocco: buildCountryPageUrl('visit-ma'),
    Uganda: buildCountryPageUrl('visit-ug'),
    Nigeria: buildCountryPageUrl('visit-ng'),
    Egypt: buildCountryPageUrl('visit-eg'),
    Canada: buildCountryPageUrl('visit-ca'),
    'United States': buildCountryPageUrl('visit-us'),
  }
  const CONTINENT_PATH_MAP = {
    'africa': '/discover/africa', 'asia': '/discover/asia', 'oceania': '/discover/oceania',
    'caribbean': '/discover/caribbean', 'central-america': '/discover/central-america',
    'europe': '/discover/europe', 'middle-east': '/discover/middle-east',
    'north-america': '/discover/north-america', 'south-america': '/discover/south-america',
  }
  const CONTINENT_NAME_MAP = {
    'Africa': 'africa', 'Asia': 'asia', 'Asia Pacific': 'oceania', 'Caribbean': 'caribbean',
    'Central America': 'central-america', 'Europe': 'europe', 'Middle East': 'middle-east',
    'North America': 'north-america', 'South America': 'south-america', 'Oceania': 'oceania',
  }
  const TOUR_TYPE_MAP = {
    'adventure': 'adventure_tours', 'cultural': 'cultural_tours', 'city break': 'city_break_tours',
    'agro': 'agro_tours', 'cruise': 'cruises_tours', 'cruises': 'cruises_tours',
    'sports': 'sports_tours', 'conference': 'conference_tours', 'motorcoach': 'motorcoach_tours',
    'rail': 'rail_tours',
  }

  const handleHeroSearch = (e) => {
    e.preventDefault()

    // 1. Country dropdown selected
    if (heroCountry) {
      const path = COUNTRY_PATH_MAP[heroCountry]
      if (path) { window.location.assign(path); return }
      const dest = ALL_HOME_DESTINATIONS.find(d => d.name.toLowerCase() === heroCountry.toLowerCase())
      if (dest) { window.location.assign(CONTINENT_PATH_MAP[dest.continent] || '/tours/all'); return }
    }

    // 2. Continent dropdown selected
    if (heroContinent) {
      navigate(`/discover/${heroContinent}`)
      return
    }

    // 3. Free-text: resolve against known countries, continents, tour types
    const q = heroSearch.trim()
    if (q) {
      const ql = q.toLowerCase()

      // Exact country name match
      const countryMatch = Object.keys(COUNTRY_PATH_MAP).find(k => k.toLowerCase() === ql)
      if (countryMatch) { window.location.assign(COUNTRY_PATH_MAP[countryMatch]); return }

      // Partial country name match
      const partialCountry = Object.keys(COUNTRY_PATH_MAP).find(k => k.toLowerCase().includes(ql) || ql.includes(k.toLowerCase()))
      if (partialCountry) { window.location.assign(COUNTRY_PATH_MAP[partialCountry]); return }

      // Continent name match
      const continentKey = Object.keys(CONTINENT_NAME_MAP).find(k => k.toLowerCase() === ql)
      if (continentKey) { navigate(`/discover/${CONTINENT_NAME_MAP[continentKey]}`); return }

      // Tour type keyword match
      const tourTypeKey = Object.keys(TOUR_TYPE_MAP).find(k => ql.includes(k))
      if (tourTypeKey) { navigate(`/tours/all?category=${TOUR_TYPE_MAP[tourTypeKey]}`); return }
    }

    // 4. Fallback → AllTours with search query
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    navigate(`/tours/all?${params.toString()}`)
  }
  const [selectedRegion, setSelectedRegion] = useState('Africa')
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [heroVideoReady, setHeroVideoReady] = useState(false)
  const heroVideoRef = useRef(null)
  // Continent carousel refs and state
  const contCarouselRef = useRef(null)
  const [contCarouselIdx, setContCarouselIdx] = useState(0)
  const [contVisible, setContVisible] = useState(5)
  const maxContIndex = useMemo(() => Math.max(0, NAVBAR_CONTINENTS.length - contVisible), [contVisible])

  useEffect(() => {
    const vid = heroVideoRef.current
    if (!vid) return

    const finishReady = () => setHeroVideoReady(true)
    const tryPlay = async () => {
      try {
        vid.currentTime = 0
        await vid.play()
      } catch (err) {
        // Autoplay may fail in some environments; proceed to show the ready state anyway.
      } finally {
        finishReady()
      }
    }

    if (vid.readyState >= 2) {
      tryPlay()
    } else {
      vid.addEventListener('loadeddata', tryPlay, { once: true })
      vid.addEventListener('canplay', finishReady, { once: true })
    }

    return () => {
      vid.removeEventListener('loadeddata', tryPlay)
      vid.removeEventListener('canplay', finishReady)
    }
  }, [])

  const heroImages = [
    '/images/aj-robsin-BuQ1RZckYW4-unsplash.jpg',
    '/images/pietro-de-grandi-T7K4aEPoGGk-unsplash.jpg',
    '/images/nathalie-lays-lG-n5lAr_dA-unsplash.jpg',
  ]
  const [heroBgIdx, setHeroBgIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setHeroBgIdx(i => (i + 1) % heroImages.length), 5000)
    return () => clearInterval(t)
  }, [heroImages.length])

  const premiumCarouselImages = [
    '/images/rohit-varma-fMie92h_Hg0-unsplash.jpg',
    '/images/justin-lane-fzsJesR92jE-unsplash.jpg',
    '/images/karl-paul-baldacchino-88GJt1cCKKs-unsplash.jpg',
  ]
  const [premiumImageIndex, setPremiumImageIndex] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setPremiumImageIndex(i => (i + 1) % premiumCarouselImages.length), 5200)
    return () => clearInterval(t)
  }, [premiumCarouselImages.length])

  const handleContPrev = () => setContCarouselIdx(i => Math.max(0, i - 1))
  const handleContNext = () => setContCarouselIdx(i => Math.min(maxContIndex, i + 1))

  useEffect(() => {
    setContCarouselIdx(i => Math.min(i, maxContIndex))
  }, [maxContIndex])

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 480) setContVisible(2)
      else if (window.innerWidth < 768) setContVisible(3)
      else setContVisible(5)
    }
    updateVisible()
    window.addEventListener('resize', updateVisible)
    return () => window.removeEventListener('resize', updateVisible)
  }, [])

  const featuredTabs = [
    { label: 'Africa',       value: 'Africa' },
    { label: 'Caribbean',    value: 'Caribbean' },
    { label: 'Americas',     value: 'Americas' },
    { label: 'Asia',         value: 'Asia' },
    { label: 'Europe',       value: 'Europe' },
    { label: 'Middle East',  value: 'Middle East' },
  ]

  const whyChooseUs = [
    { title: 'Trade', desc: 'Access international markets, connect with global suppliers, and expand your business network across continents', img: 'wolfgang-weiser-V7mYpUD1q3o-unsplash.jpg', href: '/solutions/trade' },
    { title: 'Business Opportunities', desc: 'Discover vetted partnerships, enterprise collaborations, and growth strategies through immersive business travel', img: 'charles-forerunner-3fPXt37X6UQ-unsplash.jpg', href: '/solutions/business-opportunities' },
    { title: 'Investment', desc: 'Evaluate real estate, project funding, and portfolio opportunities while experiencing destinations firsthand', img: 'aidan-tottori-J-38P6-oIeQ-unsplash.jpg', href: '/solutions/investment' },
    { title: 'Manufacturing', desc: 'Explore production facilities, meet suppliers, and develop manufacturing partnerships with premium quality assurance', img: 'ant-rozetsky-SLIFI67jv5k-unsplash.jpg', href: '/solutions/manufacturing' },
    { title: 'Careers', desc: 'Network with global professionals, attend conferences, and unlock international career advancement opportunities', img: 'alex-kotliarskyi-QBpZGqEMsKg-unsplash.jpg', href: '/careers' },
    { title: 'Partnerships', desc: 'Build strategic alliances with world-class brands, destinations, and service providers to grow together globally', img: 'rock-staar-NzIV4vOBA7s-unsplash.jpg', href: '/partnerships' }
  ]

  const testimonials = [
    { name: 'Aline M.', country: 'Rwanda', trip: 'Rwanda Signature Circuit', quote: 'Perfectly organized and deeply meaningful. Every detail was handled with care — from the gorilla trekking permits to the lodge transfers. I felt supported the entire journey and came home a different person.', rating: 5 },
    { name: 'David K.', country: 'United Kingdom', trip: 'Morocco Cultural Journey', quote: 'Culture, comfort, and a smooth itinerary. The guides were exceptional — knowledgeable, warm, and genuinely passionate about sharing their country. Exactly what I wanted from a premium travel experience.', rating: 5 },
    { name: 'Sophie T.', country: 'United States', trip: 'Caribbean Cruise Escape', quote: 'Effortless luxury from start to finish. The planning was flawless, the community of fellow travelers was incredible, and the destinations exceeded every expectation. Already planning my next trip.', rating: 5 }
  ]

  const economicGatewayItems = [
    { title: 'Trade Opportunities', desc: 'Connect with global suppliers and markets', icon: Briefcase },
    { title: 'Investment Opportunities', desc: 'Access vetted investment projects', icon: TrendingUp },
    { title: 'Manufacturing Partnerships', desc: 'Identify production opportunities', icon: Lightbulb },
    { title: 'Business Expansion', desc: 'Enter new markets through our networks', icon: Users }
  ]

  return (
    <div>
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
        @keyframes spin { from{transform:rotate(34deg)} to{transform:rotate(394deg)} }
        @keyframes fadeInOut { 0%{opacity:0} 10%{opacity:1} 90%{opacity:1} 100%{opacity:0} }
        .home-hero-section { height:calc(100vh + 64px); min-height:764px; }
        @media(max-width:1024px){.home-hero-section{height:auto!important;min-height:664px!important;}}
        @media(max-width:768px){.home-hero-section{height:auto!important;min-height:unset!important;}}
        @media(max-width:480px){.home-hero-section{height:auto!important;min-height:unset!important;}}
        @media(max-width:640px){
          .hero-search-wrap { margin-top: 20px !important; }
          .hero-text-wrap { margin-bottom: 16px !important; }
        }
        @media(min-width:641px) and (max-width:1023px){
          .hero-search-wrap { margin-top: 16px !important; }
          .hero-text-wrap { margin-bottom: 14px !important; }
        }

        /* Search card */
        .hsc-card{background:white;border-radius:16px;box-shadow:0 20px 60px rgba(15,23,42,0.18);overflow:hidden;max-width:1100px;margin:0 auto;}
        .hsc-tabs{display:flex;border-bottom:1px solid #e5e7eb;}
        .hsc-tab{padding:14px 24px;font-family:Inter,sans-serif;font-size:0.88rem;font-weight:600;color:#64748b;border:none;background:transparent;cursor:pointer;border-bottom:2px solid transparent;transition:all 0.18s;white-space:nowrap;}
        .hsc-tab.active{color:#0369a1;border-bottom-color:#0369a1;background:#f0f9ff;}
        .hsc-body{padding:20px 24px 16px;}
        .hsc-row{display:flex;gap:0;align-items:stretch;}
        .hsc-field{flex:1;min-width:0;border-right:1px solid #e5e7eb;padding:0 16px;}
        .hsc-field:first-child{padding-left:0;}
        .hsc-field label{display:block;font-family:Inter,sans-serif;font-size:0.7rem;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;}
        .hsc-field input,.hsc-field select{width:100%;border:none;outline:none;font-family:Inter,sans-serif;font-size:0.9rem;color:#0c1f32;background:transparent;padding:0;}
        .hsc-field input::placeholder{color:#94a3b8;}
        .hsc-field select{color:#0c1f32;cursor:pointer;}
        .hsc-field select option{color:#0c1f32;}
        .hsc-search-btn{flex-shrink:0;padding:0 28px;border:none;border-radius:0 0 0 0;background:linear-gradient(135deg,#0ea5e9,#0369a1);color:white;font-family:Inter,sans-serif;font-weight:800;font-size:0.9rem;cursor:pointer;display:flex;align-items:center;gap:8px;transition:opacity 0.18s;}
        .hsc-search-btn:hover{opacity:0.9;}
        .hsc-stats{display:flex;gap:28px;padding:12px 24px 14px;border-top:1px solid #f1f5f9;flex-wrap:wrap;}
        .hsc-stat{display:flex;align-items:center;gap:8px;}
        .hsc-stat-icon{color:#0369a1;flex-shrink:0;}
        .hsc-stat-text strong{display:block;font-family:Inter,sans-serif;font-size:0.88rem;font-weight:800;color:#0c1f32;line-height:1.2;}
        .hsc-stat-text span{font-family:Inter,sans-serif;font-size:0.72rem;color:#64748b;}
        @media(max-width:768px){
          .hsc-row{flex-direction:column;gap:12px;}
          .hsc-field{border-right:none;border-bottom:1px solid #e5e7eb;padding:0 0 12px;}
          .hsc-field:last-of-type{border-bottom:none;}
          .hsc-search-btn{border-radius:10px;padding:12px;justify-content:center;margin-top:8px;}
          .hsc-stats{gap:16px;}
          .hsc-tab{padding:12px 16px;font-size:0.8rem;}
        }
      `}</style>

      {/* HERO */}
      <section style={{ minHeight: '760px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', marginTop: '-88px', paddingTop: '88px', paddingBottom: 'clamp(24px, 5vw, 60px)' }}>
        {/* Switching background images */}
        {heroImages.map((src, i) => (
          <div key={src} style={{ position: 'absolute', inset: 0, transition: 'opacity 1.2s ease-in-out', opacity: heroBgIdx === i ? 1 : 0, zIndex: 1 }}>
            <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ))}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 2 }} />
        <div className="max-w-6xl w-full relative" style={{ padding: '0 24px', margin: '0 auto', zIndex: 3 }}>
          <div style={{ maxWidth: '760px', marginBottom: '32px' }} className="hero-text-wrap">
            <h1 className="font-black text-white mb-4" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.7rem)', lineHeight: 1.05, letterSpacing: '-0.02em', textShadow: '0 16px 36px rgba(15,23,42,0.28)' }}>
              Discover 10,000+ <span style={{ color: '#7dd3fc' }}>Destinations</span> Across All Continents
            </h1>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', color: 'rgba(255,255,255,0.88)', lineHeight: 1.6, margin: 0 }}>
              Your worldwide journey begins here. Explore cities, cultures, adventures and experiences that last a lifetime.
            </p>
          </div>

          <div className="tours-hero-search hero-search-wrap" style={{ marginTop: '36px', marginLeft: 0 }}>
            <style>{`
              .tours-hero-search { max-width: 1120px; margin: 0 auto; }
              .tours-search-card { background: linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(236,249,255,0.88) 40%, rgba(217,235,255,0.8) 100%); border-radius: 28px; padding: 28px 30px; box-shadow: 0 42px 128px rgba(14,165,233,0.14); border: 1px solid rgba(190,219,255,0.92); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); position: relative; overflow: hidden; animation: floatSearchCard 10s ease-in-out infinite alternate; }
              .tours-search-card::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at top left, rgba(255,255,255,0.88), rgba(255,255,255,0) 42%), radial-gradient(circle at 85% 18%, rgba(56,189,248,0.18), rgba(56,189,248,0) 22%), linear-gradient(180deg, rgba(255,255,255,0.45), rgba(255,255,255,0)); pointer-events: none; }
              .tours-search-row { display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap; position: relative; z-index: 1; }
              .tours-search-card * { position: relative; z-index: 1; }
              @keyframes floatSearchCard { from { transform: translateY(0px); } to { transform: translateY(-6px); } }
              .tours-search-field { flex: 1; min-width: 140px; }
              .tours-search-field label { display: block; margin-bottom: 6px; font-size: 0.75rem; font-weight: 700; color: #334155; text-transform: uppercase; letter-spacing: 0.04em; font-family: Inter, sans-serif; }
              .tours-search-field input,
              .tours-search-field select { width: 100%; padding: 12px 14px; border-radius: 14px; border: 1px solid #d1d5db; font-size: 0.92rem; font-family: Inter, sans-serif; outline: none; background: white; box-shadow: inset 0 1px 2px rgba(15,23,42,0.05); }
              .tours-search-field input::placeholder { color: #94a3b8; }
              .tours-search-btn { flex-shrink: 0; padding: 12px 28px; border: none; border-radius: 14px; background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%); color: white; font-weight: 800; font-size: 0.95rem; font-family: Inter, sans-serif; cursor: pointer; transition: transform .2s ease, box-shadow .2s ease; white-space: nowrap; align-self: flex-end; }
              .tours-search-btn:hover { transform: translateY(-1px); box-shadow: 0 14px 26px rgba(14,165,233,0.25); }
              .tours-search-summary { margin-top: 20px; display: flex; gap: 12px; flex-wrap: wrap; }
              .tours-search-stat { background: #f8fafc; border-radius: 12px; border: 1px solid rgba(226,232,240,0.85); padding: 12px 16px; text-align: center; flex: 1; min-width: 80px; }
              .tours-search-stat strong { display: block; font-size: 1.1rem; color: #0f172a; margin-bottom: 4px; line-height: 1.05; }
              .tours-search-stat span { display: block; color: #64748b; font-size: 0.78rem; line-height: 1.5; }
              @media (max-width: 640px) {
                .tours-search-summary { display: flex; gap: 6px; margin-top: 10px; }
                .tailor-made-stat { display: none; }
                .tours-search-stat { padding: 7px 4px; min-width: 0; }
                .tours-search-stat strong { font-size: 0.82rem; }
                .tours-search-stat span { font-size: 0.62rem; }
                .tours-search-card { padding: 16px 14px; border-radius: 18px; animation: none; }
                .tours-search-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; align-items: end; }
                .tours-search-btn { grid-column: 1 / -1; width: 100%; padding: 11px; font-size: 0.9rem; border-radius: 12px; }
                .tours-search-field input, .tours-search-field select { padding: 9px 10px; font-size: 0.82rem; border-radius: 10px; }
                .tours-search-field label { font-size: 0.65rem; margin-bottom: 4px; }
              }
              @media (min-width: 641px) and (max-width: 1023px) {
                .tours-search-card { padding: 18px 20px; border-radius: 20px; animation: none; }
                .tours-search-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: end; }
                .tours-search-btn { grid-column: 1 / -1; width: 100%; padding: 11px; font-size: 0.9rem; border-radius: 12px; }
                .tours-search-field input, .tours-search-field select { padding: 10px 12px; font-size: 0.88rem; border-radius: 12px; }
                .tours-search-summary { gap: 8px; margin-top: 14px; }
                .tours-search-stat { padding: 8px 6px; }
                .tours-search-stat strong { font-size: 0.9rem; }
                .tours-search-stat span { font-size: 0.68rem; }
              }
              @media (max-width: 768px) {
                .tours-search-card { padding: 18px 16px; border-radius: 20px; }
                .tours-search-row { flex-direction: column; gap: 10px; }
                .tours-search-field { min-width: 0; width: 100%; }
                .tours-search-field input, .tours-search-field select { padding: 11px 12px; font-size: 0.88rem; border-radius: 12px; }
                .tours-search-btn { width: 100%; padding: 12px; font-size: 0.9rem; border-radius: 12px; }
                .tours-search-summary { gap: 8px; }
                .tours-search-stat { padding: 10px 8px; min-width: 60px; }
                .tours-search-stat strong { font-size: 0.95rem; }
                .tours-search-stat span { font-size: 0.7rem; }
              }
            `}</style>

            <div className="tours-search-card" style={{ marginLeft: 0, maxWidth: '100%' }}>
              <form onSubmit={handleHeroSearch}>
                <div className="tours-search-row">
                  <div className="tours-search-field" style={{ flex: '1.4' }}>
                    <label>Where do you want to go?</label>
                    <input type="text" placeholder="Search destinations, countries..." value={heroSearch} onChange={e => setHeroSearch(e.target.value)} />
                  </div>
                  <div className="tours-search-field">
                    <label>Continent</label>
                    <select value={heroContinent} onChange={e => { setHeroContinent(e.target.value); setHeroCountry('') }}>
                      <option value="">All Continents</option>
                      {NAVBAR_CONTINENTS.map(c => <option key={c.slug} value={c.slug}>{c.label}</option>)}
                    </select>
                  </div>
                  <div className="tours-search-field">
                    <label>Country</label>
                    <select value={heroCountry} onChange={e => setHeroCountry(e.target.value)}>
                      <option value="">All Countries</option>
                      {heroCountryList.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="tours-search-btn">Search</button>
                </div>
              </form>
              <div className="tours-search-summary">
                <div className="tours-search-stat"><strong>10,000+</strong><span>Destinations</span></div>
                <div className="tours-search-stat"><strong>195+</strong><span>Countries</span></div>
                <div className="tours-search-stat"><strong>7</strong><span>Continents</span></div>
                <div className="tours-search-stat"><strong>25+</strong><span>Destination Types</span></div>
                <div className="tours-search-stat tailor-made-stat"><strong>Tailor Made</strong><span>Just for You</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE BY CONTINENT */}
      <section ref={contCarouselRef} className="px-6" style={{ padding: '36px 0 0', background: '#fff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div className="cont-header">
            <div className="cont-head-text">
              <h2 style={{ fontSize: 'clamp(1.5rem,2vw,2.2rem)', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, letterSpacing: '-0.02em', margin: 0, textAlign: 'center' }}>Explore by Continent</h2>
              <p style={{ maxWidth: '720px', color: '#475569', fontSize: '1rem', lineHeight: 1.7, margin: '10px auto 0', textAlign: 'center' }}>Browse curated continents and discover the regions that match your next adventure, all from one easy scroll.</p>
            </div>
            <div className="cont-nav-control" style={{ display: 'flex', gap: '8px', justifySelf: 'end', flexShrink: 0 }}>
              <button
                className="cont-nav-btn"
                onClick={handleContPrev}
                disabled={contCarouselIdx === 0}
                aria-label="Previous continent"
              ><ChevronLeft size={16} /></button>
              <button
                className="cont-nav-btn"
                onClick={handleContNext}
                disabled={contCarouselIdx >= maxContIndex}
                aria-label="Next continent"
              ><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
        <style>{`
          .cont-header { position: relative; display: block; margin-bottom: 32px; }
          .cont-head-text { margin: 0 auto; max-width: 720px; text-align: center; padding: 0 48px; }
          .cont-nav-control { position: absolute; right: 24px; top: 50%; transform: translateY(-50%); display: flex; gap: 8px; }
          .cont-track { display: flex; gap: 14px; transition: transform 0.4s cubic-bezier(0.22,1,0.36,1); }
          .cont-card { flex: 0 0 calc((100% - 4 * 14px) / 5); border-radius: 18px; overflow: hidden; position: relative; height: 160px; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; box-shadow: 0 4px 18px rgba(0,0,0,0.14); }
          .cont-card:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0,0,0,0.2); }
          .cont-nav { display: flex; justify-content: center; gap: 12px; margin-top: 24px; }
          .cont-nav-btn { width: 36px; height: 36px; display: inline-flex; align-items: center; justify-content: center; border-radius: 9999px; border: 1.5px solid #cbd5e1; background: white; color: #0c1f32; cursor: pointer; transition: background 0.15s, border-color 0.15s, box-shadow 0.15s; box-shadow: 0 2px 8px rgba(15,23,42,0.08); }
          .cont-nav-btn:hover:not(:disabled) { background: #f0f9ff; border-color: #7dd3fc; box-shadow: 0 4px 12px rgba(14,165,233,0.15); }
          .cont-nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }
          .cont-nav-btn svg { width: 16px; height: 16px; }
          @media (max-width: 1024px) { .cont-card { height: 150px; } }
          @media (max-width: 768px) { .cont-card { flex: 0 0 calc((100% - 2 * 14px) / 3) !important; height: 140px; } }
          @media (max-width: 480px) { .cont-card { flex: 0 0 calc((100% - 14px) / 2) !important; height: 120px; } }
          /* Strong mobile rules: stack header and center nav buttons */
          @media (max-width: 640px) {
            .cont-header { position: static !important; text-align: center !important; }
            .cont-head-text { padding: 0 24px !important; }
            .cont-nav-control, .cont-nav { position: static !important; transform: none !important; justify-self: center !important; margin-top: 12px !important; width: 100% !important; display: flex !important; justify-content: center !important; gap: 8px !important; }
            .cont-nav-btn { margin: 0 6px !important; }
          }
        `}</style>
        <div style={{ overflow: 'hidden', padding: '0 0 24px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
            <div className="cont-track"
              style={{ transform: `translateX(calc(-${contCarouselIdx} * (calc((100% - ${(contVisible - 1)} * 14px) / ${contVisible}) + 14px)))` }}
            >
              {NAVBAR_CONTINENTS.map(cont => {
                const img = CONTINENT_IMAGES[cont.slug]
                return (
                  <div
                    key={cont.slug}
                    className="cont-card"
                    onClick={() => navigate(`/discover/${cont.slug}`)}
                  >
                    {img ? <img src={img} alt={cont.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)' }} />}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.12) 55%)' }} />
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 14px 14px' }}>
                      <p style={{ color: 'white', fontWeight: 900, fontSize: '1rem', fontFamily: FONT, margin: 0, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>{cont.label}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>



      {/* EXPLORE BY DESTINATION TYPE */}
      <DestinationTypeSection navigate={navigate} />

      {/* WHAT WE DO SECTION - SPLIT LAYOUT */}
      <section className="py-24 px-6 reveal-section" style={{ background: '#ffffff' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* LEFT SIDE - TEXT CONTENT */}
            <div className="reveal-item">
              <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.1, letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '24px' }}>
                Premium Travel Experiences Designed for You
              </h2>
              
              <div style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', lineHeight: 1.8, marginBottom: '16px' }}>
                <p style={{ marginBottom: '16px' }}>
                 Forever Young Tours provides premium, curated travel through exclusive partnerships with elite resorts and vetted global destinations. Their expert team handles all logistics and personalized itineraries, ensuring a seamless experience for luxury, culture, or business travel. By blending high-end comfort with authentic exploration, they remove the stress of planning so you can focus on making memories and unlocking new opportunities.
                </p>
              </div>
            </div>

            {/* RIGHT SIDE - IMAGE CAROUSEL */}
            <div className="reveal-item">
              <div className="rounded-3xl overflow-hidden group transition-all hover:shadow-2xl relative" style={{ boxShadow: '0 10px 40px rgba(14, 165, 233, 0.12)', height: '400px' }}>
                {premiumCarouselImages.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Premium Travel Experience ${idx + 1}`}
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: premiumImageIndex === idx ? 1 : 0,
                      transition: 'opacity 1s ease-in-out',
                      borderRadius: '24px'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* WHY FOREVER YOUNG TOURS SECTION - UNIQUE SPLIT DESIGN */}
      <section className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(160deg, #f0fdf4 0%, #dcfce7 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.1, letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
              Why Choose Forever Young Tours?
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6, maxWidth: '600px', margin: '0 auto' }}>
              Discover the unique advantages that set us apart in global travel experiences
            </p>
          </div>

          {/* 3-col card grid — same structure as Featured Tours cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-section">
            {whyChooseUs.map((reason, idx) => (
              <div
                key={idx}
                className="reveal-item group"
                style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 44px rgba(14,165,233,0.16)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}
              >
                {/* Image */}
                <div style={{ height: '185px', position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={`/images/${reason.img}`}
                    alt={reason.title}
                    className="group-hover:scale-105 transition-transform duration-500"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.25) 0%,transparent 60%)' }} />
                </div>
                {/* Body */}
                <div style={{ padding: '20px 22px 22px' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', lineHeight: 1.35, fontFamily: 'Inter, sans-serif' }}>{reason.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.58, marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
                    {reason.desc}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <Link
                      to={reason.href}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', fontFamily: 'Inter, sans-serif' }}
                    >
                      Explore <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS SECTION */}
      <section ref={featuredDestRef} className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-7xl mx-auto">

          {/* SECTION HEADER */}
          <div className="text-center mb-14 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>Featured Destinations</h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, maxWidth: '700px', margin: '0 auto' }}>Explore handpicked destinations across Africa and beyond, curated for unforgettable adventures</p>
          </div>

          {/* Region Tabs — pill bar with underline active indicator */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '48px' }} className="reveal-item">
            <div style={{ display: 'inline-flex', background: 'white', borderRadius: '9999px', padding: '6px 8px', boxShadow: '0 2px 16px rgba(14,165,233,0.10)', border: '1px solid rgba(14,165,233,0.12)', gap: '2px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {featuredTabs.map(tab => {
                const isActive = selectedRegion === tab.value
                return (
                  <button
                    key={tab.value}
                    onClick={() => { setSelectedRegion(tab.value); setSearchHighlightCountry(null) }}
                    style={{
                      position: 'relative',
                      padding: '8px 22px',
                      borderRadius: '9999px',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 'clamp(0.78rem, 2vw, 0.9rem)',
                      fontWeight: isActive ? 700 : 500,
                      cursor: 'pointer',
                      border: 'none',
                      background: 'transparent',
                      color: isActive ? '#0369a1' : '#374151',
                      transition: 'color 0.2s',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {tab.label}
                    {isActive && (
                      <span style={{ position: 'absolute', bottom: '2px', left: '50%', transform: 'translateX(-50%)', width: '28px', height: '3px', borderRadius: '9999px', background: 'linear-gradient(90deg, #0ea5e9, #0369a1)', display: 'block' }} />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Country Cards */}
          {(() => {
            const staticCountries = {
              Africa: [
                { name: 'Rwanda',       img: 'Rwanda.jpg',      desc: 'Land of a thousand hills — gorillas, culture, and breathtaking landscapes.', href: buildCountryPageUrl('visit-rw') },
                { name: 'Kenya',        img: 'Kenya.jpg',       desc: 'Safari capital of the world — the Maasai Mara and coastal paradise.', href: buildCountryPageUrl('visit-ke') },
                { name: 'Ghana',        img: 'Ghana.jpg',       desc: 'Gateway to West Africa — rich history, vibrant culture, warm hospitality.', href: buildCountryPageUrl('visit-gh') },
                { name: 'Morocco',      img: 'Morroco.jpg',     desc: 'Where the Sahara meets the Atlantic — ancient medinas and golden dunes.', href: buildCountryPageUrl('visit-ma') },
                { name: 'Tanzania',     img: 'tanzania.jpg',    desc: 'Serengeti, Kilimanjaro, and Zanzibar — Africa\'s crown jewel.', href: buildCountryPageUrl('visit-tz') },
              ],
              Caribbean: [
                { name: 'Jamaica',         img: 'jamaica.jpg',         desc: 'Reggae rhythms, Blue Mountains, and white-sand beaches at Negril and Montego Bay.', href: '/discover/caribbean' },
                { name: 'Barbados',        img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80', desc: 'Sophisticated island charm — coral-fringed beaches, rum distilleries, and vibrant culture.', href: '/discover/caribbean' },
                { name: 'The Bahamas',     img: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80', desc: '700+ islands of crystal-clear turquoise water, friendly sharks, and world-class diving.', href: '/discover/caribbean' },
                { name: 'Trinidad & Tobago', img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80', desc: 'Carnival capital — steelpan birthplace, leatherback turtles, and exotic birdlife.', href: '/discover/caribbean' },
                { name: 'Cuba',            img: 'https://images.unsplash.com/photo-1500759285222-a95626b934cb?auto=format&fit=crop&w=800&q=80', desc: 'Vintage cars, vibrant salsa, colonial Havana, and unspoiled beaches — unlike anywhere else.', href: '/discover/caribbean' },
                { name: 'St. Lucia',       img: 'omar-eagle-bG_xVUDGiQw-unsplash.jpg', desc: 'Dramatic Piton peaks, lush rainforest, volcanic beaches, and world-class honeymoon resorts.', href: '/discover/caribbean' },
              ],
              Europe: [
                { name: 'France',      img: '/images/paris.jpg', desc: 'From the Eiffel Tower to Provence lavender fields — romance, cuisine, and timeless elegance.', href: '/discover/europe' },
                { name: 'Italy',       img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80', desc: 'The Colosseum, the Amalfi Coast, Venetian canals, and the finest cuisine in the world.', href: '/discover/europe' },
                { name: 'Spain',       img: 'https://images.unsplash.com/photo-1543785734-4b6e564642f8?auto=format&fit=crop&w=800&q=80', desc: 'Flamenco, Gaudí, tapas culture, and sun-drenched beaches along the Costa del Sol.', href: '/discover/europe' },
                { name: 'Greece',      img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80', desc: 'Santorini sunsets, ancient Athens, turquoise Aegean waters, and 6,000 islands to discover.', href: '/discover/europe' },
                { name: 'Portugal',    img: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=800&q=80', desc: 'Fado music, azulejo tiles, golden Algarve beaches, and Europe\'s westernmost cliffs.', href: '/discover/europe' },
                { name: 'Switzerland', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80', desc: 'Alpine peaks, pristine lakes, chocolate, watches, and the world\'s most breathtaking train journeys.', href: '/discover/europe' },
              ],
              Asia: [
                { name: 'Japan',     img: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80', desc: 'Cherry blossoms, ancient temples, bullet trains, and the perfect blend of tradition and ultramodernity.', href: '/discover/asia' },
                { name: 'Thailand',  img: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80', desc: 'Golden temples, floating markets, tropical islands, and legendary street food culture.', href: '/discover/asia' },
                { name: 'India',     img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80', desc: 'The Taj Mahal, Rajasthani palaces, backwaters of Kerala, and a billion stories waiting to be discovered.', href: '/discover/asia' },
                { name: 'Vietnam',   img: 'https://images.unsplash.com/photo-1557750255-c76072a7aad1?auto=format&fit=crop&w=800&q=80', desc: 'Ha Long Bay limestone karsts, ancient Hoi An lantern town, and pho so good it changes your life.', href: '/discover/asia' },
                { name: 'Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', desc: 'Bali\'s rice terraces and temples, Komodo dragons, and 17,000 islands of tropical paradise.', href: '/discover/asia' },
              ],
              'Middle East': [
                { name: 'UAE',          img: '/images/UAE.jpg', desc: 'Dubai\'s futuristic skyline, Abu Dhabi\'s grand mosques, and luxury desert safari experiences.', href: '/discover/middle-east' },
                { name: 'Jordan',       img: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=800&q=80', desc: 'Petra\'s rose-red rock temples, Dead Sea float, Wadi Rum desert, and ancient biblical history.', href: '/discover/middle-east' },
                { name: 'Oman',         img: '/images/oman.jpg', desc: 'Dramatic desert landscapes, pristine beaches, ancient forts, and authentic Arabian hospitality.', href: '/discover/middle-east' },
                { name: 'Qatar',         img: '/images/qatar.jpg', desc: 'a wealthy, highly developed sovereign Arab state in West Asia, occupying a peninsula on the northeastern coast of the Arabian Peninsula.', href: '/discover/middle-east' },
                { name: 'Saudi Arabia', img: 'middleeast.jpg', desc: 'AlUla\'s ancient tombs, Red Sea diving, modern Riyadh, and the birthplace of Islam opening to tourism.', href: '/discover/middle-east' },
              ],
              Americas: [
                { name: 'United States', img: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=800&q=80', desc: 'From New York City to the Grand Canyon, Yellowstone to New Orleans — a continent within a country.', href: '/discover/north-america' },
                { name: 'Canada',        img: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80', desc: 'Banff\'s turquoise lakes, Niagara Falls, multicultural Toronto, and the Northern Lights in the Yukon.', href: '/discover/north-america' },
                { name: 'Mexico',        img: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80', desc: 'Ancient Mayan temples, Tulum beaches, vibrant Mexico City culture, and the world\'s best mezcal.', href: '/discover/north-america' },
                { name: 'Brazil',        img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80', desc: 'The Amazon rainforest, Rio Carnival, Iguazu Falls, and the world\'s most passionate football culture.', href: '/discover/south-america' },
                { name: 'Peru',          img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80', desc: 'Machu Picchu\'s lost citadel, the Sacred Valley, Lake Titicaca, and ancient Inca civilisation.', href: '/discover/south-america' },
                { name: 'Argentina',     img: 'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=800&q=80', desc: 'Patagonian glaciers, Buenos Aires tango, Mendoza wine country, and the dramatic Andes mountains.', href: '/discover/south-america' },
                { name: 'Colombia',      img: 'colombia.jpg', desc: 'Colonial Cartagena, coffee country highlands, emerald Caribbean coast, and vibrant salsa culture.', href: '/discover/south-america' },
                { name: 'Costa Rica',    img: 'lisanto-D-zjBZPoWGk-unsplash.jpg', desc: 'Pristine rainforests, incredible biodiversity, active volcanoes, and the world\'s happiest people.', href: '/discover/central-america' },
                { name: 'Panama',        img: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80', desc: 'The Panama Canal, San Blas Islands paradise, cloud forests, and vibrant Panama City skyline.', href: '/discover/central-america' },
              ],
            }

            const countries = staticCountries[selectedRegion] || []

            const CardContent = ({ country, titleSize = '1.25rem', showFullDesc = false }) => (
              <>
                <img
                  src={country.img?.startsWith('http') ? country.img : country.img?.startsWith('/') ? country.img : `/images/${country.img}`}
                  alt={country.name}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.12) 55%, transparent 100%)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 22px' }}>
                  <h3 style={{ fontSize: titleSize, fontWeight: 900, color: 'white', fontFamily: FONT, marginBottom: '6px', letterSpacing: '-0.02em', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                    {country.name}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.88)', fontFamily: FONT, lineHeight: 1.5, marginBottom: '14px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: showFullDesc ? 3 : 2, WebkitBoxOrient: 'vertical' }}>
                    {country.desc}
                  </p>
                  <a
                    href={country.href || getDestinationHref(country.name)}
                    onClick={e => e.stopPropagation()}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 16px', borderRadius: '9999px', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.35)', color: 'white', fontSize: '0.8rem', fontWeight: 700, fontFamily: FONT, textDecoration: 'none', transition: 'background 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.32)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
                  >
                    Explore
                    <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                  </a>
                </div>
              </>
            )

            // If a specific country was searched, show only that card full-width
            if (searchHighlightCountry) {
              const match = countries.find(c => c.name.toLowerCase() === searchHighlightCountry.toLowerCase())
              if (match) {
                return (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                      <p style={{ fontFamily: FONT, fontSize: '0.9rem', color: '#0369a1', fontWeight: 600, margin: 0 }}>
                        Showing result for <strong>{match.name}</strong>
                      </p>
                      <button
                        onClick={() => setSearchHighlightCountry(null)}
                        style={{ fontFamily: FONT, fontSize: '0.82rem', fontWeight: 700, color: '#64748b', background: 'white', border: '1.5px solid #e2e8f0', borderRadius: '9999px', padding: '6px 16px', cursor: 'pointer' }}
                      >
                        ✕ Show all
                      </button>
                    </div>
                    <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 32px rgba(0,0,0,0.14)', minHeight: '480px', cursor: 'pointer' }}
                      onClick={() => match.href && (window.location.href = match.href)}>
                      <CardContent country={match} titleSize="2.2rem" showFullDesc />
                    </div>
                  </>
                )
              }
              // Country not in this region — show a not-found message
              return (
                <div style={{ textAlign: 'center', padding: '48px 0' }}>
                  <p style={{ fontFamily: FONT, fontSize: '1rem', color: '#587089', marginBottom: '16px' }}>
                    No destination found for <strong>{searchHighlightCountry}</strong> in this region.
                  </p>
                  <button
                    onClick={() => setSearchHighlightCountry(null)}
                    style={{ fontFamily: FONT, fontSize: '0.88rem', fontWeight: 700, color: 'white', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', border: 'none', borderRadius: '9999px', padding: '10px 24px', cursor: 'pointer' }}
                  >
                    Show all destinations
                  </button>
                </div>
              )
            }

            // ALL REGIONS: featured (left tall) + 2x2 grid (right)
            const [featured, ...rest] = countries
            return (
              <>
                <style>{`
                  .region-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                  .region-right { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                  .region-featured { position: relative; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 32px rgba(0,0,0,0.14); grid-row: span 2; min-height: 540px; cursor: pointer; }
                  .region-small { position: relative; border-radius: 16px; overflow: hidden; box-shadow: 0 6px 20px rgba(0,0,0,0.12); height: 260px; cursor: pointer; }
                  @media (max-width: 640px) {
                    .region-grid { grid-template-columns: 1fr !important; }
                    .region-right { grid-template-columns: 1fr !important; }
                    .region-featured { min-height: 300px !important; grid-row: span 1 !important; }
                    .region-small { height: 220px !important; }
                  }
                  @media (max-width: 768px) and (min-width: 641px) {
                    .region-right { grid-template-columns: 1fr 1fr !important; }
                    .region-featured { min-height: 400px !important; }
                    .region-small { height: 200px !important; }
                  }
                `}</style>
                <div className="region-grid">
                  <div className="region-featured reveal-item group" onClick={() => featured.href && (window.location.href = featured.href)}>
                    <CardContent country={featured} titleSize="2rem" showFullDesc />
                  </div>
                  <div className="region-right">
                    {rest.slice(0, 4).map((country) => (
                      <div key={country.name} className="region-small reveal-item group" onClick={() => country.href && (window.location.href = country.href)}>
                        <CardContent country={country} titleSize="1.1rem" />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )
          })()}
        </div>
      </section>

      {/* FEATURED TOURS SECTION */}
      <section className="py-24 px-6 reveal-section" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal-item">
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '12px' }}>
              Featured Tours
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#587089', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6 }}>
              Discover our most popular curated travel experiences and exclusive resort destinations
            </p>
          </div>
          
          {featuredTours === undefined ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '60px 20px' }}>
              <LoadingSpinner size="sm" text="Loading featured tours..." />
            </div>
          ) : featuredTours && Array.isArray(featuredTours) && featuredTours.length > 0 ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                {featuredTours.slice(0, 3).map((tour) => (
                  <TourCardHome key={tour._id || tour.id} tour={tour} />
                ))}
              </div>

              <div className="text-center">
                <a
                  href="/tours/all"
                  className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                    boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
                  }}
                >
                  Explore All Tours
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p style={{ fontSize: '1rem', color: '#587089', fontFamily: 'Inter, sans-serif', marginBottom: '16px' }}>
                No featured tours available at this time
              </p>
              <a
                href="/tours/all"
                className="inline-flex items-center gap-2 py-3 px-6 rounded-full text-white font-bold transition-all hover:shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)'
                }}
              >
                Browse All Tours
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* TESTIMONIALS SECTION — editorial, no cards */}
      <section className="py-24 px-6 reveal-section" style={{ background: '#ffffff', overflow: 'hidden' }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal-item" style={{ marginBottom: '64px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f0f9ff', color: '#0369a1', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '16px' }}>Traveler Reviews</span>
            <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', fontWeight: 900, color: '#0c1f32', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '0', maxWidth: '520px' }}>
              Voices from the Journey
            </h2>
          </div>

          <style>{`
            .testimonial-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0; }
            .testimonial-item { padding: 0 40px 0 0; border-right: 1px solid #e5e7eb; }
            .testimonial-item:last-child { border-right: none; padding-right: 0; padding-left: 40px; }
            .testimonial-item:nth-child(2) { padding: 0 40px; }
            @media (max-width: 768px) {
              .testimonial-row { grid-template-columns: 1fr; gap: 48px; }
              .testimonial-item { border-right: none !important; border-bottom: 1px solid #e5e7eb; padding: 0 0 48px 0 !important; }
              .testimonial-item:last-child { border-bottom: none; padding-bottom: 0 !important; }
            }
          `}</style>

          <div className="testimonial-row reveal-section">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-item reveal-item">
                {/* Stars */}
                <div style={{ display: 'flex', gap: '3px', marginBottom: '20px' }}>
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} style={{ color: '#f59e0b', fill: '#f59e0b' }} />
                  ))}
                </div>
                {/* Quote mark */}
                <div style={{ fontSize: '4rem', lineHeight: 0.8, color: '#bae6fd', fontFamily: 'Georgia, serif', marginBottom: '16px', userSelect: 'none' }}>&ldquo;</div>
                {/* Quote text */}
                <p style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)', color: '#1e293b', lineHeight: 1.78, fontFamily: 'Inter, sans-serif', fontWeight: 400, marginBottom: '28px', fontStyle: 'italic' }}>
                  {t.quote}
                </p>
                {/* Divider */}
                <div style={{ width: '32px', height: '2px', background: 'linear-gradient(90deg, #0ea5e9, #0369a1)', borderRadius: '9999px', marginBottom: '16px' }} />
                {/* Author */}
                <div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: '0.95rem', color: '#0c1f32', marginBottom: '2px' }}>{t.name}</p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: '#0369a1', fontWeight: 600, marginBottom: '2px' }}>{t.trip}</p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>{t.country}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER — near footer */}
      <section style={{ background: '#ffffff', padding: 'clamp(40px,6vw,72px) 24px' }}>
        <style>{`
          .cta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; align-items: center; max-width: 1152px; margin: 0 auto; }
          .cta-img { width:100%; display:block; border-radius:24px; object-fit:cover; object-position:center center; }
          @media(max-width:768px){
            .cta-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
            .cta-img { max-height: 240px; }
          }
        `}</style>
        <div className="cta-grid">
          <div>
            <p style={{ fontFamily:'Inter,sans-serif', fontSize:'0.78rem', fontWeight:700, color:'#0ea5e9', letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:'12px' }}>Start Your Journey</p>
            <h2 style={{ fontFamily:'Inter,sans-serif', fontSize:'clamp(2.2rem,3vw,3.2rem)', fontWeight:900, color:'#0c1f32', lineHeight:1.05, letterSpacing:'-0.02em', margin:'0 0 16px' }}>
              The World Is Waiting.<br />Are You Ready?
            </h2>
            <p style={{ fontFamily:'Inter,sans-serif', fontSize:'1rem', color:'#475569', lineHeight:1.75, maxWidth:'580px', margin:'0 0 32px' }}>
              Join thousands of explorers who have discovered premium destinations, cultural experiences, and life-changing journeys through Forever Young Tours.
            </p>
            <div style={{ display:'flex', gap:'14px', flexWrap:'wrap' }}>
              <a href="/membership" style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'14px 28px', borderRadius:'9999px', background:'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', fontFamily:'Inter,sans-serif', fontWeight:800, fontSize:'0.95rem', textDecoration:'none', boxShadow:'0 8px 24px rgba(14,165,233,0.18)' }}>
                Become a Member <ArrowRight size={16} />
              </a>
              <a href="/tours/all" style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'14px 28px', borderRadius:'9999px', background:'#f8fafc', border:'1.5px solid #cbd5e1', color:'#0c1f32', fontFamily:'Inter,sans-serif', fontWeight:700, fontSize:'0.95rem', textDecoration:'none' }}>
                Explore Tours
              </a>
            </div>
          </div>
          <img
            src="/images/pietro-de-grandi-T7K4aEPoGGk-unsplash.jpg"
            alt="Ready to explore"
            className="cta-img"
          />
        </div>
      </section>
    </div>
  )
}

const HFONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const detectBase64MimeHome = (b64) => {
  try {
    const head = atob(b64.slice(0, 16))
    if (head.startsWith('\x89PNG')) return 'image/png'
    if (head.startsWith('GIF8')) return 'image/gif'
    if (head.charCodeAt(0) === 0xFF && head.charCodeAt(1) === 0xD8) return 'image/jpeg'
  } catch { /* ignore */ }
  return 'image/jpeg'
}

const getImageSrcHome = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== 'string') return null
  const s = imageUrl.trim()
  if (s.startsWith('data:')) return s
  if (s.startsWith('http://') || s.startsWith('https://')) return s
  if (s.startsWith('/')) return s
  if (s.length > 100) {
    const clean = s.replace(/^data:[^,]+,/, '')
    const mime = detectBase64MimeHome(clean)
    return `data:${mime};base64,${clean}`
  }
  // plain filename — serve from /images/
  if (/\.(jpe?g|png|gif|webp|svg|avif)$/i.test(s)) return `/images/${s}`
  return null
}

const COUNTRY_IMG_HOME = {
  'Rwanda': '/images/Rwanda.jpg', 'Kenya': '/images/Kenya.jpg',
  'Tanzania': '/images/Tanzania.jpg', 'Ghana': '/images/Ghana.jpg',
  'South Africa': '/images/Southafrica.jpg', 'Morocco': '/images/Morroco.jpg',
  'Uganda': '/images/uganda.jpg', 'Nigeria': '/images/nollywood.jpg',
  'Egypt': '/images/egypt.jpg', 'United States': '/images/united states.jpg',
  'Canada': '/images/canada.jpg', 'Jamaica': '/images/jamaica.jpg',
  'UAE': '/images/UAE.jpg', 'Qatar': '/images/qatar.jpg',
  'Oman': '/images/oman.jpg', 'France': '/images/paris.jpg',
}
const CAT_IMG_HOME = {
  adventure_tours:  '/images/Adventure Tours.jpg',
  cultural_tours:   '/images/Cultural Exchanges.jpg',
  city_break_tours: '/images/city breaks.jpg',
  agro_tours:       '/images/agro tours.jpg',
  cruises_tours:    '/images/Cruises.jpg',
  rail_tours:       '/images/Rail Tours.jpg',
  conference_tours: '/images/Conferences & Expos.jpg',
  sports_tours:     '/images/Sports Tourism.jpg',
  motorcoach_tours: '/images/Motorcoach Tours.jpg',
}

const resolveTourImageHome = (tour) => {
  const src = getImageSrcHome(tour.imageUrl) || getImageSrcHome(tour.coverimagae) || getImageSrcHome(tour.coverImage)
  if (src) return src
  try {
    const imgs = JSON.parse(tour.tourImagesJson || '[]')
    if (Array.isArray(imgs) && imgs.length > 0) {
      const first = imgs[0]
      const resolved = getImageSrcHome(typeof first === 'string' ? first : first?.url || first?.src)
      if (resolved) return resolved
    }
  } catch { /* ignore */ }
  // fallback by country then category
  const country = tour.destinationCountry || tour.destination || ''
  for (const [key, img] of Object.entries(COUNTRY_IMG_HOME)) {
    if (country.toLowerCase().includes(key.toLowerCase())) return img
  }
  const cat = (tour.category || '').replace(/_tours$/, '') + '_tours'
  return CAT_IMG_HOME[cat] || CAT_IMG_HOME[tour.category] || '/images/shai-pal-2z41T7DXDkU-unsplash.jpg'
}

const TourCardHome = ({ tour }) => {
  const navigate = useNavigate()
  const imgSrc = resolveTourImageHome(tour)

  return (
    <div
      style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease', cursor: 'pointer' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 44px rgba(14,165,233,0.16)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}
      onClick={() => navigate(`/tour/${tour._id}`)}
    >
      {/* Image */}
      <div style={{ height: '185px', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)', position: 'relative', overflow: 'hidden' }}>
        {imgSrc && (
          <img src={imgSrc} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
        )}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.35) 0%,transparent 60%)' }} />
        {tour.category && (
          <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '3px 10px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)' }}>
            <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{tour.category.replace(/_/g, ' ')}</span>
          </div>
        )}
        {tour.featured && (
          <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(245,158,11,0.95)', padding: '3px 10px', borderRadius: '9999px' }}>
            <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700 }}>&#9733; Featured</span>
          </div>
        )}
      </div>
      {/* Body */}
      <div style={{ padding: '20px 22px 22px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', lineHeight: 1.35, fontFamily: HFONT }}>{tour.name}</h3>
        {tour.description && (
          <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.58, marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: HFONT }}>
            {tour.description}
          </p>
        )}
        <div style={{ display: 'flex', gap: '14px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {tour.durationDays && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: HFONT }}>
              <Clock size={12} style={{ color: '#0ea5e9' }} />{tour.durationDays} days
            </span>
          )}
          {tour.maxParticipants && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: HFONT }}>
              <Users size={12} style={{ color: '#0ea5e9' }} />Max {tour.maxParticipants}
            </span>
          )}
          {(tour.destinationCountry || tour.destination) && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: HFONT }}>
              <MapPin size={12} style={{ color: '#0ea5e9' }} />{tour.destinationCountry || tour.destination}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <button
            onClick={e => { e.stopPropagation(); navigate(`/tour/${tour._id}`) }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', fontFamily: HFONT }}
          >
            View <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
