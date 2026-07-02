import React from 'react'
import CareerSubPage from './CareerSubPage'
const Apprenticeships = () => (
  <CareerSubPage
    title="Apprenticeships"
    tagline="Earn while you learn — hands-on apprenticeship programs in tourism, technology, and business."
    description="Our apprenticeship program bridges the gap between education and employment. Apprentices work alongside experienced professionals, earning a stipend while developing industry-recognized skills. Programs run from 6 to 24 months across multiple disciplines."
    requirements={['School leaver or vocational student', '6-24 month commitment', 'Eagerness to learn practical skills', 'Basic literacy and numeracy', 'Reliable and punctual']}
    highlights={[
      { emoji: '🔧', title: 'Practical Skills', desc: 'Hands-on training in tourism operations, digital marketing, IT, and customer service.' },
      { emoji: '💵', title: 'Paid Program', desc: 'Earn a monthly stipend throughout your apprenticeship — learn and earn simultaneously.' },
      { emoji: '📋', title: 'Industry Certification', desc: 'Earn nationally and internationally recognized qualifications upon completion.' },
      { emoji: '🏨', title: 'Tourism Track', desc: 'Hotel operations, tour guiding, travel consulting, and hospitality management.' },
      { emoji: '💻', title: 'Technology Track', desc: 'Web development, digital marketing, data analysis, and IT support.' },
      { emoji: '📊', title: 'Business Track', desc: 'Sales, accounting, HR, logistics, and business administration.' },
    ]}
  />
)
export default Apprenticeships
