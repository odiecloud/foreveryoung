import React from 'react'

const Privacy = () => {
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
          <h1 className="text-5xl font-black text-white mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Privacy Policy</h1>
          <p className="text-sky-100 font-medium">How we collect, use, and protect your information</p>
        </div>
      </div>
      <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="rounded-3xl p-10" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
            <div className="prose text-gray-700 space-y-8">
              {[
                { title: 'Introduction', body: 'Forever Young Tours ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains our practices regarding the collection, use, and protection of your personal information.' },
                { title: 'Information We Collect', body: 'We collect information you provide directly, such as contact information (name, email, phone number), travel preferences and booking information, payment information (processed securely), account creation and login credentials, and communication preferences.' },
                { title: 'How We Use Your Information', body: 'We use collected information to process bookings and provide travel services, send updates about your tours and bookings, improve our services and website, respond to inquiries and support requests, send promotional content (with your consent), and comply with legal obligations.' },
                { title: 'Data Security', body: 'We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure. We encourage you to use strong passwords and protect your account information.' },
                { title: 'Your Rights', body: 'You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us at privacy@iforeveryoungtours.com.' },
                { title: 'Contact Us', body: 'If you have questions about this Privacy Policy, please contact us at info@iforeveryoungtours.com or through our contact form.' }
              ].map((section, i) => (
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

export default Privacy
