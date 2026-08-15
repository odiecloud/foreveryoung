import React from 'react'
import AfricaRegionPage from '../AfricaRegionPage'
import { buildCountryPageUrl } from '../../../../utils/subdomain'

const countries = [
  { name: 'South Africa', to: buildCountryPageUrl('discover-za'), img: '/images/Southafrica.jpg', desc: 'The Rainbow Nation — Cape Town, Kruger, and world-class wine country.' },
  { name: 'Zimbabwe', to: '/discover/africa', img: '/images/zimbabwe.jpg', desc: 'Victoria Falls, Great Zimbabwe ruins, and Hwange\'s elephant herds.' },
  { name: 'Botswana', to: '/discover/africa', img: '/images/botswana.jpg', desc: 'The Okavango Delta — one of the world\'s greatest wildlife sanctuaries.' },
  { name: 'Zambia', to: '/discover/africa', img: '/images/zambia.jpg', desc: 'The real Africa — Victoria Falls, walking safaris, and the Luangwa Valley.' },
  { name: 'Namibia', to: '/discover/africa', img: '/images/namibia.jpg', desc: 'Sossusvlei dunes, Etosha wildlife, and the Skeleton Coast.' },
  { name: 'Mozambique', to: '/discover/africa', img: '/images/mozambique.jpg', desc: 'Pristine Indian Ocean beaches, coral reefs, and Portuguese colonial heritage.' },
]

const highlights = [
  { img: '/images/victoria falls.jpg', title: 'Victoria Falls', desc: 'The world\'s largest waterfall — a UNESCO World Heritage Site shared by Zimbabwe and Zambia.' },
  { img: '/images/kruger park.jpg', title: 'Kruger National Park', desc: 'South Africa\'s premier safari destination with 20,000 sq km of Big Five wilderness.' },
  { img: '/images/table mountain.jpg', title: 'Table Mountain', desc: 'Cape Town\'s iconic flat-topped mountain is one of the New Seven Wonders of Nature.' },
  { img: '/images/delta.jpg', title: 'Okavango Delta', desc: 'Botswana\'s inland delta floods annually creating one of Africa\'s most spectacular wildlife events.' },
  { img: '/images/namib desert.jpg', title: 'Namib Desert', desc: 'The world\'s oldest desert — Sossusvlei\'s red dunes rise 300m above the desert floor.' },
  { img: '/images/route.jpg', title: 'Garden Route', desc: 'South Africa\'s most scenic coastal drive through forests, lagoons, and whale-watching bays.' },
]

const SouthernAfrica = () => (
  <AfricaRegionPage
    regionName="Southern Africa"
    tagline="Victoria Falls, the Okavango Delta, Cape Town's Table Mountain, and the Namib Desert — Southern Africa delivers the continent's most iconic landscapes and wildlife."
    heroImage="/images/Southafrica.jpg"
    countries={countries}
    highlights={highlights}
  />
)

export default SouthernAfrica
