import React from 'react'
import AfricaRegionPage from '../AfricaRegionPage'
import { buildCountryPageUrl } from '../../../../utils/subdomain'

const countries = [
  { name: 'Morocco', to: buildCountryPageUrl('discover-ma'), img: '/images/Morroco.jpg', desc: 'Where the Sahara meets the Atlantic — ancient medinas, golden dunes, and mountain villages.' },
  { name: 'Egypt', to: buildCountryPageUrl('discover-eg'), img: '/images/egypt.jpg', desc: 'The cradle of civilization — pyramids, the Nile, and 5,000 years of history.' },
  { name: 'Tunisia', to: '/discover/africa', img: '/images/tunisia.jpg', desc: 'Mediterranean charm meets Saharan adventure — Carthage, Djerba, and the salt flats.' },
  { name: 'Algeria', to: '/discover/africa', img: '/images/algeria.jpg', desc: 'Africa\'s largest country — Saharan landscapes, Roman ruins, and Berber culture.' },
  { name: 'Libya', to: '/discover/africa', img: '/images/libya.jpg', desc: 'Ancient Roman cities of Leptis Magna and Sabratha on the Mediterranean coast.' },
]

const highlights = [
  { img: '/images/giza.jpg', title: 'Ancient Wonders', desc: 'The Pyramids of Giza, Karnak Temple, and Carthage are among the world\'s greatest monuments.' },
  { img: '/images/sahara.jpg', title: 'Sahara Desert', desc: 'The world\'s largest hot desert stretches across North Africa — camel treks and starlit camps.' },
  { img: '/images/imperial.jpg', title: 'Imperial Cities', desc: 'Morocco\'s Fes, Marrakech, Meknes, and Rabat are UNESCO-listed imperial masterpieces.' },
  { img: '/images/mediteranean.jpg', title: 'Mediterranean Coast', desc: 'Turquoise waters, Roman ruins, and resort towns line the North African Mediterranean.' },
  { img: '/images/mint.jpg', title: 'Mint Tea Culture', desc: 'Hospitality is an art form — experience the ritual of Moroccan and Tunisian tea ceremonies.' },
  { img: '/images/berber.jpg', title: 'Berber Heritage', desc: 'The indigenous Berber people have shaped North African culture for over 10,000 years.' },
]

const NorthAfrica = () => (
  <AfricaRegionPage
    regionName="North Africa"
    tagline="Where ancient civilizations built wonders that still stand, the Sahara stretches endlessly, and the Mediterranean coast offers timeless beauty."
    heroImage="/images/north%20africa.jpg"
    countries={countries}
    highlights={highlights}
  />
)

export default NorthAfrica
