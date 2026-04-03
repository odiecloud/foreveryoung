import React from 'react'
import CountryPage from '../CountryPage'

const highlights = [
  { icon: 'globe', title: 'Mountain Gorillas', desc: 'Trek through Volcanoes National Park to encounter endangered mountain gorillas in their natural habitat.' },
  { icon: 'map', title: 'Nyungwe Forest', desc: "One of Africa's oldest rainforests — home to chimpanzees, colobus monkeys, and 300+ bird species." },
  { icon: 'location', title: 'Thousand Hills', desc: "Rwanda's iconic rolling green hills create some of the most breathtaking landscapes on the continent." },
  { icon: 'star', title: 'Kigali City', desc: "One of Africa's cleanest and safest capitals — vibrant culture, world-class cuisine, and rich history." },
  { icon: 'sun', title: 'Akagera National Park', desc: "Big Five safari experiences in Rwanda's only savanna national park, bordering Tanzania." },
  { icon: 'heart', title: 'Lake Kivu', desc: 'Stunning freshwater lake on the Congo border — perfect for relaxation, kayaking, and island hopping.' },
]

const Rwanda = () => (
  <CountryPage
    countryName="Rwanda"
    heroImage="/images/Rwanda.jpg"
    description="The Land of a Thousand Hills — where mountain gorillas roam ancient rainforests, rolling green hills stretch to the horizon, and a resilient nation has built one of Africa's most inspiring success stories."
    highlights={highlights}
  />
)

export default Rwanda
