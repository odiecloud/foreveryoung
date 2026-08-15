import React from 'react'
import AfricaRegionPage from '../AfricaRegionPage'
import { buildCountryPageUrl } from '../../../../utils/subdomain'

const countries = [
  { name: 'Rwanda', to: buildCountryPageUrl('discover-rw'), img: '/images/Rwanda.jpg', desc: 'Land of a thousand hills — gorillas, culture, and breathtaking landscapes.' },
  { name: 'Kenya', to: buildCountryPageUrl('discover-ke'), img: '/images/Kenya.jpg', desc: 'Safari capital of the world — the Maasai Mara, Amboseli, and coastal paradise.' },
  { name: 'Tanzania', to: buildCountryPageUrl('discover-tz'), img: '/images/tanzania.jpg', desc: 'Serengeti, Kilimanjaro, and Zanzibar — Africa\'s crown jewel.' },
  { name: 'Uganda', to: buildCountryPageUrl('discover-ug'), img: '/images/uganda.jpg', desc: 'The Pearl of Africa — mountain gorillas, the Nile, and extraordinary biodiversity.' },
  { name: 'Ethiopia', to: '/discover/africa', img: '/images/ethiopia.jpg', desc: 'Ancient civilizations, rock-hewn churches, and the birthplace of coffee.' },
  { name: 'Burundi', to: '/discover/africa', img: '/images/burundi.jpg', desc: 'The Heart of Africa — Lake Tanganyika, drumming traditions, and lush highlands.' },
]

const highlights = [
  { img: '/images/nathalie-lays-746phvt-D9w-unsplash.jpg', title: 'Mountain Gorillas', desc: 'Home to the majority of the world\'s remaining mountain gorillas in Rwanda and Uganda.' },
  { img: '/images/nad-hemnani-pp-Na2xvPDc-unsplash.jpg', title: 'Great Migration', desc: 'Witness 1.5 million wildebeest cross the Mara River in Kenya and Tanzania.' },
  { img: '/images/thomas-bennie-1jlJrr4XGkU-unsplash.jpg', title: 'Kilimanjaro', desc: 'Africa\'s highest peak rises above the Tanzanian plains — a bucket-list climb.' },
  { img: '/images/dan-freeman-wAn4RfmXtxU-unsplash.jpg', title: 'Indian Ocean Coast', desc: 'Pristine beaches, coral reefs, and Swahili culture along Kenya and Tanzania\'s coast.' },
  { img: '/images/coffee.jpg', title: 'Coffee Origins', desc: 'Ethiopia and Rwanda produce some of the world\'s finest specialty coffees.' },
  { img: '/images/aj-robsin-BuQ1RZckYW4-unsplash.jpg', title: 'Big Five Safari', desc: 'Unrivalled wildlife viewing across the Serengeti, Maasai Mara, and Akagera.' },
]

const EastAfrica = () => (
  <AfricaRegionPage
    regionName="East Africa"
    tagline="Where the Great Migration thunders, mountain gorillas roam ancient forests, and the Indian Ocean coast offers paradise-level beauty."
    heroImage="/images/east%20africa.jpg"
    countries={countries}
    highlights={highlights}
  />
)

export default EastAfrica
