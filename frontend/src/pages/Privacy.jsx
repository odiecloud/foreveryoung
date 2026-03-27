import React from 'react'

const Privacy = () => {
  return (
    <div className="section">
      <div className="container max-w-3xl">
        <h1 className="text-4xl font-black mb-8">Privacy Policy</h1>
        
        <div className="prose text-gray-700 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Introduction</h2>
            <p>Forever Young Tours ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains our practices regarding the collection, use, and protection of your personal information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Information We Collect</h2>
            <p>We collect information you provide directly, such as:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Contact information (name, email, phone number)</li>
              <li>Travel preferences and booking information</li>
              <li>Payment information (processed securely)</li>
              <li>Account creation and login credentials</li>
              <li>Communication preferences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">How We Use Your Information</h2>
            <p>We use collected information to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Process bookings and provide travel services</li>
              <li>Send updates about your tours and bookings</li>
              <li>Improve our services and website</li>
              <li>Respond to inquiries and support requests</li>
              <li>Send promotional content (with your consent)</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Data Security</h2>
            <p>We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure. We encourage you to use strong passwords and protect your account information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us at privacy@iforeveryoungtours.com.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at info@iforeveryoungtours.com or through our contact form.</p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Privacy
