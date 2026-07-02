import React from 'react'
import CareerSubPage from './CareerSubPage'
const Entrepreneurship = () => (
  <CareerSubPage
    title="Entrepreneurship"
    tagline="Build your own business within the ODIECLOUD ecosystem with mentorship, funding access, and infrastructure."
    description="The ODIECLOUD ecosystem provides entrepreneurs with the infrastructure, mentorship, and market access needed to build scalable businesses. Whether you're starting a travel agency, a tech startup, or a trade business, we provide the platform and support to grow."
    requirements={['A viable business idea or existing business', 'Commitment to the ODIECLOUD ecosystem', 'Willingness to collaborate and share', 'Basic business literacy', 'Ambition to scale across Africa']}
    highlights={[
      { emoji: '🚀', title: 'Business Infrastructure', desc: 'Access to ODIECLOUD\'s digital and commercial infrastructure to launch and scale.' },
      { emoji: '🎓', title: 'Mentorship Program', desc: 'Paired with experienced entrepreneurs and business leaders in your sector.' },
      { emoji: '💰', title: 'Funding Access', desc: 'Connections to investors, grants, and funding opportunities within the ecosystem.' },
      { emoji: '🌍', title: 'Market Access', desc: 'Immediate access to Forever Young Tours\' global customer and partner network.' },
      { emoji: '🤝', title: 'Partner Network', desc: 'Collaborate with other entrepreneurs across Africa and the diaspora.' },
      { emoji: '📊', title: 'Business Support', desc: 'Legal, accounting, marketing, and operational support through ecosystem partners.' },
    ]}
  />
)
export default Entrepreneurship
