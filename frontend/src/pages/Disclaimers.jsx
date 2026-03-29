import React from 'react'

const Disclaimers = () => {
  const sections = [
    { title: 'Travel Information', body: 'While we strive to provide accurate travel information, conditions can change. We recommend verifying all information directly with relevant authorities, including visa requirements, health advisories, and travel restrictions. Travel involves inherent risks; consult appropriate professionals before traveling.' },
    { title: 'Health and Safety', body: 'Information provided about destinations is for informational purposes only. We are not medical professionals. Consult with healthcare providers about vaccinations, medications, and health precautions before traveling. We are not responsible for health-related incidents.' },
    { title: 'Third-Party Services', body: 'Our tours may include accommodations, transport, and services provided by third parties. We facilitate these services but are not responsible for their quality or performance. Review third-party terms separately.' },
    { title: 'Investment and Business Opportunities', body: 'Any briefings, introductions, or information about investment or business opportunities are informational only. They do not constitute investment advice or recommendations. Always conduct independent due diligence and consult professional advisors before making financial decisions.' },
    { title: 'Visa and Legal Information', body: 'Visa guidance and entry information is informational. We are not immigration attorneys. For official requirements, contact the relevant embassy or consulate. You are responsible for legal compliance.' },
    { title: 'Force Majeure', body: 'We are not liable for unforeseen events beyond reasonable control (natural disasters, pandemics, civil unrest, etc.). Tours may be modified, postponed, or cancelled in such circumstances.' },
    { title: 'Acknowledgment', body: 'By booking a tour with Forever Young Tours, you acknowledge that you have read and understood these disclaimers and assume all associated risks.' },
    { title: 'Contact', body: 'For clarifications on these disclaimers, contact us at disclaimers@iforeveryoungtours.com.' }
  ]

  return (
    <div>
      <div style={{
        paddingTop: 'calc(7rem + 48px)',
        paddingBottom: '60px',
        paddingLeft: '24px',
        paddingRight: '24px',
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 className="text-5xl font-black text-white mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Disclaimers</h1>
          <p className="text-sky-100 font-medium">Important information about our services and limitations</p>
        </div>
      </div>
      <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="rounded-3xl p-10" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
            <div className="space-y-8">
              {sections.map((section, i) => (
                <div key={i}>
                  <h2 className="text-2xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>{section.title}</h2>
                  <p className="text-gray-600 font-medium leading-relaxed">{section.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Disclaimers
