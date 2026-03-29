import React from 'react'

const Terms = () => {
  const sections = [
    { title: 'Terms of Service', body: 'Welcome to Forever Young Tours. These terms govern your use of our website and services. By accessing our site or booking a tour, you agree to these terms.' },
    { title: 'User Responsibilities', body: 'When using our services, you agree to provide accurate information for bookings, comply with all applicable laws and regulations, respect the rights and property of others, not engage in fraudulent or illegal activities, and follow all tour guidelines and instructions.' },
    { title: 'Booking and Cancellation Policies', body: "Tour bookings are subject to availability. Cancellations must be made according to the specific tour's cancellation policy. Refund eligibility depends on the time and nature of cancellation." },
    { title: 'Liability Limitations', body: 'Forever Young Tours is not responsible for damages, injuries, or losses resulting from circumstances beyond our control, including but not limited to natural disasters, political events, or personal negligence.' },
    { title: 'Governing Law', body: 'These terms are governed by applicable laws. Any disputes shall be resolved according to the jurisdiction and laws that govern Forever Young Tours.' },
    { title: 'Changes to Terms', body: 'We reserve the right to modify these terms at any time. Changes will be effective upon posting to our website. Your continued use constitutes acceptance of modified terms.' },
    { title: 'Contact', body: 'For questions about these terms, please contact us at legal@iforeveryoungtours.com.' }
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
          <h1 className="text-5xl font-black text-white mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Terms & Conditions</h1>
          <p className="text-sky-100 font-medium">Please read these terms carefully before using our services</p>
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

export default Terms
