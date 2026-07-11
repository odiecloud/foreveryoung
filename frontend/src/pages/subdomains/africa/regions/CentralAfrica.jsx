import React from 'react'
import AfricaRegionPage from '../AfricaRegionPage'

const countries = [
  { name: 'DRC (Congo)', to: '/discover/africa', img: '/images/DRC.jpg', desc: 'The Congo Basin — the world\'s second-largest rainforest and extraordinary wildlife.' },
  { name: 'Cameroon', to: '/discover/africa', img: '/images/cameroon.jpg', desc: 'Africa in miniature — beaches, rainforests, savannas, and Mount Cameroon.' },
  { name: 'Gabon', to: '/discover/africa', img: '/images/gabon.jpg', desc: 'One of Africa\'s last great wilderness areas — 88% forest cover and pristine coasts.' },
  { name: 'Republic of Congo', to: '/discover/africa', img: '/images/congo.jpg', desc: 'Brazzaville, the Congo River, and some of Africa\'s most remote gorilla habitats.' },
  { name: 'Central African Republic', to: '/discover/africa', img: '/images/central africa.jpg', desc: 'Remote wilderness with extraordinary wildlife and the Dzanga-Sangha forest reserve.' },
  { name: 'Chad', to: '/discover/africa', img: '/images/chad.jpg', desc: 'From the Sahara to the Sahel — Lake Chad, ancient rock art, and nomadic cultures.' },
]

const highlights = [
  { img: '/images/Southafrica.jpg', title: 'Congo Rainforest', desc: 'The world\'s second-largest tropical rainforest — a critical carbon sink and biodiversity hotspot.' },
  { img: '/images/eden-biggin-Kj0FA4htHNs-unsplash.jpg', title: 'Western Lowland Gorillas', desc: 'Central Africa is home to the largest population of western lowland gorillas on Earth.' },
  { img: '/images/rohit-varma-fMie92h_Hg0-unsplash.jpg', title: 'Forest Elephants', desc: 'Gabon\'s Lopé National Park protects the largest remaining forest elephant population.' },
  { img: '/images/emediong-umoh-1he7_WOpRxo-unsplash.jpg', title: 'Congo River', desc: 'The world\'s deepest river — a lifeline for millions and a gateway to remote wilderness.' },
  { img: '/images/indigenous.jpg', title: 'Baka Culture', desc: 'The indigenous Baka people of the Congo Basin have lived in harmony with the forest for millennia.' },
  { img: '/images/joss-woodhead-3wFRlwS91yk-unsplash.jpg', title: 'Mount Cameroon', desc: 'West Africa\'s highest peak at 4,095m — an active volcano with dramatic landscapes.' },
]

const CentralAfrica = () => (
  <AfricaRegionPage
    regionName="Central Africa"
    tagline="The heart of the continent — ancient rainforests, mighty rivers, extraordinary wildlife, and cultures that have thrived for thousands of years."
    heroImage="../images/central africa.jpg"
    countries={countries}
    highlights={highlights}
  />
)

export default CentralAfrica
