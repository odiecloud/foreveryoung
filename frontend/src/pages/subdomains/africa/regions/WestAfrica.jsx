import React from 'react'
import AfricaRegionPage from '../AfricaRegionPage'
import { buildCountryPageUrl } from '../../../../utils/subdomain'

const countries = [
  { name: 'Ghana', to: buildCountryPageUrl('discover-gh'), img: '/images/Ghana.jpg', desc: 'Gateway to West Africa — rich history, vibrant culture, and warm hospitality.' },
  { name: 'Nigeria', to: buildCountryPageUrl('discover-ng'), img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'Africa\'s largest economy — Afrobeats, Lagos energy, and extraordinary diversity.' },
  { name: 'Senegal', to: '/discover/africa', img: '/images/senegal.jpg', desc: 'The Gateway to Africa — Dakar\'s culture, Goree Island, and the Sahel.' },
  { name: 'Ivory Coast', to: '/discover/africa', img: '/images/ivory coast.jpg', desc: 'Economic powerhouse of West Africa with vibrant cities and cocoa country.' },
  { name: 'Benin', to: '/discover/africa', img: '/images/benin.jpg', desc: 'Birthplace of Voodoo — ancient kingdoms, royal palaces, and Atlantic coast.' },
  { name: 'Togo', to: '/discover/africa', img: '/images/togo.jpg', desc: 'A hidden gem — voodoo markets, waterfalls, and colonial architecture.' },
]

const highlights = [
  { img: '/images/slaves.jpg', title: 'Slave Castles', desc: 'UNESCO World Heritage Sites in Ghana tell the powerful story of the transatlantic slave trade.' },
  { img: '/images/afrobeat.jpg', title: 'Afrobeats Capital', desc: 'Nigeria is the global epicentre of Afrobeats — the world\'s fastest-growing music genre.' },
  { img: '/images/guinea.jpg', title: 'Atlantic Coastline', desc: 'Miles of pristine beaches from Senegal to Nigeria along the Gulf of Guinea.' },
  { img: '/images/kingdom.jpg', title: 'Ancient Kingdoms', desc: 'The Ashanti, Dahomey, and Benin kingdoms shaped West African history for centuries.' },
  { img: '/images/cocoa.jpg', title: 'Cocoa & Coffee', desc: 'Ivory Coast and Ghana produce over 60% of the world\'s cocoa supply.' },
  { img: '/images/festivals.jpg', title: 'Cultural Festivals', desc: 'Calabar Festival, Chale Wote, and FESTAC celebrate West Africa\'s rich heritage.' },
]

const WestAfrica = () => (
  <AfricaRegionPage
    regionName="West Africa"
    tagline="Ancient kingdoms, vibrant cities, Afrobeats culture, and the roots of the African diaspora — West Africa pulses with energy, history, and opportunity."
    heroImage="/images/west%20africa.jpg"
    countries={countries}
    highlights={highlights}
  />
)

export default WestAfrica
