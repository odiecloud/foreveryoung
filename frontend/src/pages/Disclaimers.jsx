import React from 'react'

const Disclaimers = () => {
  return (
    <div className="section">
      <div className="container max-w-3xl">
        <h1 className="text-4xl font-black mb-8">Disclaimers</h1>
        
        <div className="prose text-gray-700 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Important Disclaimers</h2>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Travel Information</h3>
            <p>While we strive to provide accurate travel information, conditions can change. We recommend verifying all information directly with relevant authorities, including visa requirements, health advisories, and travel restrictions. Travel involves inherent risks; consult appropriate professionals before traveling.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Health and Safety</h3>
            <p>Information provided about destinations is for informational purposes only. We are not medical professionals. Consult with healthcare providers about vaccinations, medications, and health precautions before traveling. We are not responsible for health-related incidents.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Third-Party Services</h3>
            <p>Our tours may include accommodations, transport, and services provided by third parties. We facilitate these services but are not responsible for their quality or performance. Review third-party terms separately.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Investment and Business Opportunities</h3>
            <p>Any briefings, introductions, or information about investment or business opportunities are informational only. They do not constitute investment advice or recommendations. Always conduct independent due diligence and consult professional advisors before making financial decisions.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Visa and Legal Information</h3>
            <p>Visa guidance and entry information is informational. We are not immigration attorneys. For official requirements, contact the relevant embassy or consulate. You are responsible for legal compliance.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Force Majeure</h3>
            <p>We are not liable for unforeseen events beyond reasonable control (natural disasters, pandemics, civil unrest, etc.). Tours may be modified, postponed, or cancelled in such circumstances.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Acknowledgment</h2>
            <p>By booking a tour with Forever Young Tours, you acknowledge that you have read and understood these disclaimers and assume all associated risks.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>For clarifications on these disclaimers, contact us at disclaimers@iforeveryoungtours.com.</p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Disclaimers
