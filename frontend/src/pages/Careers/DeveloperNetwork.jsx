import React from 'react'
import CareerSubPage from './CareerSubPage'
const DeveloperNetwork = () => (
  <CareerSubPage
    title="Developer Network"
    tagline="Join our global developer community building the future of African travel and commerce technology."
    description="The FYT Developer Network connects software engineers, designers, data scientists, and tech innovators building solutions for the African travel and commerce ecosystem. Work on real projects, earn bounties, and contribute to platforms used by millions."
    requirements={['Software development experience', 'Familiarity with modern web technologies', 'GitHub profile or portfolio', 'Collaborative mindset', 'Interest in African tech ecosystem']}
    highlights={[
      { emoji: '💻', title: 'Open Source Projects', desc: 'Contribute to open-source tools powering African travel and commerce platforms.' },
      { emoji: '💰', title: 'Bounty Programs', desc: 'Earn rewards for building features, fixing bugs, and solving technical challenges.' },
      { emoji: '🌍', title: 'Global Community', desc: 'Connect with developers across Africa, Europe, the Americas, and Asia.' },
      { emoji: '🚀', title: 'Build Real Products', desc: 'Your code powers real platforms used by travelers, businesses, and communities.' },
      { emoji: '🎓', title: 'Learning Resources', desc: 'Access to courses, workshops, and technical mentorship from senior engineers.' },
      { emoji: '🤝', title: 'Hackathons', desc: 'Regular hackathons with prizes, recognition, and employment opportunities.' },
    ]}
  />
)
export default DeveloperNetwork
