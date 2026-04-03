import React from 'react'
import CountryPage from '../CountryPage'

const highlights = [
  { icon: 'sun', title: 'Maasai Mara', desc: "Witness the Great Migration — over 1.5 million wildebeest crossing the Mara River in one of nature's greatest spectacles." },
  { icon: 'location', title: 'Mount Kenya', desc: "Africa's second highest peak offers world-class trekking through moorlands, glaciers, and alpine meadows." },
  { icon: 'globe', title: 'Amboseli', desc: 'Iconic views of Kilimanjaro framing vast elephant herds — one of the most photographed landscapes in Africa.' },
  { icon: 'heart', title: 'Diani Beach', desc: 'Pristine white sand beaches on the Indian Ocean coast — snorkeling, diving, and luxury beach resorts.' },
  { icon: 'star', title: 'Nairobi National Park', desc: "The world's only national park within a capital city — lions, rhinos, and giraffes against a city skyline." },
  { icon: 'flag', title: 'Maasai Culture', desc: 'Engage with the iconic Maasai people — their traditions, beadwork, and warrior culture are unforgettable.' },
]

const Kenya = () => (
  <CountryPage
    countryName="Kenya"
    heroImage="/images/Kenya.jpg"
    description="The safari capital of the world — where the Great Migration thunders across the Maasai Mara, snow-capped Kilimanjaro watches over elephant herds, and the Indian Ocean coast offers paradise-level beaches."
    highlights={highlights}
  />
)

export default Kenya
