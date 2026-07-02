import React from 'react'
import CareerSubPage from './CareerSubPage'
const Internships = () => (
  <CareerSubPage
    title="Internships"
    tagline="Our 10,000 interns vision — structured internship programs for students and recent graduates across Africa."
    description="We're on a mission to train 10,000 interns across Africa. Our internship program provides hands-on experience in tourism, technology, business development, marketing, and operations. Interns work on real projects with real impact from day one."
    requirements={['Currently enrolled or recently graduated', 'Minimum 3-month commitment', 'Strong academic record', 'Passion for travel and Africa', 'Basic computer literacy']}
    highlights={[
      { emoji: '🎓', title: 'Structured Learning', desc: 'A formal curriculum combining on-the-job training with workshops and mentorship.' },
      { emoji: '💡', title: 'Real Projects', desc: 'Work on live projects that directly impact the business — not just admin tasks.' },
      { emoji: '🤝', title: 'Mentorship', desc: 'Paired with a senior mentor who guides your development throughout the program.' },
      { emoji: '📜', title: 'Certification', desc: 'Receive a recognized certificate of completion and professional reference.' },
      { emoji: '💼', title: 'Employment Pipeline', desc: 'Top interns are offered full-time positions at the end of their program.' },
      { emoji: '🌍', title: 'Pan-African Network', desc: 'Join a network of 10,000 interns across Africa building the continent\'s future.' },
    ]}
  />
)
export default Internships
